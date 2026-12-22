import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';import {randomUUID} from 'node:crypto';
import {database,transaction} from './db.mjs';import {hash} from './content.mjs';import {projectRoot} from './source.mjs';import {mediaDir} from './media.mjs';import {getBlob} from './storage.mjs';
// Command-line only: reads the repository and private disk. Never imported by the request handler.
async function files(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())out.push(...await files(p));else out.push(p);}return out;}
export async function seedReferences(){
  const all=await files(path.join(projectRoot,'src/assets')), pointers=all.filter(p=>p.endsWith('.asset.json'));let added=0;
  for(const file of pointers){const p=JSON.parse(await readFile(file,'utf8'));const relative=path.relative(projectRoot,file).replaceAll('\\','/');
    const r=await database().query('INSERT INTO media(id,source_url,original_name,mime,bytes,metadata) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(source_url) DO NOTHING',[randomUUID(),p.url,p.original_filename||path.basename(file),p.content_type,p.size,JSON.stringify({pointer:relative,assetId:p.asset_id,sourceKind:'existing CDN asset; see original attribution inventory'})]);added+=r.rowCount;
  }
  // Preserve complete photo/attribution objects, not just URLs.
  const docs=(await database().query('SELECT collection,original FROM documents')).rows;
  let referenced=0;
  async function visit(v,collection,trail=[]){if(!v||typeof v!=='object')return;
    if(!Array.isArray(v)){const url=v.url??v.src;if(typeof url==='string' && /^(https?:\/\/|\/__l5e\/assets-v1\/|\/)/.test(url)){
      const r=await database().query('INSERT INTO media(id,source_url,original_name,credit,license,attribution_source,metadata) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(source_url) DO UPDATE SET credit=CASE WHEN media.credit=\'\' THEN EXCLUDED.credit ELSE media.credit END,license=CASE WHEN media.license=\'\' THEN EXCLUDED.license ELSE media.license END,attribution_source=CASE WHEN media.attribution_source=\'\' THEN EXCLUDED.attribution_source ELSE media.attribution_source END',[randomUUID(),url,url.split('/').at(-1)?.split('?')[0]?.slice(0,200)||'Referenced media',String(v.credit??v.artist??''),String(v.license??v.licenseUrl??''),String(v.source??v.page??''),JSON.stringify({collection,path:trail,original:v})]);referenced+=r.rowCount;
    }}for(const [k,x]of Object.entries(v))if(x&&typeof x==='object')await visit(x,collection,[...trail,k]);
  }
  for(const d of docs)await visit(d.original,d.collection);return {pointers:pointers.length,added,referenced};
}
export async function attachOriginals(root){
  const rows=(await database().query("SELECT * FROM media WHERE metadata ? 'pointer'")).rows;await mkdir(mediaDir(),{recursive:true});let attached=0,missing=[];
  for(const row of rows){const rel=row.metadata.pointer.replace(/\.asset\.json$/,'');const source=path.join(root,rel);
    try{const bytes=await readFile(source);if(row.bytes!==null&&Number(row.bytes)!==bytes.length)throw new Error('Original size differs from pointer.');const name=row.id+path.extname(source);await writeFile(path.join(mediaDir(),name),bytes,{mode:0o600});await database().query("UPDATE media SET local_name=$2,storage='file',sha256=$3,bytes=$4 WHERE id=$1",[row.id,name,hash(bytes),bytes.length]);attached++;}catch(e){missing.push({pointer:row.metadata.pointer,error:e.code==='ENOENT'?'File not supplied':e.message});}
  }return{expected:rows.length,attached,missing};
}

// Point the pointer rows at originals already verified in private object storage (see storage-manifest.json).
export async function linkObjects(manifestPath){
  const manifest=JSON.parse(await readFile(manifestPath,'utf8')),byObject=new Map(manifest.files.map(f=>[f.object,f]));
  const rows=(await database().query("SELECT * FROM media WHERE metadata ? 'pointer'")).rows;let linked=0,missing=[];
  for(const row of rows){const key='originals/'+row.metadata.pointer.replace(/\.asset\.json$/,''),f=byObject.get(key);
    if(!f||!f.verified||(row.bytes!==null&&Number(row.bytes)!==f.bytes)){missing.push(row.metadata.pointer);continue;}
    await database().query("UPDATE media SET local_name=$2,storage='object',sha256=$3,bytes=$4 WHERE id=$1",[row.id,key,f.sha256,f.bytes]);linked++;}
  return {expected:rows.length,linked,missing};
}

