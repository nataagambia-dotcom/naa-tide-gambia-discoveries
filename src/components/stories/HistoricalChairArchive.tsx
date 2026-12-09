import { useMemo, useState } from "react";
import { Languages, Mic, PlayCircle, Search, Sparkles } from "lucide-react";
import data from "@/data/historical-chair.json";

type Chapter = { t: number; label: string };
type Recording = { id: string; url?: string; title: string; channel: string; published: string; summary: string; topics: string[]; chapters: Chapter[]; language: string; added: string; speaker?: string; recorded?: string; subtitles?: string; duration?: string };

const recordings = data.recordings as Recording[];
const topics = data.topics;
const LANGS = ["English", "Mandinka", "Wolof", "Fula (Pulaar)", "Jola", "Serahule (Soninke)", "Serer", "Manjago", "Aku (Krio)", "Bambara", "French", "Arabic"];
const isYt = (r: Recording) => !r.url && /^[\w-]{11}$/.test(r.id);
const href = (r: Recording, t = 0) => r.url ?? `https://www.youtube.com/watch?v=${r.id}${t ? `&t=${t}s` : ""}`;
const fmt = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : d;
const counts = new Map(topics.map(t => [t, recordings.filter(r => r.topics.includes(t)).length]));

export function HistoricalChairArchive() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");
  const [lang, setLang] = useState("");
  const [mode, setMode] = useState<"all" | "recent">("all");
  const [topicQ, setTopicQ] = useState("");
  const [proposal, setProposal] = useState(false);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const l = recordings.filter(r => (!topic || r.topics.includes(topic)) && (!lang || r.language === lang)
      && (!s || [r.title, r.channel, r.speaker ?? "", r.summary, ...r.topics].join(" ").toLowerCase().includes(s)));
    return mode === "recent" ? [...l].sort((a, b) => b.added.localeCompare(a.added)) : l;
  }, [q, topic, lang, mode]);
  const shownTopics = topics.filter(t => t.toLowerCase().includes(topicQ.toLowerCase()));
  const recent = [...recordings].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4);

  return <section className="hc" aria-labelledby="hc-title">
    <div className="hc-top">
      <p className="hc-eyebrow">The living memory of a nation</p>
      <h2 id="hc-title">Explore the archive</h2>
      <div className="hc-stats"><span><strong>{recordings.length}</strong> recordings</span><span><strong>{topics.length}</strong> subjects</span><span><strong>500–5,000</strong> recording target</span></div>
    </div>

    <div className="hc-search"><Search aria-hidden="true" /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search a speaker, place, topic or recording…" aria-label="Search the archive" />
      </div>
    <div className="hc-langbar" role="group" aria-label="Spoken language"><span className="hc-langbar-label"><Languages aria-hidden="true" /> Language</span>
      {["", "English", "French"].map(l => <button key={l || "all"} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l || "All"}{l === "French" ? " · Français" : ""}</button>)}
      <select value={["", "English", "French"].includes(lang) ? "" : lang} onChange={e => setLang(e.target.value)} aria-label="More languages"><option value="">More languages…</option>{LANGS.filter(l => l !== "English" && l !== "French").map(l => <option key={l}>{l}</option>)}</select></div>
    <div className="hc-modes" role="group" aria-label="Archive view">
      <button type="button" aria-pressed={mode === "all"} onClick={() => setMode("all")}>All recordings</button>
      <button type="button" aria-pressed={mode === "recent"} onClick={() => setMode("recent")}>Recently added</button>
      <button type="button" onClick={() => setProposal(true)}><Mic aria-hidden="true" />Propose an interview</button>
    </div>

    <div className="hc-work">
      <aside aria-label="Historical topics">
        <p className="hc-side-head">Browse historical topics</p>
        <input type="search" value={topicQ} onChange={e => setTopicQ(e.target.value)} placeholder="Filter topics…" aria-label="Filter topics" />
        <div className="hc-topics">
          <button type="button" aria-pressed={!topic} onClick={() => setTopic("")}><span>All topics</span><b>{recordings.length}</b></button>
          {shownTopics.map(t => <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}><span>{t}</span><b>{counts.get(t) ?? 0}</b></button>)}
        </div>
      </aside>
      <div className="hc-results">
        <h3>{topic || "All recordings"} <small>{list.length} recordings</small></h3>
        {list.length === 0 ? <div className="hc-empty"><p>No catalogued recording matches this selection yet.</p><button type="button" onClick={() => setProposal(true)}>Propose an interview on this subject</button></div>
        : <div className="hc-cards">{list.map(r => <article key={r.id}>
          <a className="hc-cover" href={href(r)} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${r.title}`}>
            {isYt(r) ? <><img src={`https://i.ytimg.com/vi/${r.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} referrerPolicy="no-referrer" /><PlayCircle aria-hidden="true" /></> : <span>View original archive recording</span>}
          </a>
          <p className="hc-credit">Image: {r.channel}{isYt(r) ? " / YouTube" : ""}</p>
          <div className="hc-body">
            <p className="hc-tags">{r.topics.slice(0, 3).join(" · ")}</p>
            <h4>{r.title}</h4>
            <p>{r.summary}</p>
            <dl>
              {r.speaker && <><dt>Speaker</dt><dd>{r.speaker}</dd></>}
              <dt>Publisher</dt><dd>{r.channel}</dd>
              {r.recorded && <><dt>Original recording</dt><dd>{r.recorded}</dd></>}
              <dt>Original publication</dt><dd>{fmt(r.published)}</dd>
              <dt>Added to The Historical Chair</dt><dd>{fmt(r.added)}</dd>
              <dt>Spoken language</dt><dd>{r.language}</dd>
              {r.subtitles && <><dt>Translations & subtitles</dt><dd>{r.subtitles}</dd></>}
            </dl>
            <a className="hc-watch" href={href(r)} target="_blank" rel="noopener noreferrer">Watch original recording ↗</a>
            {r.chapters.length > 0 && <details><summary>Discussion chapters</summary>{r.chapters.map(c => <p key={c.t}><a href={href(r, c.t)} target="_blank" rel="noopener noreferrer">{Math.floor(c.t / 60)}:{String(c.t % 60).padStart(2, "0")} — {c.label}</a></p>)}</details>}
          </div>
        </article>)}</div>}
      </div>
    </div>

    <div className="hc-recent">
      <div className="hc-recent-head"><Sparkles aria-hidden="true" /><div><p className="hc-eyebrow">Recently added to the archive</p><p>When NaTAA added a recording — even if the original interview was conducted decades ago.</p></div></div>
      <ol>{recent.map(r => <li key={r.id}><a href={href(r)} target="_blank" rel="noopener noreferrer">{r.title}</a>
        <span>{r.recorded ? `Recorded: ${r.recorded} · ` : ""}Published: {fmt(r.published)} · Added: {fmt(r.added)} · {r.language}</span></li>)}</ol>
    </div>

    <div className="hc-lang">
      <Languages aria-hidden="true" />
      <div>
        <p className="hc-eyebrow">Listen in your language</p>
        <div className="hc-lang-copy">
          <p className="hc-lang-lead">The history of The Gambia lives not only in written records but also in the languages, memories and voices of its people. The Historical Chair embraces this linguistic richness, providing a space for historical knowledge to be shared in the languages in which it has been carried across generations.</p>
          <div className="hc-lang-two">
            <p>Through original conversations, oral testimonies, translations and transcripts, we seek to make this knowledge accessible while preserving the authenticity of the voices that tell our story.</p>
            <p>For the long-term archive, recordings will support multiple spoken languages, searchable transcripts, English translations and subtitles wherever available.</p>
          </div>
        </div>
        <h3>Our History. Our Voices. Our Languages.</h3>
      </div>
    </div>

    <div className="hc-contribute">
      <p className="hc-eyebrow">Every voice matters</p>
      <h3>Help us preserve it for future generations</h3>
      <p>Are you a historian, elder, researcher or someone with a story to tell? Propose a conversation, nominate someone whose knowledge deserves to be preserved, or suggest a new subject.</p>
      <button type="button" onClick={() => setProposal(true)}>Propose an interview</button>
      {proposal && <p className="hc-note" role="status">Interview proposals open once NaTAA connects its archive inbox. Until then, please reach us through the WhatsApp assistant.</p>}
    </div>

    <details className="hc-sources"><summary>Sources ({recordings.length})</summary>
      <ol>{recordings.map(r => <li key={r.id}>{r.channel}. <cite>{r.title}</cite>. {fmt(r.published)}. {isYt(r) ? "YouTube. " : ""}<a href={href(r)} target="_blank" rel="noopener noreferrer">{href(r)}</a></li>)}</ol>
    </details>
  </section>;
}
