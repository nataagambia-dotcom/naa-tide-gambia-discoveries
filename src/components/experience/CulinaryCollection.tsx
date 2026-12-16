import type { CSSProperties } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ImmersiveShell, PhotoCredit } from "@/components/experience/immersive";
import { culinaryExperiences, culinaryGroups, shownCulinaryGroups, type CulinaryGroup, type CulinarySearch } from "@/lib/culinary";
import { collectionCover, expSlug, type TraditionalExp } from "@/lib/experience";

const tone = (value: string) => ({ "--tone": value }) as CSSProperties;
const to = "/experience/traditional/$collection" as const, params = { collection: "b" };

function Mosaic({ groups, q }: { groups: CulinaryGroup[]; q: string }) {
  return <div className="cul-mosaic">{groups.map(g => <figure key={g.code} className="cul-tile" style={tone(g.tone)}>
    <Link to={to} params={params} search={{ section: g.code.toLowerCase(), ...(q ? { q } : {}) }} hash="culinary-list" resetScroll={false} aria-label={`${g.code} · ${g.name}`}>
      {g.cover && <img src={g.cover.url} alt="" width={400} height={300} loading="lazy" decoding="async" />}
      <span className="cul-tile-caption"><strong>{g.short}</strong><small>Explore collection <ArrowRight aria-hidden="true" /></small></span>
    </Link>
    <figcaption><PhotoCredit photo={g.cover} /></figcaption>
  </figure>)}</div>;
}

export function CulinaryCard({ exp, group }: { exp: TraditionalExp; group: CulinaryGroup }) {
  return <figure className="cul-card" style={tone(group.tone)}>
    <Link to="/experience/$id" params={{ id: expSlug(exp.id) }} aria-label={`Explore ${exp.title}`}>
      <span className="cul-card-photo">{exp.photo && <img src={exp.photo.url} alt="" width={480} height={360} loading="lazy" decoding="async" />}<span className="cul-label">{group.short}</span></span>
      <span className="cul-card-body"><small>{group.name}</small><span className="cul-id">ID: {exp.id}</span><strong>{exp.title}</strong><em>{exp.subtitle}</em>
        <span className="cul-open">Explore this experience <ArrowRight aria-hidden="true" /></span></span>
    </Link>
    <figcaption><PhotoCredit photo={exp.photo} /></figcaption>
  </figure>;
}

/** Collection B in the culinary design: five colour-coded collections, shareable collection filter and search. */
export function CulinaryCollection({ search }: { search: CulinarySearch }) {
  const navigate = useNavigate();
  const q = search.q ?? "", section = search.section;
  const all = culinaryGroups(), shown = shownCulinaryGroups(search);
  const total = culinaryExperiences().length, count = shown.reduce((sum, g) => sum + g.items.length, 0);
  const cover = collectionCover("B");
  const keep = q ? { q } : {};
  return <ImmersiveShell className="cul-main">
    <Link to="/experience/cultural-immersive" search={{}} className="cul-back"><ArrowLeft aria-hidden="true" />All immersive collections</Link>
    <section className="cul-hero">
      <div><span className="cul-tag">COLLECTION B</span><p className="cul-eyebrow">Traditional Food &amp; Culinary Experiences</p>
        <h1>Taste a Culture. Discover a Way of Life.</h1>
        <p>Taste The Gambia — authentic flavours, local ingredients and culinary traditions that bring our culture to life.</p></div>
      <div className="cul-hero-photo">{cover && <img src={cover.url} alt="" width={900} height={420} fetchPriority="high" decoding="async" />}
        <div className="cul-orb"><b>{total}</b><span>Experiences</span></div></div>
    </section>
    <p className="cul-credit"><PhotoCredit photo={cover} /></p>
    <section className="cul-browse"><p className="cul-eyebrow">FIVE CULINARY COLLECTIONS</p><h2>Find your next flavour</h2><p>Explore the tastes, people and traditions behind Gambian food.</p>
      <Mosaic groups={all} q={q} />
    </section>
    <nav className="cul-filters" id="culinary-list" aria-label="Culinary collections">
      <Link to={to} params={params} search={keep} resetScroll={false} aria-current={section ? undefined : "true"}>All Experiences ({total})</Link>
      {all.map(g => <Link key={g.code} to={to} params={params} search={{ section: g.code.toLowerCase(), ...keep }} resetScroll={false} style={tone(g.tone)} aria-current={section === g.code.toLowerCase() ? "true" : undefined}>{g.code} · {g.tab} ({g.items.length})</Link>)}
    </nav>
    <div className="cul-search">
      <input type="search" value={q} placeholder="Search food experiences by name or NaTAA ID…" aria-label="Search food experiences"
        onChange={event => void navigate({ to, params, search: { ...(section ? { section } : {}), ...(event.target.value ? { q: event.target.value } : {}) }, replace: true, resetScroll: false })} />
      <span role="status">{count} {count === 1 ? "experience" : "experiences"} shown</span>
    </div>
    {shown.map(g => <section key={g.code} id={g.code} className="cul-section" style={tone(g.tone)}>
      <header><div><p>Collection {g.code}</p><h2>{g.name}</h2></div><span>{g.items.length} {g.items.length === 1 ? "experience" : "experiences"}</span></header>
      {g.items.length ? <div className="cul-cards">{g.items.map(e => <CulinaryCard key={e.id} exp={e} group={g} />)}</div> : <p className="cul-empty">No matching experiences in this collection.</p>}
    </section>)}
    <section className="cul-browse cul-bottom"><p className="cul-eyebrow">FIVE CULINARY COLLECTIONS</p><h2>Continue your culinary journey</h2><p>Choose another collection and discover more flavours of The Gambia.</p>
      <Mosaic groups={all} q="" />
    </section>
  </ImmersiveShell>;
}
