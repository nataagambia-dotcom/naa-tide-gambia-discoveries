import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Award, Compass, MapPinned, Share2, Trophy, Utensils } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ChallengeButton } from "@/components/challenge/ChallengeButton";
import { SeeMore } from "@/components/SeeMore";
import { tourismSites, regions } from "@/lib/tourism";
import { traditional, expCollections, expSlug, photoCredit } from "@/lib/experience";
import { expKey, levelFor, levels, useChallenge } from "@/lib/challenge";
import { challengeProgrammes, challengeSearch } from "@/lib/challenge-programmes";
import { ChallengeProgrammes } from "@/components/challenge/ChallengeProgrammes";

type Tab = "moments" | "sites" | "experiences" | "rewards";
const tabs: { id: Tab; label: string }[] = [
  { id: "moments", label: "I Tried It!" },
  { id: "sites", label: "I've Been Here" },
  { id: "experiences", label: "I Experienced It" },
  { id: "rewards", label: "Rewards" },
];

export const Route = createFileRoute("/challenge")({ staticData: { sitemap: true },
  validateSearch: challengeSearch,
  head: () => ({ meta: [
    { title: "NaTAA Gambia Challenge — Your Explorer Passport | NaTAA Gambia" },
    { name: "description", content: "Explore three NaTAA journeys: your original Explorer Passport, the Global Influencer & Creator Network and the Ambassador Programme." },
    { property: "og:title", content: "NaTAA Gambia Challenge" },
    { property: "og:description", content: "I tried domoda. I visited Kunta Kinteh Island. Collect your Gambian memories." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ChallengePage,
});

/** Signature moments, written in the past tense: visitors record what they did. */
const moments = [
  { id: "NATAA-EXP019", say: "I tried Domoda", note: "Peanut stew" },
  { id: "NATAA-EXP020", say: "I tasted Benachin", note: "One-pot rice" },
  { id: "NATAA-EXP042", say: "I tried Tapalapa", note: "Morning bread" },
  { id: "NATAA-EXP045", say: "I ate fresh Akara", note: "Bean fritters" },
  { id: "NATAA-EXP067", say: "I drank Wonjo", note: "Hibiscus juice" },
  { id: "NATAA-EXP021", say: "I tasted Chicken Yassa", note: "Onion & lemon" },
  { id: "NATAA-EXP022", say: "I tried Superkanja", note: "Okra stew" },
  { id: "NATAA-EXP070", say: "I shared Attaya", note: "Three rounds of tea" },
  { id: "NATAA-EXP017", say: "I wore Gambian attire", note: "Cultural dress" },
  { id: "NATAA-EXP077", say: "I felt the Sabar beat", note: "Wolof drumming" },
  { id: "NATAA-EXP099", say: "I made Batik", note: "Hands-on craft" },
  { id: "NATAA-EXP132", say: "I watched Boreh wrestling", note: "Traditional sport" },
].flatMap(m => { const e = traditional.find(t => t.id === m.id); return e ? [{ ...m, exp: e }] : []; });

function ChallengePage() {
  const { tab = "moments", programme = "passport" } = Route.useSearch();
  const done = useChallenge();
  const doneSet = useMemo(() => new Set(done), [done]);
  const visitedSites = tourismSites.filter(s => doneSet.has(s.key));
  const triedExps = traditional.filter(e => doneSet.has(expKey(e.id)));
  const total = visitedSites.length + triedExps.length;
  const lv = levelFor(total);
  const regionCount = new Set(visitedSites.map(s => s.region)).size;
  const [name, setName] = useState("");
  const [shareMsg, setShareMsg] = useState("");
  const share = async () => {
    const text = `${name || "I"} reached Level ${lv.level} · ${lv.title} on the NaTAA Gambia Challenge: ${visitedSites.length} places visited, ${triedExps.length} experiences tried, ${regionCount} regions. Come. Experience. Belong. 🇬🇲`;
    try { if (navigator.share) await navigator.share({ text, url: location.href }); else { await navigator.clipboard.writeText(text); setShareMsg("Copied — paste it anywhere!"); } } catch { /* cancelled */ }
  };

  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="chl-main">
      <header className="initiative-intro"><p className="initiative-eyebrow">Discover. Document. Share. Inspire.</p><h2>Three ways to connect.<br /><em>One extraordinary Gambia.</em></h2><p>Collect your own memories, bring a creative perspective or discover the voices that champion our nation.</p></header>
      <nav className="initiative-filters" aria-label="NaTAA Challenge programmes">{challengeProgrammes.map((p, i) => <Link key={p.id} to="/challenge" search={{ programme: p.id, ...(tab !== "moments" ? { tab } : {}) }} aria-current={programme === p.id ? "page" : undefined}><span>{String(i + 1).padStart(2, "0")}</span><strong>{p.title}</strong></Link>)}</nav>
      {programme !== "passport" ? <ChallengeProgrammes programme={programme} /> : <>
      <section className="chl-hero">
        <div className="chl-hero-text">
          <p className="chl-kicker">Come. Experience. Belong.</p>
          <h1>NaTAA Gambia <em>Challenge</em></h1>
          <p>Discover more. Taste something new. Collect memories and celebrate your Gambian journey across all {regions.length} regions. Tick what you <strong>did</strong> — every place and every taste earns +10 XP.</p>
          <div className="chl-hero-pills"><span><Compass />{tourismSites.length} sites</span><span><Utensils />{traditional.length} experiences</span><span><MapPinned />{regions.length} regions</span></div>
        </div>
        <aside className="chl-passport" aria-label="Your Explorer Passport">
          <div className="chl-passport-top"><span>Explorer Passport</span><b>LEVEL {lv.level}</b></div>
          <input className="chl-name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" aria-label="Your name" />
          <p className="chl-rank"><Trophy />{lv.title}</p>
          <p className="chl-xp">{lv.xp} XP</p>
          <div className="chl-bar"><i style={{ width: `${lv.next ? Math.min(100, (total / (total + lv.next.needed)) * 100) : 100}%` }} /></div>
          <p className="chl-next">{lv.next ? `${lv.next.needed} more to become ${lv.next.title}` : "Top level reached — legend!"}</p>
          <dl className="chl-counts"><div><dt>Sites</dt><dd>{visitedSites.length}</dd></div><div><dt>Experiences</dt><dd>{triedExps.length}</dd></div><div><dt>Regions</dt><dd>{regionCount}/{regions.length}</dd></div></dl>
          <button type="button" className="chl-share" onClick={() => void share()}><Share2 />Share my rank</button>
          <p role="status" className="chl-note">{shareMsg || "Saved on this device. Sign-in to keep it everywhere is coming soon."}</p>
        </aside>
      </section>

      <nav className="chl-tabs" aria-label="Challenge sections">
        {tabs.map(t => <Link key={t.id} to="/challenge" search={t.id === "moments" ? {} : { tab: t.id }} className={tab === t.id ? "is-active" : ""} aria-current={tab === t.id ? "page" : undefined}>{t.label}</Link>)}
      </nav>

      {tab === "moments" && <section>
        <h2 className="chl-h2">Tap what you've done</h2>
        <p className="chl-sub">Your first taste of The Smiling Coast. Each one you tick goes straight into your passport.</p>
        <div className="chl-moments">{moments.map(m => {
          const on = doneSet.has(expKey(m.id));
          return <article key={m.id} className={`chl-moment ${on ? "is-done" : ""}`}>
            {m.exp.photo && <figure><img src={m.exp.photo.url} alt={m.exp.title} loading="lazy" width={600} height={400} /><figcaption>{photoCredit(m.exp.photo)}</figcaption></figure>}
            {on && <span className="chl-stamp" aria-hidden>+10 XP</span>}
            <div><strong>{m.say}</strong><small>{m.note}</small>
              <ChallengeButton itemKey={expKey(m.id)} kind="experience" compact />
              <Link to="/experience/$id" params={{ id: expSlug(m.id) }} className="chl-more">Read the story</Link></div>
          </article>;
        })}</div>
      </section>}

      {tab === "sites" && <SitesList doneSet={doneSet} />}
      {tab === "experiences" && <ExpList doneSet={doneSet} />}

      {tab === "rewards" && <section>
        <h2 className="chl-h2">Rewards Arena</h2>
        <p className="chl-sub">Unlock a badge at every level of your journey.</p>
        <div className="chl-badges">{levels.slice(1).map((l, i) => {
          const on = total >= l.min;
          return <article key={l.title} className={`chl-badge tone-${i} ${on ? "is-on" : ""}`}>
            <Award /><strong>{l.title}</strong><span>{on ? "Unlocked!" : `${l.min} discoveries`}</span>
          </article>;
        })}
          <article className={`chl-badge tone-4 ${regionCount === regions.length ? "is-on" : ""}`}><MapPinned /><strong>All Regions Explorer</strong><span>{regionCount === regions.length ? "Unlocked!" : `${regionCount} of ${regions.length} regions`}</span></article>
        </div>
      </section>}
      </>}
    </main></div>;
}

function SitesList({ doneSet }: { doneSet: Set<string> }) {
  const [q, setQ] = useState(""); const [region, setRegion] = useState(""); const [shown, setShown] = useState(24);
  const list = tourismSites.filter(s => (!region || s.region === region) && (!q || s.title.toLowerCase().includes(q.toLowerCase())));
  return <section>
    <h2 className="chl-h2">I've Been Here</h2>
    <p className="chl-sub">Tick the places you have visited.</p>
    <div className="chl-filters"><input value={q} onChange={e => { setQ(e.target.value); setShown(24); }} placeholder="Search sites…" aria-label="Search sites" />
      <select value={region} onChange={e => { setRegion(e.target.value); setShown(24); }} aria-label="Filter by region"><option value="">All regions</option>{regions.map(r => <option key={r}>{r}</option>)}</select></div>
    <div className="chl-list">{list.slice(0, shown).map(s => <article key={s.key} className={doneSet.has(s.key) ? "is-done" : ""}>
      {s.photos[0] && <img src={s.photos[0].url} alt={s.photos[0].alt} loading="lazy" width={120} height={120} title={s.photos[0].credit} />}
      <div><Link to="/sites/$siteId" params={{ siteId: s.key }}>{s.title}</Link><small>{s.registryId ?? s.manuscriptId} · {s.region}</small></div>
      <ChallengeButton itemKey={s.key} kind="site" compact />
    </article>)}</div>
    {shown < list.length && <SeeMore onMore={() => setShown(n => n + 24)} onAll={() => setShown(list.length)} shown={shown} total={list.length} />}
    <p className="chl-credit">Photo credits appear on each place's page.</p>
  </section>;
}

function ExpList({ doneSet }: { doneSet: Set<string> }) {
  const [q, setQ] = useState(""); const [col, setCol] = useState(""); const [shown, setShown] = useState(24);
  const list = traditional.filter(e => (!col || e.collection === col) && (!q || e.title.toLowerCase().includes(q.toLowerCase())));
  return <section>
    <h2 className="chl-h2">I Experienced It</h2>
    <p className="chl-sub">Tick the food, music, crafts and traditions you have experienced.</p>
    <div className="chl-filters"><input value={q} onChange={e => { setQ(e.target.value); setShown(24); }} placeholder="Search experiences…" aria-label="Search experiences" />
      <select value={col} onChange={e => { setCol(e.target.value); setShown(24); }} aria-label="Filter by collection"><option value="">All collections</option>{expCollections.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}</select></div>
    <div className="chl-list">{list.slice(0, shown).map(e => <article key={e.id} className={doneSet.has(expKey(e.id)) ? "is-done" : ""}>
      {e.photo && <img src={e.photo.url} alt={e.title} loading="lazy" width={120} height={120} title={photoCredit(e.photo)} />}
      <div><Link to="/experience/$id" params={{ id: expSlug(e.id) }}>{e.title}</Link><small>{e.id}</small></div>
      <ChallengeButton itemKey={expKey(e.id)} kind="experience" compact />
    </article>)}</div>
    {shown < list.length && <SeeMore onMore={() => setShown(n => n + 24)} onAll={() => setShown(list.length)} shown={shown} total={list.length} />}
    <p className="chl-credit">Photo credits appear on each experience page.</p>
  </section>;
}
