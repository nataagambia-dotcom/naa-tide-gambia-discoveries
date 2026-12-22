import { readdir,readFile } from 'node:fs/promises';
import path from 'node:path';
import { database,transaction } from './db.mjs';
import { hash,same,title,validateDocument } from './content.mjs';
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
// Bring the CMS copies up to date after the website's built-in files change (for example a photo audit).
// Only collections nobody has edited in the CMS (draft and published still equal the stored original) and that are not live
// are refreshed; anything else is reported and left alone. The earlier copy is kept as a version; identities must be unchanged.
export async function refresh() {
  const files=await sourceFiles(),refreshed=[],skipped=[];let unchanged=0;
  await transaction(async c=>{
    for(const f of files) {
      const source=await readFile(path.join(projectRoot,'src/data',f),'utf8'),content=JSON.parse(source),collection=f.slice(0,-5);
      const row=(await c.query('SELECT * FROM documents WHERE collection=$1 FOR UPDATE',[collection])).rows[0];
      if(!row){skipped.push({collection,reason:'not in the CMS yet; run seed'});continue;}
      if(row.source_bytes===source){unchanged++;continue;}
      if(row.live||!same(row.draft,row.original)||row.published===null||!same(row.published,row.original)){skipped.push({collection,reason:row.live?'live on the website':'edited in the CMS'});continue;}
      validateDocument(collection,row.original,content,row.original);
      if(collection==='tourism-sites') {
        const known=new Map((await c.query('SELECT key,registry_id,number FROM registry')).rows.map(r=>[r.key,r]));
        if(content.length!==known.size)throw new Error('The number of registered places differs; allocate identities in the CMS first.');
        for(const site of content){const r=known.get(site.key);if(!r||r.registry_id!==site.registryId||r.number!==site.number)throw new Error(`Registry identity differs for ${site.key}; nothing was refreshed.`);}
      }
      await c.query('INSERT INTO versions(collection,revision,draft,published,status,actor_id) VALUES($1,$2,$3,$4,$5,NULL)',[collection,row.revision,JSON.stringify(row.draft),JSON.stringify(row.published),row.status]);
      const json=JSON.stringify(content);
      await c.query('UPDATE documents SET source_bytes=$2,source_sha256=$3,original=$4,draft=$4,published=$4,revision=$5,updated_by=NULL,updated_at=now() WHERE collection=$1',[collection,source,hash(source),json,row.revision+1]);
      await c.query('INSERT INTO activity(actor_id,action,collection,detail) VALUES(NULL,$1,$2,$3)',['content.source-refresh',collection,JSON.stringify({revision:row.revision+1,previousSha256:row.source_sha256,sha256:hash(source)})]);
      refreshed.push(collection);
    }
  });return {refreshed,skipped,unchanged};
}
