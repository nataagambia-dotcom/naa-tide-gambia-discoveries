// Stage 2 — what the public website reads. Only collections switched "live" and published are included, and only
// where they differ from the files the website was built with. Stored through lib/storage.mjs (private disk or bucket).
import { database } from './db.mjs';
import { canonical, hash, same } from './content.mjs';
import { putBlob, getBlob, deleteBlobs, storageMode } from './storage.mjs';
const KEEP = 6;
export async function buildRelease(actorId = null) {
  const rows = (await database().query('SELECT collection,published,original FROM documents WHERE live AND published IS NOT NULL ORDER BY collection')).rows;
  const collections = {}; for (const r of rows) if (!same(r.published, r.original)) collections[r.collection] = r.published;
  const changed = Object.keys(collections), version = changed.length ? hash(canonical(collections)).slice(0, 16) : 'source', mode = storageMode();
  let bytes = 0;
  if (changed.length) { const body = Buffer.from(JSON.stringify({ version, collections })); bytes = body.length; await putBlob(`published/live-${version}.json`, body, 'application/json', mode, { overwrite: true }); }
  const current = { version, updatedAt: new Date().toISOString(), live: rows.map(r => r.collection), changed };
  await putBlob('published/current.json', Buffer.from(JSON.stringify(current)), 'application/json', mode, { overwrite: true });
  await database().query('INSERT INTO releases(version,collections,bytes,actor_id) VALUES($1,$2,$3,$4) ON CONFLICT(version) DO UPDATE SET created_at=now(),actor_id=EXCLUDED.actor_id,collections=EXCLUDED.collections,bytes=EXCLUDED.bytes', [version, JSON.stringify(changed), bytes, actorId]);
  await database().query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)', [actorId, 'website.release', JSON.stringify({ version, changed })]);
  // Keep a few earlier versions so pages already open keep working; remove the rest.
  try {
    const old = (await database().query("SELECT version FROM releases WHERE version<>$1 AND version<>'source' ORDER BY created_at DESC OFFSET $2", [version, KEEP - 1])).rows.map(r => r.version);
    if (old.length) { await deleteBlobs(old.map(v => `published/live-${v}.json`), mode); await database().query('DELETE FROM releases WHERE version=ANY($1::text[])', [old]); }
  } catch { /* retried at the next release */ }
  return current;
}
export async function releaseState() {
  let current = null; try { current = JSON.parse((await getBlob('published/current.json', storageMode(), { timeoutMs: 8000, fresh: true })).toString('utf8')); } catch { /* nothing released yet, or storage unreachable */ }
  const history = (await database().query('SELECT r.version,r.collections,r.bytes,r.created_at,u.display_name FROM releases r LEFT JOIN users u ON u.id=r.actor_id ORDER BY r.created_at DESC LIMIT 10')).rows;
  return { current, history, storage: storageMode(), siteSwitch: process.env.CMS_LIVE_CONTENT === 'on' };
}
// Draft preview: every collection whose draft differs from the built-in files, for a signed-in administrator only.
export async function previewOverlay() {
  const rows = (await database().query('SELECT collection,draft,original FROM documents WHERE draft IS DISTINCT FROM original')).rows, collections = {};
  for (const r of rows) if (!same(r.draft, r.original)) collections[r.collection] = r.draft;
  return collections;
}
// Text that is safe to place inside a classic script.
export const scriptJson = value => JSON.stringify(value).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').replace(/</g, '\\u003c');
