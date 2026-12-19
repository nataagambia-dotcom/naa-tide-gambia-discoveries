import { useEffect, useState, type FormEvent } from "react";
import { Bot, Check, Eye, Globe, Languages, RefreshCw, Send, X } from "lucide-react";

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Kit = {
  api: <T>(path: string, method?: string, body?: unknown) => Promise<T>;
  run: (fn: () => Promise<void>) => Promise<void>;
  can: (action: string) => boolean;
  busy: boolean;
  setMessage: (message: string) => void;
};
type Release = { version: string; updatedAt: string; live: string[]; changed: string[] };
type ReleaseResult = { release?: Release; releaseError?: string };
type SiteCollection = { collection: string; title: string; status: string; live: boolean; has_published: boolean; differs: boolean };
type Website = { current: Release | null; siteSwitch: boolean; storage: string; collections: SiteCollection[] };

export function releaseNote(result: ReleaseResult, done: string): string {
  if (result.releaseError) return result.releaseError;
  return result.release ? `${done} The website copy was updated (${result.release.changed.length} collection${result.release.changed.length === 1 ? "" : "s"} differ from the built-in files).` : done;
}

export function WebsitePanel({ kit }: { kit: Kit }) {
  const { api, run, can, busy, setMessage } = kit;
  const [site, setSite] = useState<Website | null>(null);
  const load = async () => setSite(await api<Website>("website"));
  useEffect(() => { void run(load); }, []);
  const toggle = (c: SiteCollection) => run(async () => {
    const r = await api<ReleaseResult>(`collections/${c.collection}/live`, "PUT", { live: !c.live });
    await load();
    setMessage(releaseNote(r, c.live ? `${c.title} now uses the website’s built-in file again.` : `${c.title} is now read from your published content.`));
  });
  return <>
    <div className="cms-title"><div><span className="cms-eyebrow">LIVE PUBLISHING</span><h2>Website publishing</h2><p>Choose which collections the public website reads from your published content. Everything else keeps using the files the website was built with.</p></div>
      <div className="cms-actions"><button disabled={busy} onClick={() => void run(load)}><RefreshCw size={16} /> Reload</button></div></div>
    <div className="cms-panel"><h3><Globe size={18} /> Current website copy</h3>
      {site ? <>
        <p>{site.current ? <>Last updated {new Date(site.current.updatedAt).toLocaleString("en-GB")} · {site.current.live.length} live collection{site.current.live.length === 1 ? "" : "s"} · {site.current.changed.length} differ from the built-in files.</> : "Nothing has been sent to the website yet."}</p>
        {!site.siteSwitch && <p className="cms-note">Live content is switched off on this server (CMS_LIVE_CONTENT is not “on”), so the website ignores these choices here.</p>}
        <p className="cms-note">After you publish, visitors see the change within about a minute. Until the server next restarts, pages are assembled in the visitor’s browser from the new content. A collection that is live cannot be unpublished or archived; switch it off here first.</p>
        <div className="cms-actions">{can("publish") && <button disabled={busy} onClick={() => void run(async () => { await api("website/release", "POST", {}); await load(); setMessage("Website copy rebuilt from your published content."); })}>Update website now</button>}
          <button disabled={busy} onClick={() => void run(async () => { await api("preview", "POST", {}); window.open("/", "_blank", "noopener"); setMessage("Draft preview opened in a new tab. Only you can see it, for two hours on this device."); })}><Eye size={16} /> Preview drafts on the website</button>
          <button disabled={busy} onClick={() => void run(async () => { await api("preview", "DELETE"); setMessage("Draft preview stopped on this device."); })}>Stop preview</button></div>
      </> : <p>Loading…</p>}
    </div>
    <div className="cms-panel"><h3>Collections</h3>
      {site?.collections.map((c) => <div className="cms-version" key={c.collection}>
        <div><strong>{c.title}</strong><p>{c.status}{c.differs ? " · published content differs from the built-in file" : " · same as the built-in file"}</p></div>
        <label className="cms-check"><input type="checkbox" checked={c.live} disabled={busy || !can("publish") || (!c.live && !c.has_published)} onChange={() => void toggle(c)} />Live on website</label>
      </div>)}
    </div>
  </>;
}

