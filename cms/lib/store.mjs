import { database,transaction } from './db.mjs';
import { atPath,patchPath,records,validateDocument,counts,same } from './content.mjs';
export async function listCollections() {
  const rows=(await database().query('SELECT collection,title,status,revision,updated_at,source_sha256,jsonb_typeof(draft) AS shape FROM documents ORDER BY collection')).rows;
  return rows;
}
export async function getDocument(collection) {
  const row=(await database().query('SELECT collection,title,status,revision,updated_at,draft,published,original FROM documents WHERE collection=$1',[collection])).rows[0];
  if(!row){const e=new Error('Collection not found.');e.status=404;throw e;}return {...row,records:records(row.draft),...counts(row.draft)};
}
export async function changeDocument(user,collection,revision,change,action) {
  return transaction(async c=>{
    const row=(await c.query('SELECT * FROM documents WHERE collection=$1 FOR UPDATE',[collection])).rows[0];
    if(!row)throw new Error('Collection not found.');
    if(row.revision!==revision) {const e=new Error('This collection changed. Reload before saving.');e.status=409;throw e;}
    const updated=change(row);validateDocument(collection,row.draft,updated.draft,row.original);
    if(collection==='tourism-sites') {
      for(const site of updated.draft) {
        const existing=(await c.query('SELECT * FROM registry WHERE key=$1',[site.key])).rows[0];
        if(existing && (existing.registry_id!==site.registryId || existing.number!==site.number)) throw new Error('Allocated registry identity and number must remain unchanged.');
        if(!existing) {
          if(user.role!=='owner') { const e=new Error('Only the owner can explicitly allocate new registry identities.');e.status=403;throw e; }
          const reservations=(await c.query("SELECT original FROM documents WHERE collection='registry-reassignments'")).rows[0]?.original??[];
          const retired=(await c.query("SELECT original FROM documents WHERE collection='registry-retirements'")).rows[0]?.original??[];
          if(reservations.some(r=>r.registryId===site.registryId||r.number===site.number)||retired.some(r=>r.key===site.key)) throw new Error('This identity or number is reserved; it cannot be reused through ordinary editing.');
          await c.query('INSERT INTO registry(key,registry_id,manuscript_id,number,identity) VALUES($1,$2,$3,$4,$5)',[site.key,site.registryId,site.manuscriptId??null,site.number,JSON.stringify(site)]);
        }
      }
    }
    const next=row.revision+1;
    await c.query('INSERT INTO versions(collection,revision,draft,published,status,actor_id) VALUES($1,$2,$3,$4,$5,$6)',[collection,row.revision,JSON.stringify(row.draft),row.published===null?null:JSON.stringify(row.published),row.status,user.id]);
    await c.query('UPDATE documents SET draft=$2,published=$3,status=$4,revision=$5,updated_by=$6,updated_at=now() WHERE collection=$1',[collection,JSON.stringify(updated.draft),updated.published===null?null:JSON.stringify(updated.published),updated.status,next,user.id]);
    await c.query('INSERT INTO activity(actor_id,action,collection,detail) VALUES($1,$2,$3,$4)',[user.id,action,collection,JSON.stringify({revision:next})]);
    return {revision:next,status:updated.status};
  });
}
export const saveRecord=(user,collection,revision,path,value)=>changeDocument(user,collection,revision,row=>({...row,draft:patchPath(row.draft,path,value),status:'draft'}),'content.edit');
export const workflow=(user,collection,revision,status)=>changeDocument(user,collection,revision,row=>({...row,status,published:status==='published'?row.draft:status==='draft'?row.published:null}),`content.${status}`);
export async function restoreVersion(user,collection,revision,version) {
  const snapshot=(await database().query('SELECT draft FROM versions WHERE collection=$1 AND revision=$2',[collection,version])).rows[0];
  if(!snapshot)throw new Error('Version not found.');
  return changeDocument(user,collection,revision,row=>({...row,draft:snapshot.draft,status:'draft'}),'content.restore-version');
}
export async function importRows(user,collection,revision,rows,commit=false) {
  const current=await getDocument(collection);if(current.revision!==revision)throw new Error('Reload this collection before importing.');
  if(!Array.isArray(rows)||!rows.length||rows.length>2000)throw new Error('Import 1–2,000 records per batch.');
  const seen=new Set();let doc=current.draft;
  for(const row of rows) {
    if(!Array.isArray(row.path)||!Object.hasOwn(row,'value'))throw new Error('Every row needs path and value. Use an exported template.');
    const key=JSON.stringify(row.path);if(seen.has(key))throw new Error('Duplicate import path.');seen.add(key);
    for(const previous of seen) { const a=JSON.parse(previous);if(previous!==key&&(a.every((v,i)=>row.path[i]===v)||row.path.every((v,i)=>a[i]===v)))throw new Error('Whole-collection and child paths cannot be mixed.'); }
    atPath(doc,row.path);doc=patchPath(doc,row.path,row.value);
  }
  validateDocument(collection,current.draft,doc,current.original);
  if(!commit)return {valid:true,rows:rows.length,changed:!same(doc,current.draft),revision};
  return changeDocument(user,collection,revision,row=>({...row,draft:doc,status:'draft'}),'content.import');
}
