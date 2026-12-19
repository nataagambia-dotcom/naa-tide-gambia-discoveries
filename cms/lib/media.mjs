import {randomUUID} from 'node:crypto';import path from 'node:path';
import {database,transaction} from './db.mjs';import {hash} from './content.mjs';import {storageMode,putBlob,deleteBlobs,verifyOriginal} from './storage.mjs';
export function dataDir(){if(!process.env.CMS_DATA_DIR)throw new Error('Set CMS_DATA_DIR to a private persistent directory.');return path.resolve(process.env.CMS_DATA_DIR);}
export function mediaDir(){return path.join(dataDir(),'media');}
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
  const bytes=Buffer.from(await file.arrayBuffer()),[mime,ext]=sniff(bytes),id=randomUUID(),mode=storageMode(),name=mode==='object'?`uploads/${id}${ext}`:id+ext,key=mode==='object'?name:'media/'+name;
  await putBlob(key,bytes,mime,mode);
  try{await transaction(async c=>{await c.query('INSERT INTO media(id,source_url,original_name,local_name,storage,mime,bytes,sha256,credit,license,attribution_source,metadata,created_by) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)',[id,`/api/cms/media/${id}/file`,String(file.name||'upload').split(/[\\/]/).at(-1).slice(0,200),name,mode,mime,bytes.length,hash(bytes),meta.credit.trim(),meta.license.trim(),meta.source??'',JSON.stringify({alt:meta.alt??'',sourceKind:'administrator upload'}),user.id]);await c.query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)',[user.id,'media.upload',JSON.stringify({id,bytes:bytes.length})]);});}catch(e){await deleteBlobs([key],mode).catch(()=>{});throw e;}return {id,url:`/api/cms/media/${id}/file`};
}
export async function verifyMedia(){const rows=(await database().query('SELECT id,local_name,storage,bytes,sha256 FROM media WHERE local_name IS NOT NULL')).rows;let valid=0,errors=[];for(const r of rows){try{await verifyOriginal(r);valid++;}catch(e){errors.push({id:r.id,error:e.message});}}return {total:rows.length,valid,errors};}