type Proposal = { id: string; kind: string; collection: string; path: (string | number)[]; before: Json; after: Json; summary: string; status: string; created_at: string; created_name: string | null; decided_name: string | null; note: string | null; detail: { lang?: string } };
function flatten(value: Json, prefix: string, out: Map<string, string>) {
  if (value !== null && typeof value === "object") {
    const entries: [string | number, Json][] = Array.isArray(value) ? value.map((v, i): [number, Json] => [i + 1, v]) : Object.entries(value);
    if (!entries.length) out.set(prefix || "(entry)", Array.isArray(value) ? "(empty list)" : "(empty)");
    for (const [k, v] of entries) flatten(v, prefix ? `${prefix} › ${k}` : String(k), out);
  } else out.set(prefix || "(entry)", value === null ? "(not specified)" : String(value));
}
export function changes(before: Json, after: Json): { field: string; from: string; to: string }[] {
  const a = new Map<string, string>(), b = new Map<string, string>();
  if (before !== null) flatten(before, "", a);
  flatten(after, "", b);
  return [...new Set([...a.keys(), ...b.keys()])].filter((k) => a.get(k) !== b.get(k)).map((k) => ({ field: k, from: a.get(k) ?? "", to: b.get(k) ?? "(removed)" }));
}
export function ProposalsPanel({ kit }: { kit: Kit }) {
  const { api, run, can, busy, setMessage } = kit;
  const [status, setStatus] = useState("pending"), [list, setList] = useState<Proposal[]>([]);
  const load = async (s = status) => { setList((await api<{ proposals: Proposal[] }>("proposals?status=" + s)).proposals); setStatus(s); };
  useEffect(() => { void run(() => load()); }, []);
  const decide = (p: Proposal, approve: boolean) => run(async () => {
    await api(`proposals/${p.id}/decision`, "POST", { approve });
    await load();
    setMessage(approve ? (p.kind === "translation" ? "Translation approved and stored." : "Approved and saved as a draft. It is not published until you publish it.") : "Proposal rejected. Nothing was changed.");
  });
  return <>
    <div className="cms-title"><div><span className="cms-eyebrow">REVIEW BEFORE ANYTHING CHANGES</span><h2>AI proposals</h2><p>The assistant cannot change content. Each suggestion waits here; approving saves it as a draft only, and publishing remains your separate step.</p></div>
      <div className="cms-actions">{["pending", "approved", "rejected"].map((s) => <button key={s} aria-pressed={status === s} disabled={busy} onClick={() => void run(() => load(s))}>{s[0]?.toUpperCase()}{s.slice(1)}</button>)}</div></div>
    {!list.length && <div className="cms-panel"><p>No {status} proposals.</p></div>}
    {list.map((p) => { const diff = changes(p.kind === "create" ? null : p.before, p.after); return <div className="cms-panel" key={p.id}>
      <h3>{p.summary}</h3>
      <p>{p.kind === "create" ? "New entry in" : p.kind === "translation" ? `Translation (${p.detail.lang ?? ""}) of an entry in` : "Change to an entry in"} <strong>{p.collection}</strong> · {JSON.stringify(p.path)} · {p.created_name ?? "Assistant"} · {new Date(p.created_at).toLocaleString("en-GB")}</p>
      <div className="cms-diff">{diff.slice(0, 60).map((d) => <div key={d.field}><strong>{d.field}</strong>{p.kind !== "create" && <del>{d.from || "(not present)"}</del>}<ins>{d.to}</ins></div>)}{diff.length > 60 && <p>…and {diff.length - 60} more fields.</p>}</div>
      {p.status === "pending" ? can("edit") && <div className="cms-actions"><button className="cms-primary" disabled={busy} onClick={() => void decide(p, true)}><Check size={16} /> Approve as draft</button><button disabled={busy} onClick={() => void decide(p, false)}><X size={16} /> Reject</button></div>
        : <p className="cms-note">{p.status} by {p.decided_name ?? "an administrator"}{p.note ? ` — ${p.note}` : ""}</p>}
    </div>; })}
  </>;
}

