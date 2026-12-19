import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
import path from 'node:path';import {sourceFiles,projectRoot} from '../lib/source.mjs';import {exportRecords,patchPath,same,protectIdentities,checkJson} from '../lib/content.mjs';import {exportCsv,decodeImport,exportExcel} from '../lib/spreadsheets.mjs';
for(const f of await sourceFiles()){
  test(`${f}: CSV exports preserve every field and relationship`,async()=>{const doc=JSON.parse(await readFile(path.join(projectRoot,'src/data',f),'utf8'));const exported=exportRecords(doc);const rows=await decodeImport(Buffer.from(exportCsv(exported)),'csv');let next=structuredClone(doc);for(const r of rows)next=patchPath(next,r.path,r.value);assert.ok(same(next,doc));protectIdentities(doc,next);checkJson(next);});
}
