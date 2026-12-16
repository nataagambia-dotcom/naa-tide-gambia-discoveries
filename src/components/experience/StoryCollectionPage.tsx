import type { CSSProperties } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ImmersiveShell, PhotoCredit } from "@/components/experience/immersive";
import { modes } from "@/lib/cultural-immersive";
import { storyModeColours } from "@/lib/culinary";
import { collectionCover, expSlug, type TraditionalExp } from "@/lib/experience";
import { shownStoryGroups, storyExperiences, storyGroups, storyThemeVars, type StoryCollection, type StoryGroup, type StoryHeading, type StorySearch } from "@/lib/story-collections";

const tone = (value: string) => ({ "--tone": value }) as CSSProperties;
const to = "/experience/traditional/$collection" as const;

function Mosaic({ groups, q, collection }: { groups: StoryGroup[]; q: string; collection: string }) {
  return <div className="cul-mosaic">{groups.map(g => <figure key={g.code} className="cul-tile" style={tone(g.tone)}>
    <Link to={to} params={{ collection }} search={{ section: g.code.toLowerCase(), ...(q ? { q } : {}) }} hash="story-list" resetScroll={false} aria-label={g.name === g.short ? g.name : `${g.code} · ${g.name}`}>
      {g.cover && <img src={g.cover.url} alt="" width={400} height={300} loading="lazy" decoding="async" />}
      <span className="cul-tile-caption"><strong>{g.short}</strong><small>Explore collection <ArrowRight aria-hidden="true" /></small></span>
    </Link>
    <figcaption><PhotoCredit photo={g.cover} /></figcaption>
  </figure>)}</div>;
}
const Heading = ({ heading }: { heading: StoryHeading }) => <><p className="cul-eyebrow">{heading.eyebrow}</p><h2>{heading.title}</h2><p>{heading.text}</p></>;

function StoryCard({ exp, group }: { exp: TraditionalExp; group: StoryGroup }) {
  return <figure className="cul-card" style={tone(group.tone)}>
    <Link to="/experience/$id" params={{ id: expSlug(exp.id) }} aria-label={`Explore ${exp.title}`}>
      <span className="cul-card-photo">{exp.photo && <img src={exp.photo.url} alt="" width={480} height={360} loading="lazy" decoding="async" />}<span className="cul-label">{group.short}</span></span>
      <span className="cul-card-body"><small>{group.name}</small><span className="cul-id">ID: {exp.id}</span><strong>{exp.title}</strong><em>{exp.subtitle}</em>
        <span className="cul-open">Explore this experience <ArrowRight aria-hidden="true" /></span></span>
    </Link>
    <figcaption><PhotoCredit photo={exp.photo} /></figcaption>
  </figure>;
}

/** A collection in the story-first design: colour-coded groups, shareable group filter and search. */
export function StoryCollectionPage({ collection, search }: { collection: StoryCollection; search: StorySearch }) {
  const navigate = useNavigate();
  const { copy } = collection, params = { collection: collection.code.toLowerCase() };
  const q = search.q ?? "", all = storyGroups(collection), shown = shownStoryGroups(collection, search);
  const section = shown.length === 1 && all.length > 1 ? shown[0]?.code.toLowerCase() : undefined;
  const total = storyExperiences(collection).length, count = shown.reduce((sum, g) => sum + g.items.length, 0);
  const cover = collectionCover(collection.code);
  const keep = q ? { q } : {};
  const flat = collection.flat ? storyExperiences(collection).flatMap(e => { const g = shown.find(x => x.items.includes(e)); return g ? [{ e, g }] : []; }) : [];
  return <ImmersiveShell className={`cul-main cul-${collection.variant}`} style={storyThemeVars(collection) as CSSProperties}>
    <Link to="/experience/cultural-immersive" search={{}} className="cul-back"><ArrowLeft aria-hidden="true" />All immersive collections</Link>
    <section className="cul-hero">
      <div><span className="cul-tag">{copy.tag}</span>{copy.eyebrow && <p className="cul-eyebrow">{copy.eyebrow}</p>}
        <h1>{copy.title}</h1>{copy.intro && <p>{copy.intro}</p>}{copy.tagline && <p className="cul-tagline">{copy.tagline}</p>}
        {copy.cta && <a href="#story-list" className="cul-cta">{copy.cta} <ArrowRight aria-hidden="true" /></a>}</div>
      <div className="cul-hero-photo">{cover && <img src={cover.url} alt="" width={900} height={420} fetchPriority="high" decoding="async" />}
        <div className="cul-orb"><b>{total}</b><span>{total === 1 ? "Experience" : "Experiences"}</span></div></div>
    </section>
    <p className="cul-credit"><PhotoCredit photo={cover} /></p>
    {copy.story && <section className="cul-ostory"><h2>The Story</h2><p>{copy.story}</p></section>}
    {!collection.noMosaic && <section className="cul-browse">{copy.browse && <Heading heading={copy.browse} />}<Mosaic groups={all} q={q} collection={params.collection} /></section>}
    <nav className="cul-filters" id="story-list" aria-label={copy.navLabel}>
      <Link to={to} params={params} search={keep} resetScroll={false} aria-current={section ? undefined : "true"}>All Experiences ({total})</Link>
      {all.length > 1 && all.map(g => <Link key={g.code} to={to} params={params} search={{ section: g.code.toLowerCase(), ...keep }} resetScroll={false} style={tone(g.tone)} aria-current={section === g.code.toLowerCase() ? "true" : undefined}>{g.icon && <span aria-hidden="true">{g.icon}</span>}{g.tab} ({g.items.length})</Link>)}
    </nav>
    <div className="cul-search">
      <input type="search" value={q} placeholder={copy.searchPlaceholder} aria-label={copy.searchLabel}
        onChange={event => void navigate({ to, params, search: { ...(section ? { section } : {}), ...(event.target.value ? { q: event.target.value } : {}) }, replace: true, resetScroll: false })} />
      <span role="status">{count} {count === 1 ? "experience" : "experiences"} shown</span>
    </div>
    {collection.flat
      ? <section className="cul-section cul-flat">{flat.length ? <div className="cul-cards">{flat.map(({ e, g }) => <StoryCard key={e.id} exp={e} group={g} />)}</div> : <p className="cul-empty">No matching experiences.</p>}</section>
      : shown.map(g => <section key={g.code} id={g.code} className="cul-section" style={tone(g.tone)}>
        <header><div><p>Collection {g.code}</p><h2>{g.name}</h2></div><span>{g.items.length} {g.items.length === 1 ? "experience" : "experiences"}</span></header>
        {g.items.length ? <div className="cul-cards">{g.items.map(e => <StoryCard key={e.id} exp={e} group={g} />)}</div> : <p className="cul-empty">No matching experiences in this collection.</p>}
      </section>)}
    {copy.bottom && <section className="cul-browse cul-bottom"><Heading heading={copy.bottom} /><Mosaic groups={all} q="" collection={params.collection} /></section>}
    {copy.closing && <section className="cul-closing"><div><h2>{copy.closing.title}</h2><p>{copy.closing.text}</p></div>
      <div>{modes.map(item => <a key={item.id} href="#story-list" style={{ background: storyModeColours[item.id] }}>{item.label}</a>)}<a href="#story-list" className="cul-closing-book">{copy.closing.book}</a></div></section>}
  </ImmersiveShell>;
}