type AiSettings = { enabled: boolean; provider: string; model: string; monthlyLimitUsd: number; inputPricePerMillion: number; outputPricePerMillion: number; monthlyTokenLimit: number; publicEnabled: boolean; publicProvider: string; publicModel: string; publicMonthlyTokenLimit: number };
type AiView = { settings: AiSettings; usage: { input: number; output: number; costUsd: number; requests: number }; publicUsage: { tokens: number; requests: number }; providers: Record<string, string>; keys: Record<string, boolean>; publicSaved?: boolean };
type ChatLine = { role: "user" | "assistant"; text: string; proposals?: number };
export function AssistantPanel({ kit, seed, clearSeed, openProposals }: { kit: Kit; seed: string; clearSeed: () => void; openProposals: () => void }) {
  const { api, run, can, busy, setMessage } = kit;
  const [view, setView] = useState<AiView | null>(null), [models, setModels] = useState<string[]>([]), [publicModels, setPublicModels] = useState<string[]>([]);
  const [lines, setLines] = useState<ChatLine[]>([]), [conversation, setConversation] = useState<string | null>(null), [draft, setDraft] = useState(seed), [thinking, setThinking] = useState(false);
  useEffect(() => { void run(async () => setView(await api<AiView>("ai"))); }, []);
  useEffect(() => { if (seed) { setDraft(seed); clearSeed(); } }, [seed]);
  const s = view?.settings;
  async function send(e: FormEvent) {
    e.preventDefault(); const text = draft.trim(); if (!text || thinking) return;
    setLines((l) => [...l, { role: "user", text }]); setDraft(""); setThinking(true); setMessage("");
    try {
      const r = await api<{ conversation: string; reply: string; proposals: unknown[] }>("ai/chat", "POST", { message: text, ...(conversation ? { conversation } : {}) });
      setConversation(r.conversation); setLines((l) => [...l, { role: "assistant", text: r.reply, proposals: r.proposals.length }]);
      setView(await api<AiView>("ai"));
    } catch (error) { setLines((l) => [...l, { role: "assistant", text: error instanceof Error ? error.message : "The assistant could not answer." }]); }
    finally { setThinking(false); }
  }
  const saveSettings = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget); void run(async () => {
    const r = await api<AiView>("ai/settings", "PUT", { enabled: f.get("enabled") === "on", provider: f.get("provider"), model: f.get("model"), monthlyLimitUsd: Number(f.get("monthlyLimitUsd")), inputPricePerMillion: Number(f.get("inputPricePerMillion")), outputPricePerMillion: Number(f.get("outputPricePerMillion")), monthlyTokenLimit: Number(f.get("monthlyTokenLimit")), publicEnabled: f.get("publicEnabled") === "on", publicProvider: f.get("publicProvider"), publicModel: f.get("publicModel"), publicMonthlyTokenLimit: Number(f.get("publicMonthlyTokenLimit")) });
    setView(r); setMessage(r.publicSaved === false ? "Settings saved, but the visitor assistant’s copy could not be stored; save again shortly." : "AI settings saved.");
  }); };
  const loadModels = (provider: string, set: (m: string[]) => void) => run(async () => { const r = await api<{ models: string[] }>("ai/models?provider=" + encodeURIComponent(provider)); set(r.models); setMessage(`${r.models.length} models available with your key. Choose one in the model box.`); });
  return <>
    <div className="cms-title"><div><span className="cms-eyebrow">YOUR OWN AI KEY</span><h2>AI assistant</h2><p>Ask in plain language to create, improve, organise, translate or optimise content. Every change becomes a proposal for you to approve or reject.</p></div></div>
    {s && <div className="cms-panel"><h3><Bot size={18} /> Status</h3>
      <p>{s.enabled ? <>On · {view.providers[s.provider] ?? "no provider chosen"} · {s.model || "no model chosen"}</> : "Switched off. Manual editing works fully without it."}</p>
      <p>This month: {view.usage.requests} requests · {(view.usage.input + view.usage.output).toLocaleString("en-GB")} of {s.monthlyTokenLimit.toLocaleString("en-GB")} tokens{s.inputPricePerMillion || s.outputPricePerMillion ? <> · about ${view.usage.costUsd.toFixed(2)} of ${s.monthlyLimitUsd.toFixed(2)}</> : " · enter your provider’s prices below to track spending in dollars"}.</p>
      <p>Keys saved on this server: {Object.entries(view.providers).map(([k, label]) => `${label} ${view.keys[k] ? "✓" : "—"}`).join(" · ")}</p></div>}
    <div className="cms-panel"><div className="cms-title"><h3>Conversation</h3><button disabled={thinking} onClick={() => { setLines([]); setConversation(null); }}>New conversation</button></div>
      <div className="cms-chat" aria-live="polite">{!lines.length && <p className="cms-note">Examples: “Improve the description of Arch 22 and keep the facts.” · “Write SEO titles and descriptions for /visit and /halal-travel.” · “Translate the Kunta Kinteh Island entry into French.”</p>}
        {lines.map((l, i) => <div key={i} className={`cms-bubble cms-bubble-${l.role}`}><p>{l.text}</p>{!!l.proposals && <button onClick={openProposals}>Review {l.proposals} proposal{l.proposals === 1 ? "" : "s"}</button>}</div>)}
        {thinking && <div className="cms-bubble cms-bubble-assistant"><p>Working…</p></div>}</div>
      {can("edit") ? <form onSubmit={send}><label className="cms-field">Your instruction<textarea rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={12000} placeholder="Describe what you would like changed or written" /></label><button className="cms-primary" disabled={thinking || !draft.trim()}><Send size={16} /> Send</button></form> : <p className="cms-note">Your role can read content but not ask for changes.</p>}
    </div>
    {s && can("users") && <div className="cms-panel"><h3>AI settings</h3><p>Keys are stored as private server settings, never in the database or the browser. Choose the provider, load its model list with your key and pick a model. Prices are per million tokens from your provider’s price list; with them filled in, the dollar limit is enforced as well as the token limit.</p>
      <form onSubmit={saveSettings} key={JSON.stringify(s)}>
        <label className="cms-check"><input type="checkbox" name="enabled" defaultChecked={s.enabled} />Dashboard assistant switched on</label>
        <label className="cms-field">Provider<select name="provider" defaultValue={s.provider}><option value="">Choose…</option>{Object.entries(view.providers).map(([k, label]) => <option key={k} value={k}>{label}{view.keys[k] ? "" : " (no key saved)"}</option>)}</select></label>
        <label className="cms-field">Model<input name="model" defaultValue={s.model} list="cms-models" autoComplete="off" /></label><datalist id="cms-models">{models.map((m) => <option key={m} value={m} />)}</datalist>
        <div className="cms-actions">{Object.entries(view.providers).filter(([k]) => view.keys[k]).map(([k, label]) => <button type="button" key={k} disabled={busy} onClick={() => void loadModels(k, setModels)}>Load {label} models</button>)}</div>
        <label className="cms-field">Monthly token limit<input name="monthlyTokenLimit" type="number" min={0} step={1000} defaultValue={s.monthlyTokenLimit} /></label>
        <label className="cms-field">Monthly spending limit (US$)<input name="monthlyLimitUsd" type="number" min={0} step="0.01" defaultValue={s.monthlyLimitUsd} /></label>
        <label className="cms-field">Price per million input tokens (US$)<input name="inputPricePerMillion" type="number" min={0} step="0.001" defaultValue={s.inputPricePerMillion} /></label>
        <label className="cms-field">Price per million output tokens (US$)<input name="outputPricePerMillion" type="number" min={0} step="0.001" defaultValue={s.outputPricePerMillion} /></label>
        <h3>Visitor assistant (Ask NaTAA)</h3><p>When switched on with a provider and model, the public assistant answers through your own key instead of Lovable’s AI service.</p>
        <label className="cms-check"><input type="checkbox" name="publicEnabled" defaultChecked={s.publicEnabled} />Use my own key for the visitor assistant</label>
        <label className="cms-field">Visitor assistant provider<select name="publicProvider" defaultValue={s.publicProvider}><option value="">Choose…</option>{Object.entries(view.providers).map(([k, label]) => <option key={k} value={k}>{label}{view.keys[k] ? "" : " (no key saved)"}</option>)}</select></label>
        <label className="cms-field">Visitor assistant model<input name="publicModel" defaultValue={s.publicModel} list="cms-public-models" autoComplete="off" /></label><datalist id="cms-public-models">{[...models, ...publicModels].map((m) => <option key={m} value={m} />)}</datalist>
        <label className="cms-field">Visitor assistant monthly token limit (used this month: {view.publicUsage.tokens.toLocaleString("en-GB")} in {view.publicUsage.requests} answers)<input name="publicMonthlyTokenLimit" type="number" min={0} step={1000} defaultValue={s.publicMonthlyTokenLimit} /></label>
        <button className="cms-primary" disabled={busy}>Save AI settings</button>
      </form></div>}
  </>;
}

