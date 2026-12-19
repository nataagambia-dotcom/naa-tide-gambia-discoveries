import test,{after,before} from 'node:test';import assert from 'node:assert/strict';import {randomUUID} from 'node:crypto';import {mkdtemp,readFile} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
import {structureProblems,setField,validateSeo,appendAt} from '../lib/content.mjs';import {complete} from '../lib/ai.mjs';
const realFetch=globalThis.fetch;after(()=>{globalThis.fetch=realFetch;});
function fakeProvider(replies){const seen=[];globalThis.fetch=async(url,init)=>{seen.push({url:String(url),headers:init.headers,body:init.body?JSON.parse(init.body):null});const next=replies.shift();return new Response(JSON.stringify(next.body),{status:next.status??200});};return seen;}

test('published content must keep the structure the website pages rely on',()=>{
  const original=[{key:'a',title:'A',photos:[{url:'u',credit:'c'}],coords:[1,2],hours:null},{key:'b',title:'B',photos:[],coords:null,hours:'9–5'}];
  assert.deepEqual(structureProblems(original,[{...original[0],title:'Changed'},original[1]]),[]);
  assert.deepEqual(structureProblems(original,[...original,{key:'c',title:'C',photos:[],coords:null,hours:null}]),[]);
  assert.match(structureProblems(original,[{key:'a',photos:[],coords:null,hours:null},original[1]])[0],/title is missing/);
  assert.match(structureProblems(original,[{...original[0],title:5},original[1]])[0],/title must be string/);
  assert.match(structureProblems(original,[{...original[0],photos:[{url:'u'}]},original[1]])[0],/credit is missing/);
  assert.match(structureProblems(original,{})[0],/must be array/);
});
test('field changes and new entries stay inside the record',()=>{
  assert.deepEqual(setField({a:{b:1},list:['x']},['a','b'],2),{a:{b:2},list:['x']});
  assert.deepEqual(setField({list:['x']},['list',1],'y'),{list:['x','y']});
  assert.throws(()=>setField({list:['x']},['list',5],'y'),/does not exist/);
  assert.throws(()=>setField({},['__proto__'],{}),/does not exist/);
  assert.throws(()=>appendAt({a:1},[],{}),/only be added to a list/);
});
test('SEO entries need a page address, unique, with bounded text',()=>{
  validateSeo([{path:'/visit',title:'Visit',description:'Plan a visit.'}]);
  assert.throws(()=>validateSeo([{path:'visit',title:'',description:''}]),/starting with/);
  assert.throws(()=>validateSeo([{path:'/a',title:'',description:''},{path:'/a',title:'',description:''}]),/Duplicate/);
  assert.throws(()=>validateSeo([{path:'/a',title:'x'.repeat(121),description:''}]),/max 120/);
});
const tools=[{name:'echo',description:'Echo',parameters:{type:'object',properties:{word:{type:'string'}}}}];
test('the same request works through OpenAI, Claude and Gemini with the owner’s key',async()=>{
  const ran=[],onTool=async(name,args)=>{ran.push([name,args]);return {ok:true};},history=[{role:'user',text:'hello'}];
  let seen=fakeProvider([{body:{id:'r1',output:[{type:'function_call',call_id:'c1',name:'echo',arguments:'{"word":"hi"}'}],usage:{input_tokens:10,output_tokens:5}}},{body:{id:'r2',output:[{type:'message',content:[{type:'output_text',text:'Done'}]}],usage:{input_tokens:20,output_tokens:2}}}]);
  let r=await complete({provider:'openai',model:'m',key:'k-openai',system:'s',history,tools,onTool});assert.equal(r.text,'Done');assert.deepEqual(r.usage,{input:30,output:7});
  assert.equal(seen[0].headers.authorization,'Bearer k-openai');assert.equal(seen[0].body.instructions,'s');assert.equal(seen[1].body.previous_response_id,'r1');assert.deepEqual(seen[1].body.input,[{type:'function_call_output',call_id:'c1',output:'{"ok":true}'}]);
  seen=fakeProvider([{body:{content:[{type:'tool_use',id:'t1',name:'echo',input:{word:'hi'}}],usage:{input_tokens:3,output_tokens:4}}},{body:{content:[{type:'text',text:'Fini'}],usage:{input_tokens:1,output_tokens:1}}}]);
  r=await complete({provider:'anthropic',model:'m',key:'k-claude',system:'s',history,tools,onTool});assert.equal(r.text,'Fini');assert.equal(seen[0].headers['x-api-key'],'k-claude');assert.equal(seen[0].body.system,'s');assert.equal(seen[1].body.messages.at(-1).content[0].tool_use_id,'t1');
  seen=fakeProvider([{body:{candidates:[{content:{role:'model',parts:[{functionCall:{name:'echo',args:{word:'hi'}},thoughtSignature:'sig'}]}}],usageMetadata:{promptTokenCount:2,candidatesTokenCount:3}}},{body:{candidates:[{content:{role:'model',parts:[{text:'Klaar'}]}}],usageMetadata:{promptTokenCount:1,candidatesTokenCount:1}}}]);
  r=await complete({provider:'gemini',model:'m',key:'k-gemini',system:'s',history,tools,onTool});assert.equal(r.text,'Klaar');assert.equal(seen[0].headers['x-goog-api-key'],'k-gemini');assert.equal(seen[1].body.contents.at(-2).parts[0].thoughtSignature,'sig');assert.equal(seen[1].body.contents.at(-1).parts[0].functionResponse.name,'echo');
  assert.equal(ran.length,3);
});
test('a missing key or a provider refusal is reported, never hidden',async()=>{
  await assert.rejects(()=>complete({provider:'openai',model:'m',key:'',system:'s',history:[{role:'user',text:'x'}]}),/No OpenAI key/);
  fakeProvider([{status:429,body:{error:{message:'quota exceeded'}}}]);
  await assert.rejects(()=>complete({provider:'openai',model:'m',key:'k',system:'s',history:[{role:'user',text:'x'}]}),/refused the request \(429\): quota exceeded/);
});

