import pg from 'pg';
import { readFile } from 'node:fs/promises';
let pool;
export function database() {
  if (!process.env.CMS_DATABASE_URL) throw new Error('CMS_DATABASE_URL must point to your standard PostgreSQL database.');
  return pool ??= new pg.Pool({ connectionString: process.env.CMS_DATABASE_URL, max: 4, options: '-c search_path=nataa_cms,public', ssl: process.env.CMS_DATABASE_SSL === 'require' ? { rejectUnauthorized: true } : false });
}
export async function transaction(fn) {
  const c = await database().connect();
  try { await c.query('BEGIN'); const result = await fn(c); await c.query('COMMIT'); return result; }
  catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
}
export async function migrate() { await database().query(await readFile(new URL('../sql/001-cms.sql',import.meta.url),'utf8')); }
export async function close() { if (pool) { await pool.end(); pool = undefined; } }