type SeoEntry = { path: string; title: string; description: string };
type SeoDoc = { revision: number; status: string; live: boolean; draft: SeoEntry[]; published: SeoEntry[] | null };
export function SeoPanel({ kit, askAi }: { kit: Kit; askAi: (prompt: string) => void }) {
  const { api, run, can, busy, setMessage } = kit;
  const [doc, setDoc] = useState<SeoDoc | null>(null);
  const load = async () => setDoc(await api<SeoDoc>("collections/site-seo"));
  useEffect(() => { void run(load); }, []);
  if (!doc) return <div className="cms-panel"><p>Loading…</p></div>;
  const save = (index: number, e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const f = new FormData(e.currentTarget), entry = doc.draft[index]; if (!entry) return; void run(async () => { await api("collections/site-seo/record", "PUT", { revision: doc.revision, path: [index], value: { path: entry.path, title: String(f.get("title") ?? ""), description: String(f.get("description") ?? "") } }); await load(); setMessage("SEO draft saved."); }); };
  const add = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const form = e.currentTarget, f = new FormData(form); void run(async () => { await api("collections/site-seo/records", "POST", { revision: doc.revision, parent: [], value: { path: String(f.get("path") ?? "").trim(), title: String(f.get("title") ?? ""), description: String(f.get("description") ?? "") } }); await load(); form.reset(); setMessage("Page added as a draft."); }); };
  return <>
    <div className="cms-title"><div><span className="cms-eyebrow">SEARCH & SHARING</span><h2>Page SEO</h2><p>Set the title and description search engines and link previews show for a page. A page without an entry keeps the title it was built with. {doc.live ? "Site SEO is live on the website." : "To apply these on the website, publish them and switch “Site SEO” live in Website publishing."}</p></div>
      <div className="cms-actions">{can("publish") && <button className="cms-primary" disabled={busy || doc.status === "published"} onClick={() => void run(async () => { const r = await api<{ release?: Release; releaseError?: string }>("collections/site-seo/workflow", "POST", { revision: doc.revision, status: "published" }); await load(); setMessage(releaseNote(r, "SEO entries published.")); })}>Publish SEO entries</button>}</div></div>
    {doc.draft.map((entry, i) => <form className="cms-panel" key={entry.path} onSubmit={(e) => save(i, e)}><h3>{entry.path}</h3>
      <label className="cms-field">Title (aim for under 60 characters; now {entry.title.length})<input name="title" defaultValue={entry.title} maxLength={120} readOnly={!can("edit")} /></label>
      <label className="cms-field">Description (aim for under 160 characters; now {entry.description.length})<textarea name="description" rows={3} defaultValue={entry.description} maxLength={320} readOnly={!can("edit")} /></label>
      {can("edit") && <div className="cms-actions"><button className="cms-primary" disabled={busy}>Save draft</button><button type="button" onClick={() => askAi(`Suggest a better SEO title and description for the page ${entry.path}. Read the related content first.`)}>Ask the assistant</button></div>}</form>)}
    {can("edit") && <form className="cms-panel" onSubmit={add}><h3>Add a page</h3><label className="cms-field">Page address<input name="path" required placeholder="/visit" pattern="/.*" /></label><label className="cms-field">Title<input name="title" maxLength={120} /></label><label className="cms-field">Description<textarea name="description" rows={3} maxLength={320} /></label><button className="cms-primary" disabled={busy}>Add page</button></form>}
  </>;
}

