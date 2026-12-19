import { readdir,readFile } from 'node:fs/promises';
import path from 'node:path';
import { database,transaction } from './db.mjs';
import { hash,same,title } from './content.mjs';
export const projectRoot = path.resolve(new URL('../../',import.meta.url).pathname);
export async function sourceFiles() { return (await readdir(path.join(projectRoot,'src/data'))).filter(f=>f.endsWith('.json')).sort(); }
export async function seed() {
  const files=await sourceFiles();if(files.length!==31)throw new Error(`Expected 31 data collections, found ${files.length}; inspect before migrating.`);
  let imported=0;
  await transaction(async c=>{
    for(const f of files) {
      const source=await readFile(path.join(projectRoot,'src/data',f),'utf8'),content=JSON.parse(source),collection=f.slice(0,-5);
      const r=await c.query('INSERT INTO documents(collection,title,source_path,source_bytes,source_sha256,original,draft,published) VALUES($1,$2,$3,$4,$5,$6,$6,$6) ON CONFLICT(collection) DO NOTHING',[collection,title(collection),'src/data/'+f,source,hash(source),JSON.stringify(content)]);imported+=r.rowCount;
    }
    const sites=JSON.parse(await readFile(path.join(projectRoot,'src/data/tourism-sites.json'),'utf8'));
    for(const row of sites)await c.query('INSERT INTO registry(key,registry_id,manuscript_id,number,identity) VALUES($1,$2,$3,$4,$5) ON CONFLICT(key) DO NOTHING',[row.key,row.registryId||null,row.manuscriptId||null,row.number,JSON.stringify(row)]);
  });return {collections:files.length,imported};
}
export async function verify() {
  const files=await sourceFiles(),results=[];
  for(const f of files) {
    const source=await readFile(path.join(projectRoot,'src/data',f),'utf8'),row=(await database().query('SELECT source_bytes,source_sha256,original,draft,published FROM documents WHERE collection=$1',[f.slice(0,-5)])).rows[0];
    results.push({file:f,bytes:Buffer.byteLength(source),sourceExact:row?.source_bytes===source,sha256:hash(source),hashMatches:row?.source_sha256===hash(source),originalEqual:row?same(row.original,JSON.parse(source)):false,draftEqual:row?same(row.draft,JSON.parse(source)):false,publishedEqual:row?same(row.published,JSON.parse(source)):false});
  }
  return {ok:files.length===31&&results.every(r=>r.sourceExact&&r.hashMatches&&r.originalEqual),collections:results};
}
