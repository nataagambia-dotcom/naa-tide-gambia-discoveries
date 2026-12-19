import {readFile,readdir,stat,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';import {randomUUID} from 'node:crypto';
import {database,transaction} from './db.mjs';import {hash} from './content.mjs';import {projectRoot} from './source.mjs';
export function dataDir(){if(!process.env.CMS_DATA_DIR)throw new Error('Set CMS_DATA_DIR to a private persistent directory.');return path.resolve(process.env.CMS_DATA_DIR);}
export function mediaDir(){return path.join(dataDir(),'media');}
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
    try{const bytes=await readFile(source);if(row.bytes!==null&&Number(row.bytes)!==bytes.length)throw new Error('Original size differs from pointer.');const name=row.id+path.extname(source);await writeFile(path.join(mediaDir(),name),bytes,{mode:0o600});await database().query('UPDATE media SET local_name=$2,sha256=$3,bytes=$4 WHERE id=$1',[row.id,name,hash(bytes),bytes.length]);attached++;}catch(e){missing.push({pointer:row.metadata.pointer,error:e.code==='ENOENT'?'File not supplied':e.message});}
  }return{expected:rows.length,attached,missing};
}
function sniff(bytes){
  if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return ['image/png','.png'];
  if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return ['image/jpeg','.jpg'];
  if(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP')return ['image/webp','.webp'];
  if(['GIF87a','GIF89a'].includes(bytes.toString('ascii',0,6)))return ['image/gif','.gif'];
  if(bytes.toString('ascii',0,5)==='%PDF-')return ['application/pdf','.pdf'];
  if(bytes.toString('ascii',4,8)==='ftyp')return ['video/mp4','.mp4'];
  throw new Error('Upload PNG, JPEG, WebP, GIF, PDF or MP4. Active HTML/SVG and executable files are not accepted.');
}
export async function uploadMedia(user,file,meta){
  if(!file||typeof file.arrayBuffer!=='function'||file.size<1||file.size>32*1024*1024)throw new Error('Choose a file up to 32 MB.');
  if(!meta.credit?.trim()||!meta.license?.trim())throw new Error('Credit and permission/licence details are required.');
  const bytes=Buffer.from(await file.arrayBuffer()),[mime,ext]=sniff(bytes),id=randomUUID(),name=id+ext;await mkdir(mediaDir(),{recursive:true});await writeFile(path.join(mediaDir(),name),bytes,{mode:0o600,flag:'wx'});
  try{await transaction(async c=>{await c.query('INSERT INTO media(id,source_url,original_name,local_name,mime,bytes,sha256,credit,license,attribution_source,metadata,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)',[id,`/api/cms/media/${id}/file`,path.basename(file.name).slice(0,200),name,mime,bytes.length,hash(bytes),meta.credit.trim(),meta.license.trim(),meta.source??'',JSON.stringify({alt:meta.alt??'',sourceKind:'administrator upload'}),user.id]);await c.query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)',[user.id,'media.upload',JSON.stringify({id,bytes:bytes.length})]);});}catch(e){const{unlink}=await import('node:fs/promises');await unlink(path.join(mediaDir(),name));throw e;}return {id,url:`/api/cms/media/${id}/file`};
}
export async function verifyMedia(){const rows=(await database().query('SELECT id,local_name,bytes,sha256 FROM media WHERE local_name IS NOT NULL')).rows;let valid=0,errors=[];for(const r of rows){try{const b=await readFile(path.join(mediaDir(),path.basename(r.local_name)));if(b.length!==Number(r.bytes)||hash(b)!==r.sha256)throw new Error('Checksum mismatch');valid++;}catch(e){errors.push({id:r.id,error:e.message});}}return {total:rows.length,valid,errors};}
