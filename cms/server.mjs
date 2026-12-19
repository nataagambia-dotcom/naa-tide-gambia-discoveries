import http from 'node:http';import {Readable} from 'node:stream';import {readFile} from 'node:fs/promises';import path from 'node:path';
import {database,transaction} from './lib/db.mjs';import {exportRecords} from './lib/content.mjs';import {authenticate,login,cleanUser,requirePermission,createUser,cookie,passwordHash} from './lib/auth.mjs';
import {listCollections,getDocument,saveRecord,workflow,restoreVersion,importRows} from './lib/store.mjs';import {exportCsv,exportExcel,decodeImport} from './lib/spreadsheets.mjs';
import {contentBackup,restoreContent} from './lib/backup.mjs';import {uploadMedia,mediaDir} from './lib/media.mjs';
function json(data,status=200,headers={}){return Response.json(data,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff',...headers}});}
function fail(message,status=400){const e=new Error(message);e.status=status;throw e;}
async function body(request){const data=await request.json().catch(()=>null);if(!data||typeof data!=='object'||Array.isArray(data))fail('Send a valid JSON object.');return data;}
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function validRevision(r){if(!Number.isSafeInteger(r)||r<1)fail('A current revision is required.');}
export async function handle(request){
  try{
    const url=new URL(request.url),segments=url.pathname.replace(/^\/api\/cms\/?/,'').split('/').filter(Boolean),method=request.method;
    if(url.pathname==='/health')return json({service:'NaTAA independent CMS'});
    if(!url.pathname.startsWith('/api/cms/'))fail('Not found.',404);
    const origin=request.headers.get('x-cms-original-origin')||url.origin;
    if(!['GET','HEAD'].includes(method)){
      const supplied=request.headers.get('origin');if(!supplied||supplied!==origin)fail('Cross-origin changes are not allowed.',403);
      if(process.env.CMS_ALLOWED_ORIGINS&&!process.env.CMS_ALLOWED_ORIGINS.split(',').includes(supplied))fail('This origin is not allowed.',403);
    }
    if(segments[0]==='session'&&method==='POST'){
      const b=await body(request);const result=await login(b.email,b.password);return json({user:result.user,csrf:result.csrf},200,{'set-cookie':cookie(result.token,origin)});
    }
    const user=await authenticate(request);
    if(segments[0]==='session'&&method==='GET')return json({user:cleanUser({...user,display_name:user.displayName}),csrf:user.csrf});
    if(segments[0]==='session'&&method==='DELETE'){await database().query('DELETE FROM sessions WHERE token_hash=$1',[user.tokenHash]);return json({signedOut:true},200,{'set-cookie':cookie('',origin,0)});}
    requirePermission(user,'read');
    if(segments[0]==='collections'&&segments.length===1&&method==='GET')return json({collections:await listCollections(),publicSource:'Unchanged source files — Phase 3 switch not authorised.'});
    if(segments[0]==='collections'&&segments[1]){
      const collection=segments[1];if(!/^[a-z0-9-]{1,80}$/.test(collection))fail('Invalid collection.');
      if(segments.length===2&&method==='GET')return json(await getDocument(collection));
      if(segments[2]==='record'&&method==='PUT'){requirePermission(user,'edit');const b=await body(request);validRevision(b.revision);return json(await saveRecord(user,collection,b.revision,b.path,b.value));}
      if(segments[2]==='workflow'&&method==='POST'){requirePermission(user,'publish');const b=await body(request);validRevision(b.revision);if(!['draft','published','unpublished','archived'].includes(b.status))fail('Unknown workflow state.');return json(await workflow(user,collection,b.revision,b.status));}
      if(segments[2]==='versions'&&method==='GET')return json({versions:(await database().query('SELECT revision,status,created_at FROM versions WHERE collection=$1 ORDER BY revision DESC LIMIT 100',[collection])).rows});
      if(segments[2]==='versions'&&method==='POST'){requirePermission(user,'edit');const b=await body(request);validRevision(b.revision);validRevision(b.version);return json(await restoreVersion(user,collection,b.revision,b.version));}
      if(segments[2]==='export'&&method==='GET'){
        const doc=await getDocument(collection),format=url.searchParams.get('format')||'json',template=exportRecords(doc.draft);let content,mime;
        if(format==='csv'){content=exportCsv(template);mime='text/csv;charset=utf-8';}
        else if(format==='xlsx'){content=await exportExcel(template);mime='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';}
        else if(format==='json'){content=JSON.stringify({collection,revision:doc.revision,records:template},null,2);mime='application/json';}
        else fail('Unknown export format.');
        return new Response(content,{headers:{'content-type':mime,'content-disposition':`attachment; filename="${collection}.${format}"`,'cache-control':'no-store','x-content-type-options':'nosniff'}});
      }
      if(segments[2]==='import'&&method==='POST'){
        requirePermission(user,'edit');const form=await request.formData(),file=form.get('file');if(!file||typeof file.arrayBuffer!=='function')fail('Choose an import file.');
        const revision=Number(form.get('revision'));validRevision(revision);const type=file.name?.split('.').at(-1);const rows=await decodeImport(Buffer.from(await file.arrayBuffer()),type);
        return json(await importRows(user,collection,revision,rows,form.get('commit')==='yes'));
      }
    }
    if(segments[0]==='activity'&&method==='GET')return json({activity:(await database().query('SELECT a.id,a.action,a.collection,a.detail,a.created_at,u.display_name FROM activity a LEFT JOIN users u ON u.id=a.actor_id ORDER BY a.id DESC LIMIT 200')).rows});
    if(segments[0]==='users'){
      requirePermission(user,'users');
      if(method==='GET')return json({users:(await database().query('SELECT id,email,display_name,role,active FROM users ORDER BY created_at')).rows.map(cleanUser)});
      if(method==='POST'){const b=await body(request);if(user.role!=='owner'&&b.role==='owner')fail('Only an owner can create another owner.',403);return json(await createUser(b,user.id),201);}
      if(method==='PUT'&&uuid.test(segments[1]??'')){
        const b=await body(request);if(typeof b.active!=='boolean')fail('Set active to true or false.');
        await transaction(async c=>{const row=(await c.query('SELECT * FROM users WHERE id=$1 FOR UPDATE',[segments[1]])).rows[0];if(!row)fail('User not found.',404);if(row.role==='owner'&&user.role!=='owner')fail('Only an owner can manage an owner.',403);if(row.id===user.id&&!b.active)fail('You cannot deactivate your own account.');
          if(row.role==='owner'&&!b.active){const active=(await c.query("SELECT id FROM users WHERE role='owner' AND active=true FOR UPDATE")).rows;if(active.length<=1)fail('At least one active owner must remain.');}
          await c.query('UPDATE users SET active=$2 WHERE id=$1',[row.id,b.active]);if(!b.active)await c.query('DELETE FROM sessions WHERE user_id=$1',[row.id]);await c.query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)',[user.id,'user.active',JSON.stringify({id:row.id,active:b.active})]);});return json({updated:true});
      }
    }
    if(segments[0]==='password'&&method==='PUT'){
      const b=await body(request),{passwordMatches}=await import('./lib/auth.mjs');const row=(await database().query('SELECT password_hash FROM users WHERE id=$1',[user.id])).rows[0];if(!passwordMatches(b.currentPassword,row.password_hash))fail('Current password is incorrect.',403);
      await transaction(async c=>{await c.query('UPDATE users SET password_hash=$2 WHERE id=$1',[user.id,passwordHash(b.password)]);await c.query('DELETE FROM sessions WHERE user_id=$1',[user.id]);await c.query('INSERT INTO activity(actor_id,action) VALUES($1,$2)',[user.id,'auth.password-change']);});return json({changed:true},200,{'set-cookie':cookie('',origin,0)});
    }
    if(segments[0]==='media'){
      if(segments.length===1&&method==='GET'){const page=Math.max(1,Math.min(10000,Number(url.searchParams.get('page'))||1)),q=(url.searchParams.get('q')||'').slice(0,100);const condition='WHERE original_name ILIKE $1 OR credit ILIKE $1';const total=Number((await database().query('SELECT count(*) FROM media '+condition,['%'+q+'%'])).rows[0].count);return json({media:(await database().query('SELECT * FROM media '+condition+' ORDER BY local_name IS NOT NULL DESC,created_at DESC LIMIT 40 OFFSET $2',['%'+q+'%',(page-1)*40])).rows,total,page});}
      if(segments.length===1&&method==='POST'){requirePermission(user,'media');const form=await request.formData();return json(await uploadMedia(user,form.get('file'),Object.fromEntries(['credit','license','source','alt'].map(k=>[k,String(form.get(k)||'')]))),201);}
      if(uuid.test(segments[1]??'')&&segments[2]==='file'&&method==='GET'){
        const row=(await database().query('SELECT * FROM media WHERE id=$1',[segments[1]])).rows[0];if(!row?.local_name)fail('Original file has not been supplied to independent storage.',404);
        const bytes=await readFile(path.join(mediaDir(),path.basename(row.local_name)));return new Response(bytes,{headers:{'content-type':row.mime||'application/octet-stream','content-disposition':`attachment; filename="${row.id}${path.extname(row.local_name)}"`,'cache-control':'no-store','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; sandbox"}});
      }
      if(uuid.test(segments[1]??'')&&method==='PUT'){requirePermission(user,'media');const b=await body(request);if(!b.credit?.trim()||!b.license?.trim())fail('Credit and licence are required.');await transaction(async c=>{const r=await c.query('UPDATE media SET credit=$2,license=$3,attribution_source=$4,metadata=metadata||$5::jsonb WHERE id=$1',[segments[1],b.credit,b.license,b.source||'',JSON.stringify({alt:b.alt||''})]);if(!r.rowCount)fail('Media not found.',404);await c.query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)',[user.id,'media.credit',JSON.stringify({id:segments[1]})]);});return json({updated:true});}
    }
    if(segments[0]==='backup'&&method==='GET'){requirePermission(user,'backup');const backup=await contentBackup();return new Response(JSON.stringify(backup),{headers:{'content-type':'application/json','content-disposition':'attachment; filename="nataa-content-backup.json"','cache-control':'no-store'}});}
    if(segments[0]==='backup'&&method==='POST'){requirePermission(user,'restore');const b=await body(request);if(b.commit&&b.confirm!=='RESTORE DRAFTS')fail('Type RESTORE DRAFTS to confirm.');return json(await restoreContent(user,b.backup,b.commit===true));}
    fail('Not found.',404);
  }catch(e){const status=e.status||400;if(e.code){console.error('CMS operation failed',e.code);return json({message:'The operation could not be completed. Check the server logs.'},500);}return json({message:e.message||'The operation could not be completed.'},status);}
}
if(process.argv[1]===new URL(import.meta.url).pathname){
  if(!process.env.CMS_DATABASE_URL||!process.env.CMS_DATA_DIR)throw new Error('Set CMS_DATABASE_URL and CMS_DATA_DIR before starting.');
  const server=http.createServer(async(req,res)=>{try{const chunks=[];let length=0;for await(const chunk of req){length+=chunk.length;if(length>36*1024*1024){res.writeHead(413);res.end('Request too large.');return;}chunks.push(chunk);}
    const request=new Request(`http://${req.headers.host||'localhost'}${req.url}`,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(chunks)}:{})});
    const response=await handle(request);res.writeHead(response.status,Object.fromEntries(response.headers.entries()));if(response.body)Readable.fromWeb(response.body).pipe(res);else res.end();
  }catch{res.writeHead(500,{'content-type':'application/json'});res.end(JSON.stringify({message:'CMS request failed.'}));}});
  server.requestTimeout=30000;server.headersTimeout=15000;server.listen(Number(process.env.CMS_PORT||8090),process.env.CMS_HOST||'127.0.0.1',()=>console.log('NaTAA CMS ready on private service port '+(process.env.CMS_PORT||8090)));
}