const enabled=!!process.env.CMS_TEST_DATABASE_URL;const dbtest=(name,fn)=>test(name,{skip:!enabled},fn);
let handle,database,close,owner,editor,ownerAuth,editorAuth,start,dir;
async function request(route,method='GET',body,auth=ownerAuth){const headers={origin:'http://localhost:8090'};if(auth){headers.cookie=`nataa_cms_session=${auth.token}`;headers['x-csrf-token']=auth.csrf;}if(body)headers['content-type']='application/json';
  const r=await handle(new Request('http://localhost:8090/api/cms/'+route,{method,headers,...(body?{body:JSON.stringify(body)}:{})})),text=await r.text();let data;try{data=JSON.parse(text);}catch{data=text;}return {status:r.status,data,headers:r.headers};}
const doc=async name=>(await request('collections/'+name)).data;
before(async()=>{if(!enabled)return;dir=await mkdtemp(path.join(os.tmpdir(),'cms-p3-'));Object.assign(process.env,{CMS_DATABASE_URL:process.env.CMS_TEST_DATABASE_URL,CMS_DATA_DIR:dir,CMS_STORAGE:'file',OPENAI_API_KEY:'test-key'});
  ({handle}=await import('../server.mjs'));const db=await import('../lib/db.mjs');database=db.database;close=db.close;await db.migrate();await (await import('../lib/source.mjs')).seed();
  const {createUser,login}=await import('../lib/auth.mjs'),suffix=randomUUID(),password='Portable-Test-Password-123';
  owner=await createUser({email:`p3-owner-${suffix}@example.invalid`,displayName:'P3 owner',role:'owner',password});editor=await createUser({email:`p3-editor-${suffix}@example.invalid`,displayName:'P3 editor',role:'editor',password});ownerAuth=await login(owner.email,password);editorAuth=await login(editor.email,password);
  start=(await database().query("SELECT collection,draft,published,status,revision,live FROM documents WHERE collection IN ('stories','site-seo','tourism-sites')")).rows;});
after(async()=>{if(!enabled)return;const ids=[owner.id,editor.id];
  for(const d of start)await database().query('UPDATE documents SET draft=$2,published=$3,status=$4,revision=$5,live=$6,updated_by=null WHERE collection=$1',[d.collection,JSON.stringify(d.draft),d.published===null?null:JSON.stringify(d.published),d.status,d.revision,d.live]);
  for(const t of ['proposals WHERE created_by','translations WHERE updated_by','ai_messages WHERE user_id','ai_usage WHERE user_id','settings WHERE updated_by','releases WHERE actor_id','versions WHERE actor_id','activity WHERE actor_id','sessions WHERE user_id','users WHERE id'])await database().query(`DELETE FROM ${t}=ANY($1::uuid[])`,[ids]);
  await close();});

