// Stage 4 — provider-neutral AI layer. One small driver per provider, called with the owner's own key (never stored
// in the database). Add a provider by adding one driver; nothing else in the CMS knows which provider is in use.
import { randomUUID } from 'node:crypto';
import { database } from './db.mjs';
import { records, atPath } from './content.mjs';
import { createProposal } from './proposals.mjs';
import { getBlob, putBlob, storageMode } from './storage.mjs';
function fail(message, status = 400) { const e = new Error(message); e.status = status; throw e; }
export const providers = { openai: 'OpenAI', anthropic: 'Claude (Anthropic)', gemini: 'Gemini (Google)' };
export const keyFor = p => (p === 'openai' ? process.env.OPENAI_API_KEY : p === 'anthropic' ? process.env.ANTHROPIC_API_KEY : p === 'gemini' ? process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY : '') || '';
const defaults = { enabled: false, provider: '', model: '', monthlyLimitUsd: 10, inputPricePerMillion: 0, outputPricePerMillion: 0, monthlyTokenLimit: 3000000, publicEnabled: false, publicProvider: '', publicModel: '', publicMonthlyTokenLimit: 1000000 };
async function call(url, { method = 'POST', headers = {}, body } = {}) {
  let r; try { r = await fetch(url, { method, headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...headers }, ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(120000) }); }
  catch { fail('The AI provider could not be reached. Try again shortly.', 502); }
  const text = await r.text(); let data = null; try { data = JSON.parse(text); } catch { /* non-JSON error page */ }
  if (!r.ok) { const reason = String(data?.error?.message || data?.message || '').slice(0, 300); fail(`The AI provider refused the request (${r.status})${reason ? ': ' + reason : '.'}`, 502); }
  return data ?? {};
}
// Each driver keeps the provider's own message format for one run, so tool calls round-trip exactly as that provider expects.
const drivers = {
  // OpenAI Responses API: works for every current model, including those that only accept tools there.
  openai(key, model, system, history, tools, maxTokens) {
    let input = history.map(m => ({ role: m.role, content: m.text })), previous;
    return {
      async step() {
        const d = await call('https://api.openai.com/v1/responses', { headers: { authorization: `Bearer ${key}` }, body: { model, instructions: system, input, max_output_tokens: maxTokens, ...(previous ? { previous_response_id: previous } : {}), ...(tools.length ? { tools: tools.map(t => ({ type: 'function', name: t.name, description: t.description, parameters: t.parameters })) } : {}) } });
        const output = Array.isArray(d.output) ? d.output : []; previous = d.id;
        return { text: output.filter(o => o.type === 'message').flatMap(o => o.content || []).filter(c => c.type === 'output_text').map(c => c.text).join(''), calls: output.filter(o => o.type === 'function_call').map(c => { let args = {}; try { args = JSON.parse(c.arguments || '{}'); } catch { /* reported to the model as bad input */ } return { id: c.call_id, name: c.name, args }; }), usage: { input: d.usage?.input_tokens || 0, output: d.usage?.output_tokens || 0 } };
      },
      results(calls, outputs) { input = calls.map((c, i) => ({ type: 'function_call_output', call_id: c.id, output: JSON.stringify(outputs[i]) })); },
    };
  },
  anthropic(key, model, system, history, tools, maxTokens) {
    const messages = history.map(m => ({ role: m.role, content: m.text }));
    return {
      async step() {
        const d = await call('https://api.anthropic.com/v1/messages', { headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body: { model, max_tokens: maxTokens, system, messages, ...(tools.length ? { tools: tools.map(t => ({ name: t.name, description: t.description, input_schema: t.parameters })) } : {}) } });
        const content = Array.isArray(d.content) ? d.content : []; messages.push({ role: 'assistant', content });
        return { text: content.filter(b => b.type === 'text').map(b => b.text).join('\n'), calls: content.filter(b => b.type === 'tool_use').map(b => ({ id: b.id, name: b.name, args: b.input || {} })), usage: { input: d.usage?.input_tokens || 0, output: d.usage?.output_tokens || 0 } };
      },
      results(calls, outputs) { messages.push({ role: 'user', content: calls.map((c, i) => ({ type: 'tool_result', tool_use_id: c.id, content: JSON.stringify(outputs[i]) })) }); },
    };
  },
  gemini(key, model, system, history, tools, maxTokens) {
    const contents = history.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.text }] }));
    return {
      async step() {
        const d = await call(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model.replace(/^models\//, ''))}:generateContent`, { headers: { 'x-goog-api-key': key }, body: { systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: maxTokens }, ...(tools.length ? { tools: [{ functionDeclarations: tools.map(t => ({ name: t.name, description: t.description, parameters: t.parameters })) }] } : {}) } });
        const c = d.candidates?.[0]?.content, parts = Array.isArray(c?.parts) ? c.parts : []; if (parts.length) contents.push({ role: 'model', parts });
        return { text: parts.filter(p => typeof p.text === 'string' && !p.thought).map(p => p.text).join(''), calls: parts.filter(p => p.functionCall).map((p, i) => ({ id: String(i), name: p.functionCall.name, args: p.functionCall.args || {} })), usage: { input: d.usageMetadata?.promptTokenCount || 0, output: (d.usageMetadata?.candidatesTokenCount || 0) + (d.usageMetadata?.thoughtsTokenCount || 0) } };
      },
      results(calls, outputs) { contents.push({ role: 'user', parts: calls.map((c, i) => ({ functionResponse: { name: c.name, response: { result: outputs[i] } } })) }); },
    };
  },
};
// One provider-neutral completion. history: [{role:'user'|'assistant', text}]. onTool handles each tool call.
export async function complete({ provider, model, system, history, tools = [], onTool, maxTokens = 4000, maxSteps = 8, key = keyFor(provider) }) {
  if (!drivers[provider]) fail('Choose an AI provider in the AI settings.'); if (!model) fail('Choose a model in the AI settings.');
  if (!key) fail(`No ${providers[provider]} key is saved on this server yet.`, 409);
  const d = drivers[provider](key, model, system, history, tools, maxTokens), usage = { input: 0, output: 0 }; let text = '';
  for (let step = 0; step < maxSteps; step++) {
    const r = await d.step(); usage.input += r.usage.input; usage.output += r.usage.output; if (r.text) text = r.text;
    if (!r.calls.length || !onTool) break;
    const outputs = []; for (const c of r.calls) { try { outputs.push(await onTool(c.name, c.args)); } catch (e) { outputs.push({ error: e.code ? 'The request could not be completed.' : e.message }); } }
    d.results(r.calls, outputs);
  }
  return { text, usage };
}
export async function listModels(provider) {
  const key = keyFor(provider); if (!drivers[provider]) fail('Unknown provider.'); if (!key) fail(`No ${providers[provider]} key is saved on this server yet.`, 409);
  if (provider === 'openai') return (await call('https://api.openai.com/v1/models', { method: 'GET', headers: { authorization: `Bearer ${key}` } })).data?.map(m => m.id).filter(id => /^(gpt|o\d|chatgpt)/.test(id) && !/(audio|realtime|transcribe|tts|image|embedding|moderation|search)/.test(id)).sort().reverse() ?? [];
  if (provider === 'anthropic') return (await call('https://api.anthropic.com/v1/models?limit=100', { method: 'GET', headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' } })).data?.map(m => m.id) ?? [];
  return (await call('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { method: 'GET', headers: { 'x-goog-api-key': key } })).models?.filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => String(m.name).replace(/^models\//, '')).filter(id => /^gemini/.test(id)).sort().reverse() ?? [];
}
export async function getSettings() { return { ...defaults, ...((await database().query("SELECT value FROM settings WHERE key='ai'")).rows[0]?.value ?? {}) }; }
export async function saveSettings(user, input) {
  const current = await getSettings(), next = { ...current };
  for (const k of ['enabled', 'publicEnabled']) if (typeof input[k] === 'boolean') next[k] = input[k];
  for (const k of ['provider', 'publicProvider']) if (typeof input[k] === 'string') { if (input[k] && !drivers[input[k]]) fail('Unknown provider.'); next[k] = input[k]; }
  for (const k of ['model', 'publicModel']) if (typeof input[k] === 'string') { if (!/^[A-Za-z0-9._:\/-]{0,120}$/.test(input[k])) fail('Model name contains unexpected characters.'); next[k] = input[k]; }
  for (const k of ['monthlyLimitUsd', 'inputPricePerMillion', 'outputPricePerMillion', 'monthlyTokenLimit', 'publicMonthlyTokenLimit']) if (input[k] !== undefined) { const n = Number(input[k]); if (!Number.isFinite(n) || n < 0 || n > 1e9) fail('Limits and prices must be zero or more.'); next[k] = n; }
  await database().query("INSERT INTO settings(key,value,updated_by) VALUES('ai',$1,$2) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_by=EXCLUDED.updated_by,updated_at=now()", [JSON.stringify(next), user.id]);
  await database().query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)', [user.id, 'ai.settings', JSON.stringify({ enabled: next.enabled, provider: next.provider, model: next.model })]);
  return next;
}
export async function monthUsage() {
  const r = (await database().query("SELECT COALESCE(sum(input_tokens),0) AS input,COALESCE(sum(output_tokens),0) AS output,COALESCE(sum(cost_usd),0) AS cost,count(*) AS requests FROM ai_usage WHERE created_at >= date_trunc('month', now())")).rows[0];
  return { input: Number(r.input), output: Number(r.output), costUsd: Number(r.cost), requests: Number(r.requests) };
}
export async function settingsView() { const settings = await getSettings(); return { settings, usage: await monthUsage(), publicUsage: await publicUsage(), providers, keys: Object.fromEntries(Object.keys(providers).map(p => [p, !!keyFor(p)])) }; }
async function ready() {
  const s = await getSettings(); if (!s.enabled) fail('The AI assistant is switched off. An owner or admin can switch it on in AI settings.', 409);
  const u = await monthUsage();
  if (s.monthlyTokenLimit > 0 && u.input + u.output >= s.monthlyTokenLimit) fail('This month’s AI word limit is used up. Raise it in AI settings or wait for next month.', 409);
  if (s.monthlyLimitUsd > 0 && u.costUsd >= s.monthlyLimitUsd) fail('This month’s AI spending limit is reached. Raise it in AI settings or wait for next month.', 409);
  return s;
}
async function recordUsage(user, purpose, s, usage) {
  const cost = (usage.input * s.inputPricePerMillion + usage.output * s.outputPricePerMillion) / 1e6;
  await database().query('INSERT INTO ai_usage(user_id,purpose,provider,model,input_tokens,output_tokens,cost_usd) VALUES($1,$2,$3,$4,$5,$6,$7)', [user.id, purpose, s.provider, s.model, usage.input, usage.output, cost.toFixed(6)]);
}
const text = (description) => ({ type: 'string', description });
export const tools = [
  { name: 'list_collections', description: 'List every content collection with its title, status and number of entries.', parameters: { type: 'object', properties: {} } },
  { name: 'search_content', description: 'Find entries whose text contains all the given words. Returns collection, path and label for each match.', parameters: { type: 'object', properties: { query: text('Words to look for'), collection: text('Optional: limit to one collection slug') }, required: ['query'] } },
  { name: 'get_entry', description: 'Read one entry in full (the current draft).', parameters: { type: 'object', properties: { collection: text('Collection slug'), path_json: text('The entry path as a JSON array, e.g. [12] or ["items",3]') }, required: ['collection', 'path_json'] } },
  { name: 'propose_edit', description: 'Propose changes to fields of one existing entry. Nothing changes until a person approves.', parameters: { type: 'object', properties: { collection: text('Collection slug'), path_json: text('The entry path as a JSON array'), changes_json: text('JSON array of {"field":[...keys inside the entry],"value":<new value>}'), summary: text('One sentence for the reviewer: what changes and why') }, required: ['collection', 'path_json', 'changes_json', 'summary'] } },
  { name: 'propose_new_entry', description: 'Propose a new entry in a list, shaped like the existing entries of that list. Not available for tourism-sites.', parameters: { type: 'object', properties: { collection: text('Collection slug'), list_path_json: text('Path of the list as a JSON array; [] when the collection itself is the list'), value_json: text('The complete new entry as JSON'), summary: text('One sentence for the reviewer') }, required: ['collection', 'list_path_json', 'value_json', 'summary'] } },
  { name: 'propose_seo', description: 'Propose the search-engine title and description for one page address of the website.', parameters: { type: 'object', properties: { page_path: text('Page address such as /visit or /sites/NATAA-ID-D001'), title: text('Title, ideally under 60 characters'), description: text('Description, ideally under 160 characters'), summary: text('One sentence for the reviewer') }, required: ['page_path', 'title', 'description', 'summary'] } },
  { name: 'propose_translation', description: 'Propose a translation of one entry: the same fields with text translated; IDs, keys, numbers, addresses of pages and images unchanged.', parameters: { type: 'object', properties: { collection: text('Collection slug'), path_json: text('The entry path as a JSON array'), language: text('Language code such as fr, de, nl'), value_json: text('The translated entry as JSON, same fields as the original'), summary: text('One sentence for the reviewer') }, required: ['collection', 'path_json', 'language', 'value_json', 'summary'] } },
];
const parse = (value, what) => { try { return JSON.parse(value); } catch { fail(`${what} is not valid JSON.`); } };
const clip = value => { const s = JSON.stringify(value); return s.length > 40000 ? { truncated: true, start: s.slice(0, 40000) } : value; };
export async function runTool(user, name, args, conversation, made) {
  if (name === 'list_collections') return (await database().query('SELECT collection,title,status,live,draft FROM documents ORDER BY collection')).rows.map(r => ({ collection: r.collection, title: r.title, status: r.status, liveOnWebsite: r.live, entries: records(r.draft).length - 1 }));
  if (name === 'search_content') {
    const words = String(args.query || '').toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8); if (!words.length) fail('Give at least one word.');
    const rows = (await database().query('SELECT collection,draft FROM documents WHERE $1::text IS NULL OR collection=$1 ORDER BY collection', [args.collection || null])).rows, out = [];
    for (const r of rows) for (const e of records(r.draft)) { if (!e.path.length) continue; const hay = JSON.stringify(e.value).toLowerCase(); if (words.every(w => hay.includes(w))) { out.push({ collection: r.collection, path: e.path, label: e.label }); if (out.length >= 25) return out; } }
    return out;
  }
  const collection = String(args.collection || '');
  const row = async () => (await database().query('SELECT draft FROM documents WHERE collection=$1', [collection])).rows[0] ?? fail('Collection not found.');
  if (name === 'get_entry') return clip(atPath((await row()).draft, parse(args.path_json, 'path_json')));
  let proposal;
  if (name === 'propose_edit') proposal = await createProposal(user, { kind: 'edit', collection, path: parse(args.path_json, 'path_json'), changes: parse(args.changes_json, 'changes_json'), summary: args.summary, conversation });
  else if (name === 'propose_new_entry') proposal = await createProposal(user, { kind: 'create', collection, path: parse(args.list_path_json, 'list_path_json'), value: parse(args.value_json, 'value_json'), summary: args.summary, conversation });
  else if (name === 'propose_translation') proposal = await createProposal(user, { kind: 'translation', collection, path: parse(args.path_json, 'path_json'), lang: args.language, value: parse(args.value_json, 'value_json'), summary: args.summary, conversation });
  else if (name === 'propose_seo') {
    const draft = (await database().query("SELECT draft FROM documents WHERE collection='site-seo'")).rows[0]?.draft ?? [], index = draft.findIndex(e => e.path === args.page_path);
    proposal = index >= 0 ? await createProposal(user, { kind: 'edit', collection: 'site-seo', path: [index], changes: [{ field: ['title'], value: args.title }, { field: ['description'], value: args.description }], summary: args.summary, conversation })
      : await createProposal(user, { kind: 'create', collection: 'site-seo', path: [], value: { path: args.page_path, title: args.title, description: args.description }, summary: args.summary, conversation });
  } else fail('Unknown tool.');
  made.push(proposal); return { proposalId: proposal.id, status: 'waiting for a person to approve or reject' };
}
export const system = `You are the content assistant inside the NaTAA Gambia administration dashboard. You help the owner and editors create, improve, organise, translate and optimise the website's content: tourism sites and places, experiences, stories, news, themes, regions, classifications and page SEO.
Rules you always follow:
- You cannot change or publish anything yourself. Every change is a proposal made with a propose_* tool; a person approves or rejects it, and publishing is a further human step. Say so plainly; never claim something is live or saved.
- Look before you write: use search_content and get_entry to read the real entry first, and keep everything you were not asked to change.
- Permanent identities never change: key, registryId, manuscriptId, entryId, id, slug and number. Never invent a NaTAA ID or a list number. New registry places are added by the owner.
- Never invent facts. Opening hours, fees, phone numbers, dates, coordinates and distances come only from the entry or from what the user tells you; otherwise write "Not confirmed yet". Keep photo credits and licences exactly.
- Write in clear British English with a warm, accurate travel voice unless asked otherwise. Keep the slogan "Come. Experience. Belong." unchanged.
- One proposal per entry. Keep summaries to one sentence. After proposing, tell the user briefly what you proposed and that it waits in "AI proposals".
- If a request is unclear, ask one short question instead of guessing. You only work on website content, not on the website's code or design.`;
export async function chat(user, { conversation, message }) {
  if (typeof message !== 'string' || !message.trim() || message.length > 12000) fail('Write a message of up to 12,000 characters.');
  if (conversation !== undefined && conversation !== null && !/^[0-9a-f-]{36}$/.test(conversation)) fail('Unknown conversation.');
  const s = await ready(), id = conversation || randomUUID(), made = [];
  const history = (await database().query('SELECT role,content FROM (SELECT id,role,content FROM ai_messages WHERE conversation=$1 AND user_id=$2 ORDER BY id DESC LIMIT 20) m ORDER BY id', [id, user.id])).rows.map(r => ({ role: r.role, text: String(r.content.text ?? '') })).filter(m => m.text);
  history.push({ role: 'user', text: message.trim() });
  let result, failure;
  try { result = await complete({ provider: s.provider, model: s.model, system, history, tools, onTool: (name, args) => runTool(user, name, args, id, made) }); } catch (e) { failure = e; }
  if (result) await recordUsage(user, 'dashboard assistant', s, result.usage);
  if (failure) throw failure;
  const reply = result.text || (made.length ? 'I have prepared the proposals below for your review.' : 'I could not produce an answer. Please try rephrasing.');
  await database().query('INSERT INTO ai_messages(conversation,user_id,role,content) VALUES($1,$2,$3,$4),($1,$2,$5,$6)', [id, user.id, 'user', JSON.stringify({ text: message.trim() }), 'assistant', JSON.stringify({ text: reply, proposals: made.map(p => p.id) })]);
  return { conversation: id, reply, proposals: made, usage: result.usage };
}
export async function conversationMessages(user, id) {
  if (!/^[0-9a-f-]{36}$/.test(String(id))) fail('Unknown conversation.');
  return (await database().query('SELECT role,content,created_at FROM ai_messages WHERE conversation=$1 AND user_id=$2 ORDER BY id LIMIT 200', [id, user.id])).rows;
}
// The visitor-facing assistant uses the same layer; its choice of provider is also published to private storage
// so a host without a database connection can still answer (see publicAssistantConfig in the website code).
export function publicConfig(s) { return { enabled: !!(s.publicEnabled && s.publicProvider && s.publicModel), provider: s.publicProvider, model: s.publicModel, monthlyTokenLimit: s.publicMonthlyTokenLimit }; }
// Visitor-assistant usage on the owner's key is counted in private storage (one small file per month), because the
// public host may have no database connection. The count is approximate under simultaneous requests, never reset by them.
const usageKey = () => `published/ai-public-usage-${new Date().toISOString().slice(0, 7)}.json`;
export async function publicUsage() {
  try { const u = JSON.parse((await getBlob(usageKey(), storageMode(), { timeoutMs: 4000, fresh: true })).toString('utf8')); return { tokens: Number(u.tokens) || 0, requests: Number(u.requests) || 0 }; }
  catch (e) { if (e.missing) return { tokens: 0, requests: 0 }; throw e; }
}
export async function addPublicUsage(usage) {
  const u = await publicUsage(), next = { tokens: u.tokens + usage.input + usage.output, requests: u.requests + 1 };
  await putBlob(usageKey(), Buffer.from(JSON.stringify(next)), 'application/json', storageMode(), { overwrite: true }); return next;
}
