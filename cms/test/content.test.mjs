import test from 'node:test';import assert from 'node:assert/strict';
import {protectIdentities,patchPath,validateRegistry,validateDocument,canonical,same,checkJson,records,exportRecords} from '../lib/content.mjs';
import {passwordHash,passwordMatches,permits} from '../lib/auth.mjs';import {exportCsv,parseCsv,decodeImport,exportExcel} from '../lib/spreadsheets.mjs';
const site={key:'NATAA-ID-P001',registryId:'NATAA ID-P001',manuscriptId:'NATAA ID-P001',number:1,classification:'Platinum',title:'Arch 22'};
test('permanent NaTAA IDs cannot change',()=>assert.throws(()=>protectIdentities([site],[{...site,registryId:'NATAA ID-P002'}]),/IDs/));
test('numbering cannot change',()=>assert.throws(()=>protectIdentities([site],[{...site,number:2}]),/IDs/));
test('identified places cannot be silently removed',()=>assert.throws(()=>protectIdentities([site],[]),/Archive/));
test('existing page URLs cannot change',()=>assert.throws(()=>protectIdentities([{slug:'about'}],[{slug:'about-new'}]),/URL/));
test('reordering preserves identities',()=>assert.doesNotThrow(()=>protectIdentities([site,{...site,key:'B',registryId:'NATAA ID-P002',number:2}],[{...site,key:'B',registryId:'NATAA ID-P002',number:2},site])));
test('coordinates and classification retain exact values',()=>{const s={...site,lat:13.45,lng:-16.58};validateDocument('tourism-sites',[s],[{...s,title:'New description'}],[s]);assert.equal(s.lat,13.45);assert.equal(s.classification,'Platinum');});
test('coordinates outside geographical ranges are rejected',()=>assert.throws(()=>checkJson({lat:100}),/Latitude/));
test('duplicate registry IDs are rejected',()=>assert.throws(()=>validateRegistry([site,{...site,key:'B',number:2}],[site]),/Duplicate registry/));
test('duplicate list numbers are rejected',()=>assert.throws(()=>validateRegistry([site,{...site,key:'B',registryId:'NATAA ID-P002'}],[site]),/Duplicate list/));
test('nested edit does not mutate source or attribution',()=>{const original=[{...site,photos:[{url:'image.webp',credit:'Author',source:'Licence reference'}]}];const next=patchPath(original,[0,'title'],'New');assert.equal(original[0].title,'Arch 22');assert.deepEqual(next[0].photos,original[0].photos);});
test('prototype paths are rejected',()=>assert.throws(()=>patchPath({},['__proto__'],{}),/path/));
test('source comparison ignores JSON object key order without losing values',()=>assert.ok(same({a:1,b:['two']},{b:['two'],a:1})));
test('manual roles enforce publishing separately',()=>{assert.equal(permits('editor','edit'),true);assert.equal(permits('editor','publish'),false);assert.equal(permits('publisher','edit'),false);assert.equal(permits('viewer','read'),true);assert.equal(permits('admin','restore'),false);});
test('passwords are salted and checked securely',()=>{const h=passwordHash('Independent-Test-Password');assert.ok(passwordMatches('Independent-Test-Password',h));assert.equal(passwordMatches('wrong',h),false);assert.notEqual(h,passwordHash('Independent-Test-Password'));assert.throws(()=>passwordHash('short'));});
test('CSV preserves commas, quotes, newlines, IDs and nested references',async()=>{const input=[{path:[0],label:'=unsafe',value:{...site,title:'A, "place"\nGambia',photos:[{credit:'Photographer'}]}}];const csv=exportCsv(input);assert.ok(csv.includes("'=unsafe"));assert.deepEqual(await decodeImport(Buffer.from(csv),'csv'),[{path:input[0].path,value:input[0].value}]);});
test('Excel preserves GUID-like keys and nested fields as strings',async()=>{const rows=[{path:[0],label:'Example',value:{id:'2daae082-02dc-48b1-8ac8-eb7b8566b215',registryId:site.registryId,photos:[{credit:'Author'}]}}];const b=await exportExcel(rows);assert.deepEqual(await decodeImport(Buffer.from(b),'xlsx'),rows.map(({path,value})=>({path,value})));});
test('Excel refuses oversized cells instead of truncating content',async()=>await assert.rejects(()=>exportExcel([{path:[0],label:'Big',value:'x'.repeat(40000)}]),/32,767/));
test('empty collections remain represented',()=>{assert.deepEqual(records([]),[]);});

test('removing a parent cannot erase nested permanent identities',()=>{const old={regions:[{slug:'banjul',number:1,name:'Banjul'}]};for(const next of [{},null,{regions:null},{regions:[]}])assert.throws(()=>protectIdentities(old,next),/identities|IDs/);});
test('original baseline prevents accepting previously damaged nested identities',()=>assert.throws(()=>validateDocument('regions',{}, {}, {regions:[{slug:'banjul',number:1}]}),/identities/));
test('object export covers all fields with no overlapping paths',async()=>{const doc={intro:'NaTAA settings',regions:[{slug:'banjul',name:'Banjul'}],pending:[],national:['river']};const rows=exportRecords(doc);assert.ok(rows.every(r=>r.path.length>0));const decoded=await decodeImport(Buffer.from(exportCsv(rows)),'csv');let next=structuredClone(doc);for(const r of decoded)next=patchPath(next,r.path,r.value);assert.deepEqual(next,doc);});
import {commonsFile} from '../lib/media-seed.mjs';
test('a photo requested at another size is recognised as the same Commons file',()=>{const a='https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gambia_banjul_arch22.JPG/960px-Gambia_banjul_arch22.JPG?utm_source=x',b='https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Gambia_banjul_arch22.JPG/1920px-Gambia_banjul_arch22.JPG',c='https://upload.wikimedia.org/wikipedia/commons/8/83/Gambia_banjul_arch22.JPG';assert.equal(commonsFile(a),'Gambia_banjul_arch22.JPG');assert.equal(commonsFile(a),commonsFile(b));assert.equal(commonsFile(b),commonsFile(c));assert.notEqual(commonsFile(a),commonsFile('https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Banjul_Arch_22.jpg/1920px-Banjul_Arch_22.jpg'));assert.equal(commonsFile('/__l5e/assets-v1/abc/photo.jpg'),null);});

test('the Vercel entry names missing settings without values', async () => {
  const {missingSettings} = await import('../vercel-entry.mjs');
  assert.deepEqual(missingSettings({}), ['CMS_DATABASE_URL', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']);
  assert.deepEqual(missingSettings({CMS_DATABASE_URL: 'x', CMS_OBJECT_STORE_URL: 'y', CMS_OBJECT_STORE_KEY: 'z'}), []);
});