// The Wikimedia Commons file behind a link, whatever size is requested; null for other hosts.
export function commonsFile(url){const m=/\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^\/?#]+)/.exec(String(url));if(!m)return null;try{return decodeURIComponent(m[1]).replaceAll(' ','_');}catch{return m[1];}}
// After `refresh`: keep the photo records in step with the collections. A record whose photo is now requested at another size keeps
// its identity and gets the new link; new photos are added; records no longer used are kept and marked, never deleted.
export async function refreshReferences(){
  const refs=new Map();
  const walk=(v,collection,trail=[])=>{if(!v||typeof v!=='object')return;if(!Array.isArray(v)){const url=v.url??v.src;if(typeof url==='string'&&/^(https?:\/\/|\/__l5e\/assets-v1\/|\/)/.test(url)&&!refs.has(url))refs.set(url,{v,collection,trail});}for(const [k,x]of Object.entries(v))if(x&&typeof x==='object')walk(x,collection,[...trail,k]);};
  const fields=v=>[String(v.credit??v.artist??''),String(v.license??v.licenseUrl??''),String(v.source??v.page??'')];
  const name=url=>url.split('/').at(-1)?.split('?')[0]?.slice(0,200)||'Referenced media';
  return transaction(async c=>{
    for(const d of (await c.query('SELECT collection,original FROM documents ORDER BY collection')).rows)walk(d.original,d.collection);
    const all=(await c.query('SELECT id,source_url,metadata FROM media ORDER BY created_at,id FOR UPDATE')).rows,have=new Set(all.map(r=>r.source_url));
    const wanted=new Map();for(const [url,ref]of refs)if(!have.has(url)){const key=commonsFile(url);if(key){if(!wanted.has(key))wanted.set(key,[]);wanted.get(key).push(url);}}
    let relinked=0,retired=0,restored=0,added=0;
    for(const row of all){if(!row.metadata||!Object.hasOwn(row.metadata,'collection'))continue;
      if(refs.has(row.source_url)){if(row.metadata.inUse===false){const {inUse,note,...rest}=row.metadata;await c.query('UPDATE media SET metadata=$2 WHERE id=$1',[row.id,JSON.stringify(rest)]);restored++;}continue;}
      const next=wanted.get(commonsFile(row.source_url))?.shift();
      if(next){const ref=refs.get(next),[credit,license,source]=fields(ref.v);
        await c.query("UPDATE media SET source_url=$2,original_name=$3,credit=CASE WHEN $4<>'' THEN $4 ELSE credit END,license=CASE WHEN $5<>'' THEN $5 ELSE license END,attribution_source=CASE WHEN $6<>'' THEN $6 ELSE attribution_source END,metadata=$7 WHERE id=$1",[row.id,next,name(next),credit,license,source,JSON.stringify({...row.metadata,collection:ref.collection,path:ref.trail,original:ref.v,previousUrl:row.source_url,inUse:undefined,note:undefined})]);have.add(next);relinked++;}
      else if(row.metadata.inUse!==false){await c.query('UPDATE media SET metadata=$2 WHERE id=$1',[row.id,JSON.stringify({...row.metadata,inUse:false,note:'No longer used on the website after a content refresh; record kept.'})]);retired++;}
    }
    for(const [url,ref]of refs){if(have.has(url))continue;const [credit,license,source]=fields(ref.v);
      await c.query('INSERT INTO media(id,source_url,original_name,credit,license,attribution_source,metadata) VALUES($1,$2,$3,$4,$5,$6,$7)',[randomUUID(),url,name(url),credit,license,source,JSON.stringify({collection:ref.collection,path:ref.trail,original:ref.v})]);have.add(url);added++;}
    await c.query('INSERT INTO activity(actor_id,action,detail) VALUES(NULL,$1,$2)',['media.refresh',JSON.stringify({relinked,added,retired,restored})]);
    return {referenced:refs.size,relinked,added,retired,restored,total:Number((await c.query('SELECT count(*) FROM media')).rows[0].count)};
  });
}
