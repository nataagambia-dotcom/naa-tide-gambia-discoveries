import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BookOpen, ChevronRight, CookingPot, Home, LayoutList, Music, PartyPopper, Scissors, Trophy, Utensils, type LucideIcon } from "lucide-react";
import { BookingRequest } from "@/components/experience/BookingRequest";
import { accent, collectionIcons, ExperienceTile, ImmersiveShell, PhotoCredit } from "@/components/experience/immersive";
import { findExperiences, findInterest, immersiveTotals, interests, modes, validateImmersiveSearch } from "@/lib/cultural-immersive";
import { collectionCover, expCollections } from "@/lib/experience";

const heroPhoto = collectionCover("A");
const description = "Learn, create, cook, dance, craft and share in the living traditions of The Gambia.";
const interestIcons: Record<string, LucideIcon> = { "taste-food": Utensils, "learn-to-cook": CookingPot, "dance-music": Music, "crafts-clothing": Scissors, celebrations: PartyPopper, "community-life": Home, "skills-traditions": BookOpen, "games-sports": Trophy };
const pageSize = 12;
const path = "/experience/cultural-immersive";

export const Route = createFileRoute("/experience/cultural-immersive")({ staticData: { sitemap: true },
  validateSearch: validateImmersiveSearch,
  head: () => ({ meta: [
    { title: "Cultural Immersive Experiences | NaTAA Gambia" }, { name: "description", content: description },
    { property: "og:title", content: "Cultural Immersive Experiences — NaTAA Gambia" }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ...(heroPhoto?.url.startsWith("https://") ? [{ property: "og:image", content: heroPhoto.url }, { name: "twitter:image", content: heroPhoto.url }] : []),
  ] }),
  component: ImmersiveOverview,
});

