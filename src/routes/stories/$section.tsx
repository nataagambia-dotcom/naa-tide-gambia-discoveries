import historianChair from "@/assets/historian_chair.jpg.asset.json";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HistoricalChairArchive } from "@/components/stories/HistoricalChairArchive";
import { findStorySection, storyAnchor, storySections, storyTopicCollections, type StorySub, type TabGroup } from "@/lib/stories";

export const Route = createFileRoute("/stories/$section")({
  validateSearch: (raw: Record<string, unknown>): { tab?: string } => typeof raw["tab"] === "string" && raw["tab"] ? { tab: raw["tab"] } : {},
  loader: ({ params }) => { const s = findStorySection(params.section); if (!s) throw notFound(); return s; },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Stories of The Gambia | NaTAA Gambia" }, { name: "robots", content: "noindex" }] };
    const d = loaderData.paras[0] ?? "Stories of The Gambia";
    return { meta: [
      { title: `${loaderData.title} — Stories of The Gambia | NaTAA Gambia` }, { name: "description", content: d },
      { property: "og:title", content: `${loaderData.title} — NaTAA Gambia` }, { property: "og:description", content: d },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: loaderData.photo.url }, { name: "twitter:image", content: loaderData.photo.url },
    ] };
  },
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Story collection not found</h1><Link to="/stories">All Stories of The Gambia</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/stories">All Stories of The Gambia</Link></main></div>,
  component: StorySectionPage,
});

function Chips({ group, active, onPick }: { group: TabGroup; active: string; onPick: (t: string) => void }) {
  return <div className="st-chips" role="group" aria-label={group.label}>{group.tabs.map((t, i) => <button key={t} type="button" aria-pressed={active ? active === t : i === 0} onClick={() => onPick(t)}>{t}</button>)}</div>;
}

function SubCollection({ sub, n }: { sub: StorySub; n: number }) {
  const [active, setActive] = useState<Record<string, string>>({});
  return <section id={storyAnchor(sub.title)} className={`st-sub st-sub-${n % 4}`}>
    <header><span>{String(n + 1).padStart(2, "0")}</span><h2>{sub.title}</h2></header>
    {sub.paras[0] && <p className="st-sub-lead">{sub.paras[0]}</p>}
    {sub.paras.slice(1).map(p => <p key={p}>{p}</p>)}
    {sub.tabGroups.map(g => <Chips key={g.label} group={g} active={active[g.label] ?? ""} onPick={t => setActive({ ...active, [g.label]: t })} />)}
    <p className="st-coming"><BookOpen aria-hidden="true" />Stories for {Object.values(active).find(v => !v.startsWith("All")) ?? "this collection"} are being added by NaTAA Gambia.</p>
  </section>;
}

function StorySectionPage() {
  const s = Route.useLoaderData();
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const idx = storySections.findIndex(o => o.slug === s.slug);
  const [extra, setExtra] = useState<Record<string, string>>({});
  const main = s.tabGroups[0];
  const tabIndex = main && tab ? main.tabs.indexOf(tab) : -1;
  const subs = storyTopicCollections(s, tab);
  const [lead, ...rest] = s.paras;
  return <div className={`min-h-screen bg-background st-tone-${idx}`}><SiteHeader />
    <header className={s.slug === "historians-chair" ? "by-hero hc-hero" : "by-hero"}>{s.slug === "historians-chair" ? <><img src={historianChair.url} alt="A Gambian historian seated on a carved chair in a library of books and maps, telling history" width={1792} height={784} /><span className="hc-chair-label">Historic Chair</span></> : <img src={s.photo.url} alt={s.photo.alt} width={1600} height={700} />}
      <div className="by-hero-text"><p>Stories of The Gambia · {String(idx + 1).padStart(2, "0")}</p>{s.slug === "historians-chair" ? <><h1>{s.title}</h1><strong className="hc-hero-sub">Listen to Our History Explained</strong><span>Preserving the voices of the past. Connecting the generations of tomorrow.</span><p className="hc-hero-ask">Who were the people who built the ancient stone circles? What kingdoms once flourished along the River Gambia? How did centuries of trade, migration, resistance and cultural exchange shape the nation we know today?</p><p className="hc-hero-lead">The Historian’s Chair brings together historians, archaeologists, researchers, scholars and custodians of historical knowledge to explore The Gambia’s past, uncover lesser-known histories and offer deeper insights into our shared heritage.</p><a className="hc-jump" href="#hc-title">Start listening ↓</a></> : <><h1>{s.title}</h1><span>{lead}</span></>}</div></header>
    {s.slug === "historians-chair" ? <p className="ttd-hero-credit by-hero-credit">Illustration: AI-generated for NaTAA</p> : <p className="ttd-hero-credit by-hero-credit"><a href={s.photo.source} target="_blank" rel="noopener noreferrer">{s.photo.credit}</a></p>}
    <main className="tourism-main by-main">
      <Link to="/stories" className="editorial-back"><ArrowLeft />All Stories of The Gambia</Link>
      {rest.length > 0 && s.slug !== "historians-chair" && <section className="st-intro">{rest.map(p => <p key={p}>{p}</p>)}</section>}
      {s.slug === "historians-chair" && <HistoricalChairArchive />}
      {main && <div className="st-filter"><h2 className="by-h2">Explore {s.title}</h2><div className="st-chips st-chips-main" role="group" aria-label="Filter Tabs">{main.tabs.map((t, i) => <button key={t} type="button" aria-pressed={tab ? tab === t : i === 0} onClick={() => void navigate({ search: i === 0 ? {} : { tab: t }, resetScroll: false })}>{t}</button>)}</div>
        {s.tabGroups.slice(1).map(g => <div key={g.label}><h3 className="st-group-label">{g.label}</h3><Chips group={g} active={extra[g.label] ?? ""} onPick={t => setExtra({ ...extra, [g.label]: t })} /></div>)}</div>}
      {subs.length > 0 ? <div className="st-subs">{subs.map(sub => <SubCollection key={sub.title} sub={sub} n={s.subs.indexOf(sub)} />)}</div>
        : <p className="st-coming"><BookOpen aria-hidden="true" />{tab && tabIndex > 0 ? tab : "This collection"} is being added by NaTAA Gambia.</p>}
      {s.closing.map(c => <p key={c} className="st-closing">{c}</p>)}
      <p className="st-sign">NaTAA Gambia — The Home of The Gambia’s Stories.<strong>Come. Experience. Belong.</strong></p>
    </main></div>;
}
