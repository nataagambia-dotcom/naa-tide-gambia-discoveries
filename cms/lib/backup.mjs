import {database,transaction} from './db.mjs';import {canonical,hash,validateDocument} from './content.mjs';
export async function contentBackup(){
  return transaction(async c=>{await c.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');const documents=(await c.query('SELECT collection,title,source_path,source_bytes,source_sha256,original,draft,published,status,revision FROM documents ORDER BY collection')).rows;
    const media=(await c.query('SELECT id,source_url,original_name,local_name,mime,bytes,sha256,credit,license,attribution_source,metadata FROM media ORDER BY id')).rows;
    const payload={format:'nataa-content-backup-v1',createdAt:new Date().toISOString(),documents,media};return {...payload,sha256:hash(canonical(payload))};});
}
export async function restoreContent(user,backup,commit=false){
  if(backup?.format!=='nataa-content-backup-v1'||!Array.isArray(backup.documents))throw new Error('Not a NaTAA content backup.');
  const {sha256,...payload}=backup;if(hash(canonical(payload))!==sha256)throw new Error('Backup checksum does not match.');
  return transaction(async c=>{const current=(await c.query('SELECT * FROM documents ORDER BY collection FOR UPDATE')).rows;
    if(backup.documents.length!==current.length)throw new Error('Backup collection inventory differs from this database.');
    const names=new Set();for(const doc of backup.documents){if(names.has(doc.collection))throw new Error('Duplicate backup collection.');names.add(doc.collection);const old=current.find(d=>d.collection===doc.collection);if(!old||doc.source_sha256!==old.source_sha256)throw new Error('Backup does not match the preserved migration sources.');validateDocument(doc.collection,old.draft,doc.draft,old.original);}
    if(!commit)return {valid:true,collections:current.length,mode:'Restore drafts only; published content, accounts and media bytes remain unchanged.'};
    for(const doc of backup.documents){const old=current.find(d=>d.collection===doc.collection);await c.query('INSERT INTO versions(collection,revision,draft,published,status,actor_id) VALUES($1,$2,$3,$4,$5,$6)',[old.collection,old.revision,JSON.stringify(old.draft),old.published===null?null:JSON.stringify(old.published),old.status,user.id]);await c.query("UPDATE documents SET draft=$2,status='draft',revision=revision+1,updated_by=$3,updated_at=now() WHERE collection=$1",[doc.collection,JSON.stringify(doc.draft),user.id]);}
    await c.query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)',[user.id,'backup.restore-drafts',JSON.stringify({collections:current.length,sha256})]);return {restored:current.length};});
}
