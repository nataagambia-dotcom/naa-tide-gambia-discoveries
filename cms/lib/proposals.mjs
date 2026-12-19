// Stage 4 — AI suggestions never touch content directly. Each is stored with its before/after and waits for a person.
import { randomUUID } from 'node:crypto';
import { database } from './db.mjs';
import { atPath, patchPath, appendAt, setField, validateDocument, same, hash, canonical, identityFields, structureProblems } from './content.mjs';
import { saveRecord, appendRecord } from './store.mjs';
function fail(message, status = 400) { const e = new Error(message); e.status = status; throw e; }
const checkPath = p => { if (!Array.isArray(p) || p.length > 12 || p.some(k => typeof k !== 'string' && !Number.isInteger(k))) fail('Invalid entry path.'); return p; };
export const pathKey = p => JSON.stringify(checkPath(p));
export const langOk = l => typeof l === 'string' && /^[a-z]{2}(-[A-Z]{2})?$/.test(l);
async function doc(collection) { if (typeof collection !== 'string' || !/^[a-z0-9-]{1,80}$/.test(collection)) fail('Invalid collection.'); const row = (await database().query('SELECT collection,revision,draft,original FROM documents WHERE collection=$1', [collection])).rows[0]; if (!row) fail('Collection not found.', 404); return row; }
function applyChanges(record, changes) {
  if (!Array.isArray(changes) || !changes.length || changes.length > 60) fail('Supply between 1 and 60 field changes.');
  let next = record; for (const c of changes) { if (!c || typeof c !== 'object' || !Object.hasOwn(c, 'value')) fail('Each change needs a field path and a value.'); next = setField(next, c.field, c.value); }
  return next;
}
export async function createProposal(user, { kind, collection, path, changes, value, lang, summary, conversation = null }) {
  const d = await doc(collection); checkPath(path);
  if (typeof summary !== 'string' || !summary.trim()) fail('Describe the change in one sentence.');
  let before = null, after, detail = {};
  if (kind === 'edit') {
    before = atPath(d.draft, path); if (!path.length) fail('Propose changes to one entry at a time.');
    after = applyChanges(before, changes); if (same(before, after)) fail('This proposal changes nothing.');
    validateDocument(collection, d.draft, patchPath(d.draft, path, after), d.original); detail = { changes };
  } else if (kind === 'create') {
    if (collection === 'tourism-sites') fail('New registry places need a NaTAA ID allocated by the owner. Ask the owner to add the entry by hand; you may then propose its text.');
    after = value; validateDocument(collection, d.draft, appendAt(d.draft, path, after), d.original);
    const list = atPath(d.draft, path), problems = list.length ? structureProblems(list, [...list, after]) : []; if (problems.length) fail(`The new entry must match the existing ones: ${problems.slice(0, 3).join('; ')}.`);
  } else if (kind === 'translation') {
    if (!langOk(lang)) fail('Use a language code such as fr or de.');
    const source = atPath(d.draft, path), problems = structureProblems(source, value); if (problems.length) fail(`A translation keeps the same fields as the original: ${problems.slice(0, 3).join('; ')}.`);
    for (const k of identityFields) if (source && typeof source === 'object' && source[k] !== undefined && !same(source[k], value?.[k])) fail(`Keep ${k} exactly as in the original.`);
    before = (await database().query('SELECT value FROM translations WHERE collection=$1 AND path_key=$2 AND lang=$3', [collection, pathKey(path), lang])).rows[0]?.value ?? null;
    after = value; detail = { lang, sourceSha256: hash(canonical(source)) };
  } else fail('Unknown proposal type.');
  const id = randomUUID();
  await database().query('INSERT INTO proposals(id,kind,collection,path,before,after,summary,detail,conversation,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)', [id, kind, collection, JSON.stringify(path), before === null ? null : JSON.stringify(before), JSON.stringify(after), summary.trim().slice(0, 500), JSON.stringify(detail), conversation, user.id]);
  await database().query('INSERT INTO activity(actor_id,action,collection,detail) VALUES($1,$2,$3,$4)', [user.id, 'ai.proposal', collection, JSON.stringify({ id, kind })]);
  return { id, kind, collection, path, summary: summary.trim() };
}
export async function listProposals(status = 'pending') {
  if (!['pending', 'approved', 'rejected'].includes(status)) fail('Unknown status.');
  return (await database().query('SELECT p.*,u.display_name AS created_name,d.display_name AS decided_name FROM proposals p LEFT JOIN users u ON u.id=p.created_by LEFT JOIN users d ON d.id=p.decided_by WHERE p.status=$1 ORDER BY p.created_at DESC LIMIT 100', [status])).rows;
}
export async function saveTranslation(user, { collection, path, lang, value, status = 'draft' }) {
  const d = await doc(collection); if (!langOk(lang)) fail('Use a language code such as fr or de.'); if (!['draft', 'approved'].includes(status)) fail('Unknown translation status.');
  const source = atPath(d.draft, path), problems = structureProblems(source, value); if (problems.length) fail(`A translation keeps the same fields as the original: ${problems.slice(0, 3).join('; ')}.`);
  await database().query('INSERT INTO translations(collection,path_key,path,lang,value,source_sha256,status,updated_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(collection,path_key,lang) DO UPDATE SET value=EXCLUDED.value,source_sha256=EXCLUDED.source_sha256,status=EXCLUDED.status,updated_by=EXCLUDED.updated_by,updated_at=now()', [collection, pathKey(path), JSON.stringify(path), lang, JSON.stringify(value), hash(canonical(source)), status, user.id]);
  await database().query('INSERT INTO activity(actor_id,action,collection,detail) VALUES($1,$2,$3,$4)', [user.id, 'translation.save', collection, JSON.stringify({ lang, status })]);
  return { saved: true };
}
export async function listTranslations(collection, path) {
  const d = await doc(collection), current = hash(canonical(atPath(d.draft, path)));
  return (await database().query('SELECT lang,value,status,source_sha256,updated_at FROM translations WHERE collection=$1 AND path_key=$2 ORDER BY lang', [collection, pathKey(path)])).rows.map(r => ({ lang: r.lang, value: r.value, status: r.status, updatedAt: r.updated_at, outdated: r.source_sha256 !== current }));
}
// Approval only ever saves a draft (or a translation). Publishing stays a separate, human step.
export async function decideProposal(user, id, approve, note = '') {
  const p = (await database().query("SELECT * FROM proposals WHERE id=$1 AND status='pending'", [id])).rows[0]; if (!p) fail('This proposal was already decided or does not exist.', 404);
  let result = {};
  if (approve) {
    const d = await doc(p.collection);
    if (p.kind === 'edit') {
      let current; try { current = atPath(d.draft, p.path); } catch { fail('The entry this proposal refers to no longer exists. Reject it and ask again.', 409); }
      if (p.before && typeof p.before === 'object' && current && typeof current === 'object' && identityFields.some(k => !same(p.before[k], current[k]))) fail('The list changed since this proposal was written. Reject it and ask again.', 409);
      result = await saveRecord(user, p.collection, d.revision, p.path, applyChanges(current, p.detail.changes));
    } else if (p.kind === 'create') result = await appendRecord(user, p.collection, d.revision, p.path, p.after);
    else result = await saveTranslation(user, { collection: p.collection, path: p.path, lang: p.detail.lang, value: p.after, status: 'approved' });
  }
  await database().query("UPDATE proposals SET status=$2,decided_by=$3,decided_at=now(),note=$4 WHERE id=$1 AND status='pending'", [id, approve ? 'approved' : 'rejected', user.id, String(note || '').slice(0, 500)]);
  await database().query('INSERT INTO activity(actor_id,action,collection,detail) VALUES($1,$2,$3,$4)', [user.id, approve ? 'ai.proposal-approved' : 'ai.proposal-rejected', p.collection, JSON.stringify({ id })]);
  return { status: approve ? 'approved' : 'rejected', ...result };
}