type Translation = { lang: string; value: Json; status: string; updatedAt: string; outdated: boolean };
const languages = [["fr", "French"], ["de", "German"], ["nl", "Dutch"], ["es", "Spanish"], ["sv", "Swedish"], ["it", "Italian"], ["pt", "Portuguese"], ["ar", "Arabic"]] as const;
export function TranslationsBox({ kit, collection, path, label, original, askAi }: { kit: Kit; collection: string; path: (string | number)[]; label: string; original: Json; askAi: (prompt: string) => void }) {
  const { api, run, can, busy, setMessage } = kit;
  const [list, setList] = useState<Translation[]>([]), [lang, setLang] = useState("fr"), [text, setText] = useState("");
  const key = JSON.stringify(path);
  const load = async () => { const r = await api<{ translations: Translation[] }>(`translations?collection=${collection}&path=${encodeURIComponent(key)}`); setList(r.translations); return r.translations; };
  const fill = (all: Translation[], code: string) => setText(JSON.stringify(all.find((t) => t.lang === code)?.value ?? original, null, 2));
  useEffect(() => { void run(async () => fill(await load(), lang)); }, [collection, key]);
  const current = list.find((t) => t.lang === lang);
  const save = (status: string) => run(async () => { let value: Json; try { value = JSON.parse(text) as Json; } catch { throw new Error("Correct the translation JSON before saving."); } await api("translations", "PUT", { collection, path, lang, value, status }); await load(); setMessage(status === "approved" ? "Translation approved and stored." : "Translation draft stored."); });
  return <details className="cms-nested"><summary><Languages size={16} /> Translations <span>{list.length} stored</span></summary>
    <p className="cms-note">Stored translations are kept with the entry and can be exported. They are not yet shown on the public website, which still translates in the visitor’s browser.</p>
    <label className="cms-field">Language<select value={lang} onChange={(e) => { setLang(e.target.value); fill(list, e.target.value); }}>{languages.map(([code, name]) => <option key={code} value={code}>{name}{list.some((t) => t.lang === code) ? " ✓" : ""}</option>)}</select></label>
    <p>{current ? `${current.status}${current.outdated ? " · the original changed since this translation — review it" : ""}` : "No stored translation yet; the box starts from the original."}</p>
    <label className="cms-field">Translated entry (same fields; translate the text only)<textarea className="cms-code" rows={12} value={text} onChange={(e) => setText(e.target.value)} readOnly={!can("edit")} /></label>
    {can("edit") && <div className="cms-actions"><button disabled={busy} onClick={() => void save("draft")}>Save translation draft</button><button className="cms-primary" disabled={busy} onClick={() => void save("approved")}>Approve translation</button><button type="button" onClick={() => askAi(`Translate the entry “${label}” (collection ${collection}, path ${key}) into ${languages.find(([code]) => code === lang)?.[1] ?? lang} (${lang}).`)}>Ask the assistant to translate</button></div>}
  </details>;
}

