import pg from 'pg';
import { AsyncLocalStorage } from 'node:async_hooks';
import { supabaseRootCa } from '../certs/supabase-root-2021.mjs';
let pool;
const scoped = new AsyncLocalStorage();
function decode(v) { try { return decodeURIComponent(v); } catch { return v; } }
// Tolerant parser: passwords may contain unencoded reserved characters; credentials end at the LAST "@".
export function connectionConfig(raw = process.env.CMS_DATABASE_URL) {
  const text = String(raw ?? '').trim(), match = text.match(/^postgres(?:ql)?:\/\/([\s\S]+)$/);
  if (!match) throw new Error('CMS_DATABASE_URL must be a postgresql:// connection string for your standard PostgreSQL database.');
  const rest = match[1], at = rest.lastIndexOf('@'), cred = at < 0 ? '' : rest.slice(0, at), tail = rest.slice(at + 1);
  const colon = cred.indexOf(':'), user = decode(colon < 0 ? cred : cred.slice(0, colon)), password = colon < 0 ? undefined : decode(cred.slice(colon + 1));
  const [address = '', query = ''] = tail.split('?'), slash = address.indexOf('/'), hostPort = slash < 0 ? address : address.slice(0, slash);
  const databaseName = decode(slash < 0 ? '' : address.slice(slash + 1)) || 'postgres', portAt = hostPort.lastIndexOf(':');
  const host = portAt < 0 ? hostPort : hostPort.slice(0, portAt), port = portAt < 0 ? 5432 : Number(hostPort.slice(portAt + 1));
  if (!host || !user || !Number.isInteger(port)) throw new Error('CMS_DATABASE_URL is incomplete: it needs a user, host and database.');
  // disable is honoured only on loopback. Every other host uses verified TLS (optional CMS_DATABASE_CA PEM); there is no unverified mode.
  const loopback = /^(localhost|127\.0\.0\.1|::1)$/.test(host), wanted = process.env.CMS_DATABASE_SSL || new URLSearchParams(query).get('sslmode') || (loopback ? 'disable' : 'require');
  if (!loopback && !['require', 'verify-full', 'verify-ca'].includes(wanted)) throw new Error('A database on another host must use verified TLS. Remove CMS_DATABASE_SSL or set it to require.');
  const ca = process.env.CMS_DATABASE_CA || (/\.supabase\.(com|co)$/.test(host) ? supabaseRootCa : undefined);
  const ssl = wanted === 'disable' ? false : { rejectUnauthorized: true, ...(ca ? { ca } : {}) };
  return { host, port, user, password, database: databaseName, ssl };
}
function create(max) {
  const p = new pg.Pool({ ...connectionConfig(), max, connectionTimeoutMillis: 15000, idleTimeoutMillis: 10000, options: '-c search_path=nataa_cms,public' });
  p.on('error', () => {});
  return p;
}
export function database() { return scoped.getStore() ?? (pool ??= create(4)); }
// Hosts that forbid sharing sockets between requests (serverless workers) run each request with its own short-lived pool.
export async function withRequestDatabase(fn) {
  const p = create(2);
  try { return await scoped.run(p, fn); } finally { await p.end().catch(() => {}); }
}
export async function transaction(fn) {
  const c = await database().connect();
  try { await c.query('BEGIN'); const result = await fn(c); await c.query('COMMIT'); return result; }
  catch(e) { await c.query('ROLLBACK').catch(() => {}); throw e; } finally { c.release(); }
}
export async function migrate() {
  const { readdir, readFile } = await import('node:fs/promises');
  const dir = new URL('../sql/', import.meta.url);
  for (const f of (await readdir(dir)).filter(f => /^\d{3}-.*\.sql$/.test(f)).sort()) await database().query(await readFile(new URL(f, dir), 'utf8'));
}
export async function close() { if (pool) { await pool.end(); pool = undefined; } }