function ImmersiveOverview() {
  const { q = "", interest, mode, page = 1 } = Route.useSearch();
  const navigate = useNavigate();
  const active = findInterest(interest);
  const chosenMode = active ? modes.find(item => item.id === mode) : undefined;
  const term = q.trim();
  const direct = Boolean(active || term);
  const matches = direct ? findExperiences({ q: term, interest: active?.slug, mode: chosenMode?.id }) : [];
  const visible = matches.slice(0, Math.max(1, page) * pageSize);
  const [booking, setBooking] = useState(false);
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const slides = Math.ceil(expCollections.length / 3);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setSlide(current => (current + 1) % slides), 6000);
    return () => clearInterval(id);
  }, [playing, slides]);
  useEffect(() => { setBooking(false); }, [interest, mode]);
  const keep = { ...(active ? { interest: active.slug } : {}), ...(chosenMode ? { mode: chosenMode.id } : {}), ...(term ? { q } : {}) };

  return <ImmersiveShell {...(playing ? {} : { className: "cie-paused" })}>
    <section className="cie-hero">
      {heroPhoto && <img src={heroPhoto.url} alt="" width={1500} height={480} fetchPriority="high" decoding="async" />}
      <div className="cie-copy"><span className="cie-tag">Cultural Immersive Experiences</span>
        <h1>Don’t just discover our culture. <em>Live it.</em></h1>
        <p>{description} Discover at your own pace, or get hands-on alongside local communities.</p>
        <div className="cie-values"><span>✦ Meet the People</span><span>✦ Learn & Participate</span><span>✦ Create Lasting Connections</span></div>
      </div>
      <div className="cie-stats"><div className="cie-orb"><b>{immersiveTotals.experiences}+</b><span>Immersive Experiences</span></div><div className="cie-orb"><b>{immersiveTotals.collections}</b><span>Collections</span></div></div>
    </section>
    <p className="cie-credit"><PhotoCredit photo={heroPhoto} /></p>

    <section className="cie-showcase" aria-label="Cultural collections">
      <h2>Discover our nine cultural collections</h2>
      <p>{immersiveTotals.experiences}+ experiences across nine collections · Discover more as the collections rotate</p>
      <div className="cie-cycle" key={slide}>{expCollections.slice(slide * 3, slide * 3 + 3).map(item => <Link key={item.code} to="/experience/traditional/$collection" params={{ collection: item.code.toLowerCase() }} className="cie-mini" style={accent(item.code)}>
        <span className="cie-orb"><b>{item.count}</b></span><strong>{item.name}<small>{item.count === 1 ? "Experience" : "Experiences"}</small></strong>
      </Link>)}</div>
      <div className="cie-cycle-nav">
        {Array.from({ length: slides }, (_, index) => <button key={index} type="button" aria-pressed={index === slide} onClick={() => { setSlide(index); setPlaying(false); }}>{index + 1} / {slides}</button>)}
        <button type="button" onClick={() => setPlaying(value => !value)}>{playing ? "Pause animation" : "Resume animation"}</button>
      </div>
    </section>

    <div className="cie-discovery">
      <Link to="/experience/directory" className="cie-directory-entry"><LayoutList aria-hidden="true" />Explore All {immersiveTotals.experiences}+ Experiences <ArrowRight aria-hidden="true" /></Link>
      <form className="cie-search" role="search" onSubmit={event => event.preventDefault()}>
        <input type="search" value={q} placeholder="Find an experience (cooking, music, wedding, craft…)" aria-label="Find an experience"
          onChange={event => void navigate({ to: path, search: { ...(active ? { interest: active.slug } : {}), ...(chosenMode ? { mode: chosenMode.id } : {}), ...(event.target.value ? { q: event.target.value } : {}) }, replace: true, resetScroll: false })} />
        <button type="submit" className="cie-gold">Search</button>
      </form>
    </div>

    <div className="cie-layout">
      <div>
        <h2 className="cie-result-title">{active ? active.label : term ? "Search results" : "Explore the collections"}</h2>
        {active && <div className="cie-refine"><strong>I want to…</strong><p>Choose how you would like to participate.</p>
          <div className="cie-modes">{modes.map(item => <Link key={item.id} to={path} search={{ interest: active.slug, mode: item.id, ...(term ? { q } : {}) }} resetScroll={false} data-mode={item.id} className="cie-mode" aria-current={chosenMode?.id === item.id ? "true" : undefined}><b>{item.label}</b><small>{item.meaning}</small></Link>)}</div>
        </div>}
        {active && chosenMode && <div className="cie-choice-result" aria-live="polite">
          <strong>✓ {chosenMode.label} · {active.label}</strong>
          <p>{active.examples[modes.indexOf(chosenMode)]}</p>
          <small>Matching experiences are shown below. Participation is confirmed with each host.</small>
          {booking ? <BookingRequest key={`${active.slug}-${chosenMode.id}`} initialMode={chosenMode.id} interest={active.label} />
            : <div><button type="button" className="cie-gold" onClick={() => setBooking(true)}>Booking Now <ArrowRight aria-hidden="true" /></button></div>}
        </div>}
        {direct
          ? visible.length ? <div className="cie-tiles">{visible.map(exp => <ExperienceTile key={exp.id} exp={exp} />)}</div> : <p className="cie-empty">No matching experiences. Try another word or participation preference.</p>
          : <div className="cie-grid">{expCollections.map((item, index) => { const cover = collectionCover(item.code); const Icon = collectionIcons[item.code] ?? BookOpen; return <figure key={item.code} className="cie-card" style={accent(item.code)}>
            <Link to="/experience/traditional/$collection" params={{ collection: item.code.toLowerCase() }} aria-label={`Open ${item.name}`}>
              {cover && <img src={cover.url} alt="" width={480} height={300} loading={index < 3 ? "eager" : "lazy"} decoding="async" />}
              <span className="cie-label"><span className="cie-symbol"><Icon aria-hidden="true" /></span><strong>{item.name}<small>{item.count} {item.count === 1 ? "experience" : "experiences"}</small></strong><span className="cie-symbol cie-arrow"><ArrowRight aria-hidden="true" /></span></span>
            </Link>
            <figcaption><PhotoCredit photo={cover} /></figcaption>
          </figure>; })}</div>}
        {visible.length < matches.length && <div className="cie-more">
          <Link to={path} search={{ ...keep, page: page + 1 }} resetScroll={false}>See more options <ArrowDown aria-hidden="true" /></Link>
          <Link to={path} search={{ ...keep, page: Math.ceil(matches.length / pageSize) }} resetScroll={false}>See all {matches.length}</Link>
        </div>}
        <p className="cie-status" role="status">{direct ? `${matches.length} matching ${matches.length === 1 ? "experience" : "experiences"}` : `${expCollections.length} of ${expCollections.length} collections`}{direct && <> · <Link to={path} search={{}} resetScroll={false}>Show all collections</Link></>}</p>
      </div>
      <aside className="cie-side" aria-label="Experience by interest"><h2>✦ Experience by Interest</h2>
        {interests.map(item => { const Icon = interestIcons[item.slug] ?? BookOpen; const on = active?.slug === item.slug; return <Link key={item.slug} to={path} search={on ? {} : { interest: item.slug }} resetScroll={false} className="cie-interest" aria-current={on ? "true" : undefined}>
          <span className="cie-interest-icon"><Icon aria-hidden="true" /></span><span className="cie-interest-text"><b>{item.label}</b><small>{item.hint}</small></span><ChevronRight aria-hidden="true" />
        </Link>; })}
      </aside>
    </div>
  </ImmersiveShell>;
}