type MediaItem = { id: string; source_url: string; original_name: string; local_name: string | null; credit: string; public: boolean };
export function MediaPicker({ kit }: { kit: Kit }) {
  const { api, run, can, busy, setMessage } = kit;
  const [q, setQ] = useState(""), [items, setItems] = useState<MediaItem[]>([]);
  const find = () => run(async () => setItems((await api<{ media: MediaItem[] }>("media?page=1&q=" + encodeURIComponent(q))).media.slice(0, 12)));
  const address = (m: MediaItem) => m.source_url.startsWith("/api/cms/") ? (m.public && m.local_name ? `/api/public/media/${m.id}${m.local_name.match(/\.[A-Za-z0-9]+$/)?.[0]?.toLowerCase() ?? ""}` : "") : m.source_url;
  const copy = (value: string) => run(async () => { await navigator.clipboard.writeText(value); setMessage("Image address copied. Paste it into the photo field of this entry, and keep its credit."); });
  return <details className="cms-nested"><summary>Use an image from the media library</summary>
    <div className="cms-actions"><label className="cms-field">Search by file name or credit<input value={q} onChange={(e) => setQ(e.target.value)} /></label><button type="button" disabled={busy} onClick={() => void find()}>Find images</button></div>
    {items.map((m) => { const url = address(m); return <div className="cms-version" key={m.id}><div><strong>{m.original_name}</strong><p className="cms-break">{m.credit || "No credit recorded"}</p></div>
      {url ? <button type="button" onClick={() => void copy(url)}>Copy address</button> : can("media") ? <button type="button" disabled={busy} onClick={() => void run(async () => { await api(`media/${m.id}/public`, "PUT", { public: true }); await find(); setMessage("This upload can now be shown on the website. Copy its address."); })}>Allow on website</button> : <span>Private upload</span>}</div>; })}
  </details>;
}
