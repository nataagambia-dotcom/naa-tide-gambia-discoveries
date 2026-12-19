// Phase 3 routes: live website publishing, entry-level tools, preview, public media, SEO/translations and the AI assistant.
import { database } from './db.mjs';
import { requirePermission } from './auth.mjs';
import { appendRecord, publishRecord, setLive } from './store.mjs';
import { buildRelease, releaseState, previewOverlay, scriptJson } from './release.mjs';
import { listProposals, decideProposal, saveTranslation, listTranslations, langOk } from './proposals.mjs';
import { chat, settingsView, saveSettings, listModels, conversationMessages, publicConfig } from './ai.mjs';
import { putBlob, deleteBlobs, readOriginal, storageMode } from './storage.mjs';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
// The database is the record; the website copy is rebuilt from it. A failed rebuild is reported, never hidden.
export async function release(user) {
  try { return { release: await buildRelease(user.id) }; }
  catch { return { releaseError: 'Saved in your database, but the website copy could not be updated. Open “Website publishing” and press “Update website now”.' }; }
}
const previewCookie = (origin, maxAge) => `nataa_cms_preview=1; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${new URL(origin).protocol === 'https:' ? '; Secure' : ''}`;
const publicExt = /\.(png|jpe?g|webp|gif|pdf|mp4)$/i;
export async function phase3({ segments, method, url, user, origin, json, fail, body, validRevision }) {
  const [a, b, c] = segments;
  if (a === 'collections' && b && /^[a-z0-9-]{1,80}$/.test(b)) {
    if (c === 'records' && method === 'POST') { requirePermission(user, 'edit'); const d = await body(); validRevision(d.revision); return json(await appendRecord(user, b, d.revision, d.parent ?? [], d.value), 201); }
    if (c === 'publish-entry' && method === 'POST') { requirePermission(user, 'publish'); const d = await body(); validRevision(d.revision); const r = await publishRecord(user, b, d.revision, d.path); return json({ ...r, ...(r.live && r.publishedChanged ? await release(user) : {}) }); }
    if (c === 'live' && method === 'PUT') { requirePermission(user, 'publish'); const d = await body(); if (typeof d.live !== 'boolean') fail('Set live to true or false.'); const r = await setLive(user, b, d.live); return json({ ...r, ...(await release(user)) }); }
  }
  if (a === 'website' && !b && method === 'GET') return json({ ...(await releaseState()), collections: (await database().query('SELECT collection,title,status,live,(published IS NOT NULL) AS has_published,(published IS DISTINCT FROM original) AS differs FROM documents ORDER BY collection')).rows });
  if (a === 'website' && b === 'release' && method === 'POST') { requirePermission(user, 'publish'); return json({ release: await buildRelease(user.id) }); }
  if (a === 'preview' && method === 'POST') return json({ preview: true }, 200, { 'set-cookie': previewCookie(origin, 7200) });
  if (a === 'preview' && method === 'DELETE') return json({ preview: false }, 200, { 'set-cookie': previewCookie(origin, 0) });
  if (a === 'preview.js' && method === 'GET') {
    const banner = `addEventListener('load',function(){setTimeout(function(){var b=document.createElement('div');b.setAttribute('role','status');b.style.cssText='position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#111;color:#fff;font:600 14px system-ui;padding:10px 14px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.4)';b.textContent='Draft preview — only you can see this. ';var l=document.createElement('a');l.href='/admin';l.textContent='Back to the dashboard';l.style.cssText='color:#ffd84d;text-decoration:underline';b.appendChild(l);document.body.appendChild(b);},1500);});`;
    return new Response(`globalThis.__NATAA_LIVE__=${scriptJson(await previewOverlay())};globalThis.__NATAA_LIVE_SRC__="/api/cms/preview.js";${banner}`, { headers: { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
  }
  if (a === 'media' && uuid.test(b ?? '') && c === 'public' && method === 'PUT') {
    requirePermission(user, 'media'); const d = await body(); if (typeof d.public !== 'boolean') fail('Set public to true or false.');
    const row = (await database().query('SELECT * FROM media WHERE id=$1', [b])).rows[0]; if (!row?.local_name) fail('This item has no stored original to show on the website.', 404);
    const ext = String(row.local_name).match(publicExt)?.[0].toLowerCase(); if (!ext) fail('Only images, PDF and MP4 files can be shown on the website.');
    const key = `public-media/${row.id}${ext}`;
    if (d.public) await putBlob(key, await readOriginal(row), row.mime || 'application/octet-stream', storageMode(), { overwrite: true }); else await deleteBlobs([key], storageMode());
    await database().query('UPDATE media SET public=$2 WHERE id=$1', [row.id, d.public]);
    await database().query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)', [user.id, d.public ? 'media.public-on' : 'media.public-off', JSON.stringify({ id: row.id })]);
    return json({ public: d.public, url: d.public ? `/api/public/media/${row.id}${ext}` : null });
  }
  if (a === 'proposals' && !b && method === 'GET') return json({ proposals: await listProposals(url.searchParams.get('status') || 'pending') });
  if (a === 'proposals' && uuid.test(b ?? '') && c === 'decision' && method === 'POST') { requirePermission(user, 'edit'); const d = await body(); if (typeof d.approve !== 'boolean') fail('Approve or reject the proposal.'); return json(await decideProposal(user, b, d.approve, d.note)); }
  if (a === 'translations') {
    const readPath = () => { try { return JSON.parse(url.searchParams.get('path') || ''); } catch { fail('Invalid entry path.'); } };
    if (!b && method === 'GET') return json({ translations: await listTranslations(url.searchParams.get('collection') || '', readPath()) });
    if (!b && method === 'PUT') { requirePermission(user, 'edit'); return json(await saveTranslation(user, await body())); }
    if (b === 'export' && method === 'GET') { const lang = url.searchParams.get('lang') || ''; if (!langOk(lang)) fail('Use a language code such as fr or de.'); return json({ lang, translations: (await database().query('SELECT collection,path,value,status,updated_at FROM translations WHERE lang=$1 ORDER BY collection,path_key', [lang])).rows }); }
  }
  if (a === 'ai') {
    if (!b && method === 'GET') return json(await settingsView());
    if (b === 'settings' && method === 'PUT') {
      requirePermission(user, 'users'); const settings = await saveSettings(user, await body());
      // The visitor assistant may run where no database connection exists, so its (non-secret) choice is also kept in private storage.
      let publicSaved = true; try { await putBlob('published/ai-public.json', Buffer.from(JSON.stringify(publicConfig(settings))), 'application/json', storageMode(), { overwrite: true }); } catch { publicSaved = false; }
      return json({ ...(await settingsView()), publicSaved });
    }
    if (b === 'models' && method === 'GET') { requirePermission(user, 'users'); return json({ models: await listModels(url.searchParams.get('provider') || '') }); }
    if (b === 'chat' && method === 'POST') { requirePermission(user, 'edit'); return json(await chat(user, await body())); }
    if (b === 'conversation' && method === 'GET') return json({ messages: await conversationMessages(user, url.searchParams.get('id')) });
  }
  return null;
}