dbtest('nothing reaches the website until a collection is switched live, and only its published copy does',async()=>{
  let d=await doc('stories');const first=d.records.find(r=>r.path.length&&r.value&&typeof r.value==='object');
  const titleKey=['title','name','label'].find(k=>typeof first.value[k]==='string');assert.ok(titleKey);
  assert.equal((await request('collections/stories/record','PUT',{revision:d.revision,path:first.path,value:{...first.value,[titleKey]:'Draft only wording'}},editorAuth)).status,200);
  assert.equal((await request('collections/stories/live','PUT',{live:true},editorAuth)).status,403);
  let r=await request('collections/stories/live','PUT',{live:true});assert.equal(r.status,200);assert.equal(r.data.release.version,'source');assert.deepEqual(r.data.release.changed,[]);
  d=await doc('stories');r=await request('collections/stories/workflow','POST',{revision:d.revision,status:'published'});assert.equal(r.status,200);assert.deepEqual(r.data.release.changed,['stories']);
  const blob=JSON.parse(await readFile(path.join(dir,'published',`live-${r.data.release.version}.json`),'utf8'));assert.match(JSON.stringify(blob.collections.stories),/Draft only wording/);
  assert.equal(JSON.parse(await readFile(path.join(dir,'published','current.json'),'utf8')).version,r.data.release.version);
});
dbtest('a live collection cannot be unpublished, archived or published with a broken structure',async()=>{
  let d=await doc('stories');assert.equal((await request('collections/stories/workflow','POST',{revision:d.revision,status:'unpublished'})).status,409);
  assert.equal((await request('collections/stories/workflow','POST',{revision:d.revision,status:'archived'})).status,409);
  const broken=[...d.draft,5];
  assert.equal((await request('collections/stories/record','PUT',{revision:d.revision,path:[],value:broken})).status,200);d=await doc('stories');
  const r=await request('collections/stories/workflow','POST',{revision:d.revision,status:'published'});assert.equal(r.status,400);assert.match(r.data.message,/website pages need this structure/);
  assert.match(JSON.stringify((await doc('stories')).published),/Draft only wording/);
});
dbtest('one entry can be published on its own; switching live off returns the website to its built-in files',async()=>{
  let d=await doc('site-seo');assert.equal((await request('collections/site-seo/records','POST',{revision:d.revision,parent:[],value:{path:'/visit',title:'Visit The Gambia',description:'Plan your visit.'}},editorAuth)).status,201);
  d=await doc('site-seo');assert.equal((await request('collections/site-seo/records','POST',{revision:d.revision,parent:[],value:{path:'/visit',title:'Again',description:''}})).status,400);
  assert.equal((await request('collections/site-seo/publish-entry','POST',{revision:d.revision,path:[d.draft.length-1]},editorAuth)).status,403);
  let r=await request('collections/site-seo/publish-entry','POST',{revision:d.revision,path:[d.draft.length-1]});assert.equal(r.status,200);assert.equal(r.data.status,'published');
  d=await doc('site-seo');assert.equal(d.published.at(-1).path,'/visit');
  r=await request('collections/stories/live','PUT',{live:false});assert.equal(r.status,200);assert.ok(!r.data.release.changed.includes('stories'));
});
dbtest('AI works only when switched on, within the monthly limit, and its changes wait for a person',async()=>{
  assert.equal((await request('ai/chat','POST',{message:'hello'},editorAuth)).status,409);
  assert.equal((await request('ai/settings','PUT',{enabled:true},editorAuth)).status,403);
  let r=await request('ai/settings','PUT',{enabled:true,provider:'openai',model:'test-model',inputPricePerMillion:1,outputPricePerMillion:2,monthlyLimitUsd:1});assert.equal(r.status,200);assert.equal(r.data.keys.openai,true);assert.equal(r.data.keys.anthropic,false);assert.ok(!JSON.stringify(r.data).includes('test-key'));
  const before=await doc('tourism-sites'),site=before.draft[0];
  fakeProvider([{body:{id:'r1',output:[{type:'function_call',call_id:'a',name:'propose_edit',arguments:JSON.stringify({collection:'tourism-sites',path_json:'[0]',changes_json:JSON.stringify([{field:['description'],value:'A clearer description.'}]),summary:'Clearer description.'})},{type:'function_call',call_id:'b',name:'propose_edit',arguments:JSON.stringify({collection:'tourism-sites',path_json:'[0]',changes_json:JSON.stringify([{field:['registryId'],value:'NATAA ID-P999'}]),summary:'Change the ID.'})}],usage:{input_tokens:1000,output_tokens:500}}},{body:{id:'r2',output:[{type:'message',content:[{type:'output_text',text:'I proposed a clearer description.'}]}],usage:{input_tokens:1000,output_tokens:500}}}]);
  r=await request('ai/chat','POST',{message:'Improve the first site description'},editorAuth);assert.equal(r.status,200);assert.equal(r.data.proposals.length,1);assert.equal(r.data.reply,'I proposed a clearer description.');
  const after1=await doc('tourism-sites');assert.equal(after1.revision,before.revision);assert.equal(after1.draft[0].description,site.description);
  const pending=(await request('proposals')).data.proposals.filter(p=>p.id===r.data.proposals[0].id);assert.equal(pending.length,1);assert.equal(pending[0].before.description,site.description);assert.equal(pending[0].after.description,'A clearer description.');
  assert.equal((await request(`proposals/${pending[0].id}/decision`,'POST',{approve:true},null)).status,401);
  const decided=await request(`proposals/${pending[0].id}/decision`,'POST',{approve:true},editorAuth);assert.equal(decided.status,200);
  const after2=await doc('tourism-sites');assert.equal(after2.draft[0].description,'A clearer description.');assert.equal(after2.draft[0].registryId,site.registryId);assert.equal(after2.status,'draft');
  if(after2.published)assert.equal(after2.published[0].description,site.description);
  assert.equal((await request(`proposals/${pending[0].id}/decision`,'POST',{approve:false},editorAuth)).status,404);
  const usage=(await request('ai')).data.usage;assert.equal(usage.input,2000);assert.equal(usage.output,1000);assert.ok(Math.abs(usage.costUsd-0.004)<1e-9);
  await request('ai/settings','PUT',{monthlyLimitUsd:0.001});r=await request('ai/chat','POST',{message:'again'},editorAuth);assert.equal(r.status,409);assert.match(r.data.message,/spending limit/);
});
dbtest('a rejected proposal changes nothing; translations keep the original’s fields and identities',async()=>{
  const {createProposal}=await import('../lib/proposals.mjs'),d=await doc('tourism-sites'),site=d.draft[1];
  const p=await createProposal(editor,{kind:'edit',collection:'tourism-sites',path:[1],changes:[{field:['title'],value:'Rejected title'}],summary:'Test'});
  assert.equal((await request(`proposals/${p.id}/decision`,'POST',{approve:false,note:'No'},editorAuth)).status,200);assert.equal((await doc('tourism-sites')).draft[1].title,site.title);
  await assert.rejects(()=>createProposal(editor,{kind:'create',collection:'tourism-sites',path:[],value:{...site,key:'NEW',registryId:'NATAA ID-G999',number:999},summary:'New'}),/allocated by the owner/);
  await assert.rejects(()=>createProposal(editor,{kind:'translation',collection:'tourism-sites',path:[1],lang:'fr',value:{...site,key:'changed'},summary:'fr'}),/Keep key/);
  const t=await createProposal(editor,{kind:'translation',collection:'tourism-sites',path:[1],lang:'fr',value:{...site,title:'Titre'},summary:'fr'});
  assert.equal((await request('translations?collection=tourism-sites&path=[1]')).data.translations.length,0);
  assert.equal((await request(`proposals/${t.id}/decision`,'POST',{approve:true},editorAuth)).status,200);
  const list=(await request('translations?collection=tourism-sites&path=[1]')).data.translations;assert.equal(list[0].lang,'fr');assert.equal(list[0].value.title,'Titre');assert.equal(list[0].status,'approved');assert.equal(list[0].outdated,false);
  assert.equal((await doc('tourism-sites')).draft[1].title,site.title);
});
dbtest('draft preview needs a signed-in administrator',async()=>{
  assert.equal((await request('preview.js','GET',null,null)).status,401);
  const r=await request('preview.js');assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/javascript/);assert.match(r.data,/^globalThis\.__NATAA_LIVE__=\{/);assert.match(r.data,/A clearer description\./);
});
test('visitor-assistant usage on the owner’s key accumulates per month and its cap is published',async()=>{
  const {publicUsage,addPublicUsage,publicConfig}=await import('../lib/ai.mjs'),dir=await mkdtemp(path.join(os.tmpdir(),'cms-pub-')),saved={d:process.env.CMS_DATA_DIR,s:process.env.CMS_STORAGE};
  Object.assign(process.env,{CMS_DATA_DIR:dir,CMS_STORAGE:'file'});
  try{assert.deepEqual(await publicUsage(),{tokens:0,requests:0});await addPublicUsage({input:700,output:300});assert.deepEqual(await addPublicUsage({input:400,output:100}),{tokens:1500,requests:2});assert.deepEqual(await publicUsage(),{tokens:1500,requests:2});}
  finally{for(const [k,v] of [['CMS_DATA_DIR',saved.d],['CMS_STORAGE',saved.s]]){if(v===undefined)delete process.env[k];else process.env[k]=v;}}
  assert.deepEqual(publicConfig({publicEnabled:true,publicProvider:'openai',publicModel:'m',publicMonthlyTokenLimit:5000}),{enabled:true,provider:'openai',model:'m',monthlyTokenLimit:5000});
  assert.equal(publicConfig({publicEnabled:true,publicProvider:'',publicModel:'m',publicMonthlyTokenLimit:5000}).enabled,false);
});
