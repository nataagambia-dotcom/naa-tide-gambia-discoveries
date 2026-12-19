// Builds the public photo folder that nginx serves at /__l5e/assets-v1/ from the media originals.
// Usage: node deploy/site-media.mjs <originals-root containing src/assets/...> <target folder, e.g. /srv/nataa/site-media>
import { readFile, readdir, mkdir, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [originals, target] = process.argv.slice(2);
if (!originals || !target) { console.error('Usage: node deploy/site-media.mjs <originals-root> <target>'); process.exit(1); }
async function walk(dir) { const out = []; for (const e of await readdir(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) out.push(...await walk(p)); else out.push(p); } return out; }
const pointers = (await walk(path.join(project, 'src/assets'))).filter(p => p.endsWith('.asset.json'));
const served = new Set(), problems = []; let copied = 0, bytes = 0;
for (const file of pointers) {
  const p = JSON.parse(await readFile(file, 'utf8')), rel = path.relative(project, file).replace(/\.asset\.json$/, '');
  if (typeof p.url !== 'string' || !/^\/__l5e\/assets-v1\/[A-Za-z0-9-]+\/[^/]+$/.test(p.url)) { problems.push(`${rel}: unexpected address`); continue; }
  const source = path.join(path.resolve(originals), rel), dest = path.join(path.resolve(target), decodeURIComponent(p.url));
  try {
    const s = await stat(source); if (p.size != null && s.size !== p.size) throw new Error('size differs from the recorded size');
    await mkdir(path.dirname(dest), { recursive: true }); await copyFile(source, dest); served.add(p.url); copied++; bytes += s.size;
  } catch (e) { problems.push(`${rel}: ${e.code === 'ENOENT' ? 'original not supplied' : e.message}`); }
}
// Photos that have no pointer file are supplied ready-placed under <originals-root>/__l5e/ and copied as they are.
const extraRoot = path.join(path.resolve(originals), '__l5e');
for (const f of await walk(extraRoot).catch(() => [])) {
  const url = '/__l5e/' + path.relative(extraRoot, f).split(path.sep).join('/'), dest = path.join(path.resolve(target), url);
  await mkdir(path.dirname(dest), { recursive: true }); await copyFile(f, dest); served.add(url); copied++; bytes += (await stat(f)).size;
}
// Every photo address used inside the content files must now exist on disk.
for (const dir of ['src/data', 'src/cms-content']) for (const f of await walk(path.join(project, dir)).catch(() => []))
  for (const m of (await readFile(f, 'utf8')).matchAll(/\/__l5e\/assets-v1\/[A-Za-z0-9-]+\/[^"'\\\s)]+/g)) if (!served.has(m[0])) problems.push(`${path.relative(project, f)}: ${m[0]} has no file`);
console.log(JSON.stringify({ pointers: pointers.length, copied, bytes, problems: [...new Set(problems)] }, null, 2));
if (problems.length) process.exitCode = 1;
