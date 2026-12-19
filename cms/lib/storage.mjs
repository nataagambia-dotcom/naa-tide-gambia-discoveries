// Private byte storage for media originals and database snapshots.
// 'file'   = a private directory on your own server (CMS_DATA_DIR) — the portable default for a VPS.
// 'object' = a private bucket reached over HTTPS (currently the Supabase Storage REST API; replace this one file for S3/MinIO).
import { hash } from './content.mjs';
const safeKey = /^(?!\/)(?!.*(?:^|\/)\.\.?(?:\/|$))[A-Za-z0-9._\/-]{1,400}$/;
function checkKey(key) { if (typeof key !== 'string' || !safeKey.test(key)) throw new Error('Unsafe storage key.'); return key; }
function objectConfig() {
  const base = process.env.CMS_OBJECT_STORE_URL || (process.env.SUPABASE_URL ? process.env.SUPABASE_URL.replace(/\/$/, '') + '/storage/v1' : ''), key = process.env.CMS_OBJECT_STORE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  return base && key ? { base, key, bucket: process.env.CMS_MEDIA_BUCKET || 'nataa-cms-media' } : null;
}
export function storageMode() {
  const wanted = process.env.CMS_STORAGE;
  if (wanted === 'file' || wanted === 'object') return wanted;
  return process.env.CMS_DATA_DIR ? 'file' : objectConfig() ? 'object' : 'file';
}
async function fileRoot() {
  if (!process.env.CMS_DATA_DIR) throw new Error('Set CMS_DATA_DIR to a private persistent directory.');
  const path = await import('node:path'); return { path, root: path.resolve(process.env.CMS_DATA_DIR) };
}
async function objectCall(method, route, { body, headers = {}, timeoutMs = 60000 } = {}) {
  const c = objectConfig(); if (!c) throw new Error('Private object storage is not configured.');
  const response = await fetch(`${c.base}/${route.replace('{bucket}', c.bucket)}`, { method, headers: { authorization: `Bearer ${c.key}`, apikey: c.key, ...headers }, ...(body === undefined ? {} : { body }), signal: AbortSignal.timeout(timeoutMs) });
  return response;
}
const encode = key => key.split('/').map(encodeURIComponent).join('/');
export async function putBlob(key, bytes, mime = 'application/octet-stream', mode = storageMode(), { overwrite = false } = {}) {
  checkKey(key);
  if (mode === 'object') {
    const r = await objectCall('POST', `object/{bucket}/${encode(key)}`, { body: bytes, headers: { 'content-type': mime, 'x-upsert': overwrite ? 'true' : 'false', 'cache-control': 'no-store' } });
    if (!r.ok) { await r.body?.cancel(); throw new Error(`Private storage refused the file (${r.status}).`); } await r.body?.cancel(); return;
  }
  const { path, root } = await fileRoot(), { mkdir, writeFile } = await import('node:fs/promises'), target = path.join(root, key);
  await mkdir(path.dirname(target), { recursive: true, mode: 0o700 }); await writeFile(target, bytes, { mode: 0o600, flag: overwrite ? 'w' : 'wx' });
}
// fresh: ask for the newest bytes of a file that is overwritten in place (bypasses any intermediate cache).
export async function getBlob(key, mode = storageMode(), { timeoutMs = 60000, fresh = false } = {}) {
  checkKey(key);
  if (mode === 'object') {
    const r = await objectCall('GET', `object/authenticated/{bucket}/${encode(key)}${fresh ? `?v=${Date.now()}` : ''}`, { timeoutMs, headers: fresh ? { 'cache-control': 'no-cache' } : {} });
    if (!r.ok) { await r.body?.cancel(); const missing = r.status === 404 || r.status === 400, e = new Error(missing ? 'Stored file not found.' : `Private storage read failed (${r.status}).`); e.status = 404; e.missing = missing; throw e; }
    return Buffer.from(await r.arrayBuffer());
  }
  const { path, root } = await fileRoot(), { readFile } = await import('node:fs/promises');
  return readFile(path.join(root, key)).catch(cause => { const e = new Error(cause.code === 'ENOENT' ? 'Stored file not found.' : 'Private storage read failed.'); e.status = 404; e.missing = cause.code === 'ENOENT'; throw e; });
}
export async function deleteBlobs(keys, mode = storageMode()) {
  keys.forEach(checkKey); if (!keys.length) return;
  if (mode === 'object') {
    const r = await objectCall('DELETE', 'object/{bucket}', { body: JSON.stringify({ prefixes: keys }), headers: { 'content-type': 'application/json' } });
    await r.body?.cancel(); if (!r.ok) throw new Error(`Private storage delete failed (${r.status}).`); return;
  }
  const { path, root } = await fileRoot(), { rm } = await import('node:fs/promises');
  for (const key of keys) await rm(path.join(root, key), { force: true });
}
// Where a media row's original bytes live. Legacy 'file' rows keep the bare file name under media/.
export function mediaKey(row) { return row.storage === 'object' ? row.local_name : 'media/' + String(row.local_name).split(/[\\/]/).at(-1); }
export async function readOriginal(row) { return getBlob(mediaKey(row), row.storage === 'object' ? 'object' : 'file'); }
export async function verifyOriginal(row) { const b = await readOriginal(row); if (b.length !== Number(row.bytes) || hash(b) !== row.sha256) throw new Error('Checksum mismatch'); return true; }
