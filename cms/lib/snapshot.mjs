// Complete, provider-neutral database snapshots: every CMS table as checksummed JSON parts in private storage.
// Complements pg_dump (cli backup) for hosts that cannot run database tools. Sessions are never included.
import { database, transaction } from './db.mjs';
import { hash } from './content.mjs';
import { putBlob, getBlob, deleteBlobs, storageMode } from './storage.mjs';
const PART_BYTES = 4 * 1024 * 1024, KEEP = 14;
// Restore order follows foreign keys. json = jsonb columns that must be re-serialised on insert.
export const tables = [
  { name: 'migrations', order: 'version', key: 'version', json: [] },
  { name: 'users', order: 'id', key: 'id', json: [] },
  { name: 'documents', order: 'collection', key: 'collection', json: ['original', 'draft', 'published'], page: 4 },
  { name: 'versions', order: 'id', key: 'id', json: ['draft', 'published'], page: 4, identity: 'id' },
  { name: 'activity', order: 'id', key: 'id', json: ['detail'], page: 1000, identity: 'id' },
  { name: 'registry', order: 'key', key: 'key', json: ['identity'], page: 500 },
  { name: 'media', order: 'id', key: 'id', json: ['metadata'], page: 500 },
  { name: 'settings', order: 'key', key: 'key', json: ['value'] },
  { name: 'releases', order: 'version', key: 'version', json: ['collections'] },
  { name: 'translations', order: 'id', key: 'id', json: ['path', 'value'], page: 200, identity: 'id' },
  { name: 'proposals', order: 'id', key: 'id', json: ['path', 'before', 'after', 'detail'], page: 100 },
  { name: 'ai_messages', order: 'id', key: 'id', json: ['content'], page: 500, identity: 'id' },
  { name: 'ai_usage', order: 'id', key: 'id', json: [], page: 1000, identity: 'id' },
];
export async function listSnapshots() { return (await database().query('SELECT b.id,b.location,b.storage,b.files,b.bytes,b.sha256,b.trigger,b.created_at,u.display_name FROM backups b LEFT JOIN users u ON u.id=b.actor_id ORDER BY b.id DESC LIMIT 30')).rows; }
export async function createSnapshot({ trigger = 'manual', actorId = null, ifOlderThanHours = 0 } = {}) {
  if (ifOlderThanHours > 0) {
    const recent = (await database().query("SELECT created_at FROM backups WHERE created_at > now() - make_interval(hours => $1) ORDER BY id DESC LIMIT 1", [ifOlderThanHours])).rows[0];
    if (recent) return { created: false, reason: 'A recent snapshot already exists.', latest: recent.created_at };
  }
  const mode = storageMode(), createdAt = new Date().toISOString(), location = 'backups/' + createdAt.replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const files = [], counts = {}; let total = 0;
  async function flush(table, part, rows) {
    const name = `${table}-${String(part).padStart(4, '0')}.json`, bytes = Buffer.from(JSON.stringify({ table, rows }));
    await putBlob(`${location}/${name}`, bytes, 'application/json', mode); files.push({ name, table, rows: rows.length, bytes: bytes.length, sha256: hash(bytes) }); total += bytes.length;
  }
  const schemaVersion = await transaction(async c => {
    await c.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');
    for (const t of tables) {
      let after = null, part = 0, pending = [], size = 0; counts[t.name] = 0;
      for (;;) {
        const rows = (await c.query(`SELECT * FROM ${t.name} ${after === null ? '' : `WHERE ${t.key} > $1`} ORDER BY ${t.order} LIMIT ${t.page ?? 1000}`, after === null ? [] : [after])).rows;
        if (!rows.length) break;
        for (const row of rows) { pending.push(row); size += JSON.stringify(row).length; counts[t.name]++; if (size >= PART_BYTES) { await flush(t.name, ++part, pending); pending = []; size = 0; } }
        after = rows.at(-1)[t.key];
      }
      if (pending.length || !part) await flush(t.name, ++part, pending);
    }
    return Number((await c.query('SELECT max(version) AS v FROM migrations')).rows[0].v);
  });
  const manifest = { format: 'nataa-snapshot-v1', createdAt, schemaVersion, counts, files, note: 'Contains administrator password hashes; keep private. Media original bytes are stored separately under their own keys.' };
  const manifestBytes = Buffer.from(JSON.stringify(manifest, null, 2)), sha256 = hash(manifestBytes);
  await putBlob(`${location}/manifest.json`, manifestBytes, 'application/json', mode); total += manifestBytes.length;
  await database().query('INSERT INTO backups(location,storage,files,bytes,sha256,trigger,actor_id) VALUES($1,$2,$3,$4,$5,$6,$7)', [location, mode, files.length + 1, total, sha256, trigger, actorId]);
  await database().query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)', [actorId, 'backup.snapshot', JSON.stringify({ location, trigger, bytes: total })]);
  // Retention: keep the newest snapshots, remove older ones one per run (bounded work per request).
  const old = (await database().query('SELECT id,location,storage FROM backups ORDER BY id DESC OFFSET $1 LIMIT 1', [KEEP])).rows[0];
  let pruned = null;
  // The record is removed only after its files are; a failed delete keeps the record so nothing is orphaned unseen.
  if (old) { try { const m = JSON.parse((await getBlob(`${old.location}/manifest.json`, old.storage)).toString('utf8')); await deleteBlobs([...m.files.map(f => `${old.location}/${f.name}`), `${old.location}/manifest.json`], old.storage); await database().query('DELETE FROM backups WHERE id=$1', [old.id]); pruned = old.location; } catch { /* retried at the next snapshot */ } }
  return { created: true, location, files: files.length + 1, bytes: total, sha256, counts, pruned, storage: mode };
}
// read(name) -> Buffer. Verifies every part against the manifest before anything is used.
export async function readSnapshot(read, expectedSha256) {
  const manifestBytes = await read('manifest.json'); if (expectedSha256 && hash(manifestBytes) !== expectedSha256) throw new Error('Snapshot manifest checksum does not match the recorded value.');
  const manifest = JSON.parse(manifestBytes.toString('utf8')); if (manifest.format !== 'nataa-snapshot-v1') throw new Error('Not a NaTAA snapshot.');
  const parts = [];
  for (const f of manifest.files) { if (!/^[a-z_]+-\d{4}\.json$/.test(f.name)) throw new Error('Unsafe snapshot file name.'); const b = await read(f.name); if (b.length !== f.bytes || hash(b) !== f.sha256) throw new Error(`Snapshot part ${f.name} failed its integrity check.`); parts.push({ ...f, data: JSON.parse(b.toString('utf8')) }); }
  return { manifest, parts };
}
// Only into a database whose CMS tables are freshly migrated and EMPTY. Never run against a live database.
export async function restoreSnapshot(read, expectedSha256) {
  const { manifest, parts } = await readSnapshot(read, expectedSha256);
  return transaction(async c => {
    // A fresh migration creates one untouched built-in row (the empty Site SEO collection); the snapshot brings its own copy.
    await c.query("DELETE FROM documents WHERE collection='site-seo' AND revision=1 AND draft='[]'::jsonb AND NOT live");
    for (const t of tables.filter(t => t.name !== 'migrations')) if (Number((await c.query(`SELECT count(*) FROM ${t.name}`)).rows[0].count)) throw new Error(`Target table ${t.name} is not empty. Restore only into a new, empty database.`);
    const restored = {};
    for (const t of tables) {
      restored[t.name] = 0; if (t.name === 'migrations') continue;
      for (const part of parts.filter(p => p.table === t.name)) for (const row of part.data.rows) {
        const cols = Object.keys(row), values = cols.map(k => row[k] === null ? null : t.json.includes(k) ? JSON.stringify(row[k]) : row[k]);
        await c.query(`INSERT INTO ${t.name}(${cols.map(k => '"' + k.replace(/[^a-z0-9_]/g, '') + '"').join(',')}) ${t.identity ? 'OVERRIDING SYSTEM VALUE ' : ''}VALUES(${cols.map((_, i) => '$' + (i + 1)).join(',')})`, values); restored[t.name]++;
      }
      if (t.identity) await c.query(`SELECT setval(pg_get_serial_sequence('nataa_cms.${t.name}','${t.identity}'), GREATEST((SELECT COALESCE(max(${t.identity}),0) FROM ${t.name}),1))`);
      if (restored[t.name] !== (manifest.counts[t.name] ?? 0)) throw new Error(`Row count for ${t.name} differs from the snapshot manifest.`);
    }
    return { restored, createdAt: manifest.createdAt, sessionsRevoked: true };
  });
}
