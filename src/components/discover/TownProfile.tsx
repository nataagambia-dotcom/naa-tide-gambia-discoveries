import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { CategoryLabel } from "@/components/tourism/CardLabels";
import { SeeMore } from "@/components/SeeMore";
import { townFilters, townItems, type Town } from "@/lib/discover";
import { mapPlaces } from "@/lib/tourism-map";
import { anchorId } from "@/lib/beyond";
import { photoCredit } from "@/lib/experience";
import { townHero, townIntro, type TownHero, type TownIntro } from "@/lib/town-media";

const typeOf = new Map(mapPlaces.map(place => [place.site.key, place.type]));
const BATCH = 8;

type Highlight = { key: string; kicker: string; title: string; text: string; photo?: { url: string; alt: string; credit: string }; link: ReactNode };
const excerpt = (text: string, max = 320) => text.length > max ? `${text.slice(0, text.lastIndexOf(" ", max))}…` : text;

/** Full-page destination guide: split hero, introduction, highlights and filterable adventures. */
export function TownProfile({ town, intro: introOverride, hero: heroOverride }: { town: Town; intro?: TownIntro; hero?: TownHero }) {
  const hero = townHero(town.slug) ?? heroOverride;
  const heroPhoto = hero ? { url: hero.src, alt: hero.alt, credit: hero.credit, source: hero.source } : town.photos[0] ? { url: town.photos[0].url, alt: town.photos[0].alt, credit: town.photos[0].credit, source: town.photos[0].source } : undefined;
  const intro = introOverride ?? townIntro(town.slug);

  const highlights = useMemo<Highlight[]>(() => {
    const fromSites = town.sites.slice(0, 3).map(site => ({
      key: site.key, kicker: typeOf.get(site.key) || site.classification, title: site.title, text: excerpt(site.description),
      ...(site.photos[0] ? { photo: site.photos[0] } : {}),
      link: <Link to="/sites/$siteId" params={{ siteId: site.key }} className="dx-outline-btn">View the full dossier<ArrowRight aria-hidden /></Link>,
    }));
    const fromBeyond = town.beyond.slice(0, 3 - fromSites.length).map(({ item, collection }) => ({
      key: item.id, kicker: "Gambia Beyond", title: item.title, text: excerpt(item.paras[0] ?? item.hook ?? ""),
      ...(item.photos[0] ? { photo: item.photos[0] } : {}),
      link: <Link to="/beyond/$collection" params={{ collection }} hash={anchorId(item.title)} className="dx-outline-btn">Read the story<ArrowRight aria-hidden /></Link>,
    }));
    return [...fromSites, ...fromBeyond];
  }, [town]);
  const [spot, setSpot] = useState(0);
  const current = highlights[spot];

  // Filters are built only from what this town actually has — never an empty category.
  const items = useMemo(() => townItems(town), [town]);
  const filters = useMemo(() => townFilters(town), [town]);
  const [filter, setFilter] = useState("");
  const [shown, setShown] = useState(BATCH);
  const activeFilter = filters.find(item => item.id === filter);
  const visible = activeFilter ? items.filter(item => activeFilter.keys.has(item.key)) : items;

  return <article className="dx-page">
    <section className="dx-hero">
      <div className="dx-hero-copy">
        <Link to="/" hash="discover-gambia" className="dx-back"><ArrowLeft aria-hidden />Back to the map</Link>
        <div className="dx-hero-text">
          <p className="dx-eyebrow">Destination</p>
          <span className="dx-region-pill"><MapPin aria-hidden />{town.region}</span>
          <h1>{town.name}</h1>
        </div>
      </div>
      <figure className="dx-hero-media">
        {heroPhoto && <img src={heroPhoto.url} alt={heroPhoto.alt} fetchPriority="high" width={1800} height={1200} />}
        {heroPhoto && <figcaption>{heroPhoto.source ? <a href={heroPhoto.source} target="_blank" rel="noreferrer">{heroPhoto.credit}</a> : heroPhoto.credit}</figcaption>}
      </figure>
    </section>

    <section className="dx-intro">
      <p>{intro ? <><b>{intro.lead}</b> {intro.body}</> : <><b>Discover {town.name}.</b> Explore its places, experiences and stories below.</>}</p>
      <ul className="dx-stats">
        {town.sites.length > 0 && <li><strong>{town.sites.length}</strong>{town.sites.length === 1 ? "tourism site" : "tourism sites"}</li>}
        {town.experiences.length > 0 && <li><strong>{town.experiences.length}</strong>{town.experiences.length === 1 ? "living-culture experience" : "living-culture experiences"}</li>}
        {town.beyond.length > 0 && <li><strong>{town.beyond.length}</strong>{town.beyond.length === 1 ? "Gambia Beyond story" : "Gambia Beyond stories"}</li>}
      </ul>
    </section>

    {current && <section className="dx-highlights" aria-labelledby="dx-highlights-title">
      <header className="dx-highlights-head">
        <h2 id="dx-highlights-title">Must-Sees <span aria-hidden>|</span> What to see in {town.name}</h2>
        <span className="dx-selection">Our selection</span>
      </header>
      <div className="dx-spot">
        <figure className="dx-spot-media">
          {current.photo && <img src={current.photo.url} alt={current.photo.alt} loading="lazy" width={1200} height={900} />}
          {current.photo && <figcaption>{current.photo.credit}</figcaption>}
        </figure>
        <div className="dx-spot-copy">
          <p className="dx-spot-kicker">{current.kicker}</p>
          <h3>{current.title}</h3>
          {current.text && <p className="dx-spot-text">{current.text}</p>}
          {current.link}
          {highlights.length > 1 && <div className="dx-spot-nav">
            <button type="button" aria-label="Previous highlight" onClick={() => setSpot((spot - 1 + highlights.length) % highlights.length)}><ChevronLeft aria-hidden /></button>
            <span>{spot + 1} / {highlights.length}</span>
            <button type="button" aria-label="Next highlight" onClick={() => setSpot((spot + 1) % highlights.length)}><ChevronRight aria-hidden /></button>
          </div>}
        </div>
      </div>
    </section>}

    {items.length > 0 && <section className="dx-more" aria-labelledby="dx-more-title">
      <h2 id="dx-more-title">More Adventures Await</h2>
      <div className="dx-filters" role="group" aria-label={`Filter ${town.name}`}>
        <button type="button" aria-pressed={!filter} onClick={() => { setFilter(""); setShown(BATCH); }}>All ({items.length})</button>
        {filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(filter === item.id ? "" : item.id); setShown(BATCH); }}>{item.name} ({item.keys.size})</button>)}
      </div>
      <div className="dx-grid">
        {visible.slice(0, shown).map(item => item.kind === "site"
          ? <RibbonCard key={item.key} site={item.site} type={typeOf.get(item.site.key) ?? ""} />
          : item.kind === "experience"
            ? <Link key={item.key} to="/experience/$id" params={{ id: item.experience.id }} className="dx-card">
                <figure>{item.experience.photo && <img src={item.experience.photo.url} alt={item.experience.title} loading="lazy" width={600} height={420} />}<figcaption>{photoCredit(item.experience.photo)}</figcaption></figure>
                <CategoryLabel label="Living Culture" /><h3>{item.experience.title}</h3><p>{item.experience.subtitle}</p>
              </Link>
            : <Link key={item.key} to="/beyond/$collection" params={{ collection: item.entry.collection }} hash={anchorId(item.entry.item.title)} className="dx-card">
                <figure>{item.entry.item.photos[0] && <img src={item.entry.item.photos[0].url} alt={item.entry.item.photos[0].alt} loading="lazy" width={600} height={420} />}<figcaption>{item.entry.item.photos[0]?.credit}</figcaption></figure>
                <CategoryLabel label="Gambia Beyond" /><h3>{item.entry.item.title}</h3><p>{item.entry.item.label}</p>
              </Link>)}
      </div>
      {shown < visible.length && <SeeMore shown={Math.min(shown, visible.length)} total={visible.length} onMore={() => setShown(shown + BATCH)} onAll={() => setShown(visible.length)} />}
    </section>}
  </article>;
}
