import { createHash } from 'node:crypto';
export const hash = value => createHash('sha256').update(value).digest('hex');
export function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value !== null && typeof value === 'object') return `{${Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')}}`;
  return JSON.stringify(value);
}
export const same = (a,b) => canonical(a) === canonical(b);
export const identityFields = ['key','registryId','manuscriptId','entryId','id','slug','number'];
export function checkJson(value, depth=0) {
  if (depth > 40) throw new Error('Content is too deeply nested.');
  if (typeof value === 'number' && !Number.isFinite(value)) throw new Error('Coordinates and numbers must be finite.');
  if (value === undefined || typeof value === 'function') throw new Error('Invalid JSON content.');
  if (value && typeof value === 'object') for (const [k,v] of Object.entries(value)) {
    if (['__proto__','constructor','prototype'].includes(k)) throw new Error('Reserved field name.');
    if ((k==='lat'||k==='latitude') && typeof v==='number' && Math.abs(v)>90) throw new Error('Latitude must be between -90 and 90.');
    if ((k==='lng'||k==='longitude') && typeof v==='number' && Math.abs(v)>180) throw new Error('Longitude must be between -180 and 180.');
    checkJson(v,depth+1);
  }
}
// Existing identities and URL slugs cannot be changed by ordinary content editing.
function hasIdentity(value) {
  if (!value || typeof value !== 'object') return false;
  if (!Array.isArray(value) && identityFields.some(k=>value[k] !== undefined)) return true;
  return Object.values(value).some(hasIdentity);
}
export function protectIdentities(previous, next) {
  if (!previous || typeof previous !== 'object') return;
  if (hasIdentity(previous) && (!next || typeof next !== 'object' || Array.isArray(previous)!==Array.isArray(next)))
    throw new Error('Containers holding permanent identities cannot be removed or replaced.');
  if (Array.isArray(previous) && Array.isArray(next)) {
    for (const [index,old] of previous.entries()) {
      if (old && typeof old === 'object' && !Array.isArray(old)) {
        const keys=identityFields.filter(k=>old[k] !== undefined);
        if(keys.length) {
          const candidate=next.find(n=>n && typeof n==='object' && keys.every(k=>same(n[k],old[k])));
          if(!candidate)throw new Error('Existing IDs, numbering and URL slugs must be preserved. Archive/unpublish instead of deleting identified records.');
          protectIdentities(old,candidate);
        } else if(hasIdentity(old)) protectIdentities(old,next[index]);
      } else if(hasIdentity(old)) protectIdentities(old,next[index]);
    }
  } else if(previous && next && typeof previous==='object' && typeof next==='object') {
    for(const k of identityFields)if(previous[k] !== undefined && !same(previous[k],next[k]))throw new Error(`Permanent field ${k} cannot be changed.`);
    for(const k of Object.keys(previous))if(Object.hasOwn(next,k)||hasIdentity(previous[k]))protectIdentities(previous[k],next[k]);
  }
}
export function atPath(doc,path) { let v=doc; for(const k of path) { if(v === null || typeof v !== 'object' || !Object.hasOwn(v,k)) throw new Error('Record path does not exist.'); v=v[k]; } return v; }
export function patchPath(doc,path,value) {
  checkJson(value); if(!Array.isArray(path)||path.some(k=>typeof k!=='string'&& !Number.isInteger(k))) throw new Error('Invalid record path.');
  if(!path.length) return structuredClone(value);
  const copy=structuredClone(doc), parent=atPath(copy,path.slice(0,-1)),key=path.at(-1);
  if(['__proto__','constructor','prototype'].includes(String(key)) || !Object.hasOwn(parent,key)) throw new Error('Record path does not exist.');
  parent[key]=value; return copy;
}
const label = (v,fallback) => v && typeof v ==='object' ? String(v.title ?? v.name ?? v.label ?? v.registryId ?? v.entryId ?? v.id ?? v.slug ?? fallback) : fallback;
export function records(doc) {
  if(Array.isArray(doc)) return doc.map((v,i)=>({path:[i],label:label(v,`Record ${i+1}`),value:v}));
  const out=[];
  if(doc && typeof doc ==='object') {
    for(const [k,v] of Object.entries(doc)) {
      if(Array.isArray(v) && v.length && v.some(x=>x && typeof x==='object')) v.forEach((x,i)=>out.push({path:[k,i],label:label(x,`${k} ${i+1}`),value:x}));
      else if(v && typeof v==='object' && !Array.isArray(v) && Object.keys(doc).length>15) out.push({path:[k],label:k,value:v});
    }
  }
  return out.length ? [{path:[],label:'Whole collection & settings',value:doc},...out] : [{path:[],label:'Whole collection',value:doc}];
}
export function title(slug) { return slug.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '); }
export function counts(doc) { return { editableRecords: records(doc).filter(r=>r.path.length || !Array.isArray(doc)).length, bytes: Buffer.byteLength(JSON.stringify(doc)) }; }
export function validateRegistry(doc, original) {
  if(!Array.isArray(doc)) throw new Error('Tourism sites must be a list.');
  const keys=new Set(),ids=new Set(),numbers=new Set();
  for(const row of doc) {
    if(!row || typeof row!=='object') throw new Error('A site must be an object.');
    for(const [value,set,name] of [[row.key,keys,'site key'],[row.registryId,ids,'registry ID'],[row.number,numbers,'list number']]) {
      if(value !== undefined && value !== null && value !== '') { if(set.has(value)) throw new Error(`Duplicate ${name}: ${value}`); set.add(value); }
    }
    if(row.registryId && !/^NATAA[ -]ID-[DPG]\d{3}$/.test(row.registryId)) throw new Error('Registry ID must retain NaTAA format.');
    if(row.classification && !['Diamond','Platinum','Gold'].includes(row.classification)) throw new Error('Classification must be Diamond, Platinum or Gold.');
    if(!row.key || !row.registryId || !Number.isInteger(row.number)) throw new Error('Each site needs its owner-approved key, NaTAA ID and integer list number.');
  }
}
export function validateDocument(collection, previous, next, original) {
  checkJson(next); protectIdentities(previous,next); protectIdentities(original,next);
  if(collection==='tourism-sites') validateRegistry(next,original);
  if(collection==='site-seo') validateSeo(next);
  if(Buffer.byteLength(JSON.stringify(next))>12*1024*1024) throw new Error('Collection exceeds 12 MB.');
}

// Export siblings only: never mix the dashboard's root/child shortcuts.
export function exportRecords(doc) {
  if(Array.isArray(doc)) return doc.length ? records(doc) : [{path:[],label:'Empty collection',value:doc}];
  if(doc && typeof doc==='object') {
    const out=[];
    for(const [key,value] of Object.entries(doc)) {
      if(Array.isArray(value) && value.length) value.forEach((v,i)=>out.push({path:[key,i],label:label(v,`${key} ${i+1}`),value:v}));
      else out.push({path:[key],label:key,value});
    }
    return out.length?out:[{path:[],label:'Empty collection',value:doc}];
  }
  return [{path:[],label:'Collection',value:doc}];
}

// Website compatibility: published content must keep the structure the public pages were built on.
const kind = v => v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v;
function schemaOf(samples) {
  const s = { kinds: new Set(samples.map(kind)) }, objects = samples.filter(v => kind(v) === 'object'), items = samples.filter(Array.isArray).flat();
  if (objects.length) { s.props = {}; for (const k of Object.keys(objects[0])) if (objects.every(o => Object.hasOwn(o, k))) s.props[k] = schemaOf(objects.map(o => o[k])); }
  if (items.length) s.items = schemaOf(items);
  return s;
}
function checkShape(s, v, where, out) {
  if (out.length >= 5 || (s.kinds.size === 1 && s.kinds.has('null'))) return;
  const k = kind(v);
  if (!s.kinds.has(k)) { out.push(`${where || 'the collection'} must be ${[...s.kinds].join(' or ')}, not ${k}`); return; }
  if (k === 'object' && s.props) for (const [key, child] of Object.entries(s.props)) { const at = where ? `${where}.${key}` : key; if (!Object.hasOwn(v, key)) out.push(`${at} is missing`); else checkShape(child, v[key], at, out); }
  if (k === 'array' && s.items) v.forEach((x, i) => checkShape(s.items, x, `${where}[${i + 1}]`, out));
}
export function structureProblems(reference, value) { const out = []; checkShape(schemaOf([reference]), value, '', out); return out; }
export function appendAt(doc, parentPath, value) {
  checkJson(value); const copy = structuredClone(doc), parent = atPath(copy, parentPath);
  if (!Array.isArray(parent)) throw new Error('New entries can only be added to a list.');
  parent.push(value); return copy;
}
// Set one field inside a record; the last key may be new on an object or the next index of a list.
export function setField(record, field, value) {
  checkJson(value); if (!Array.isArray(field) || !field.length || field.some(k => typeof k !== 'string' && !Number.isInteger(k))) throw new Error('Invalid field path.');
  const copy = structuredClone(record), parent = atPath(copy, field.slice(0, -1)), key = field.at(-1);
  if (parent === null || typeof parent !== 'object' || ['__proto__', 'constructor', 'prototype'].includes(String(key))) throw new Error('Field path does not exist.');
  if (Array.isArray(parent) && (!Number.isInteger(key) || key < 0 || key > parent.length)) throw new Error('Field path does not exist.');
  parent[key] = value; return copy;
}
export function validateSeo(doc) {
  if (!Array.isArray(doc)) throw new Error('Site SEO must be a list of pages.');
  const seen = new Set();
  for (const e of doc) {
    if (!e || typeof e !== 'object' || Array.isArray(e) || typeof e.path !== 'string' || !/^\/[A-Za-z0-9\/._~%-]*$/.test(e.path) || e.path.length > 200) throw new Error('Each SEO entry needs a page address starting with "/".');
    if (seen.has(e.path)) throw new Error(`Duplicate SEO entry for ${e.path}.`); seen.add(e.path);
    if (typeof e.title !== 'string' || typeof e.description !== 'string' || e.title.length > 120 || e.description.length > 320) throw new Error('SEO title (max 120) and description (max 320) must be text.');
  }
}
