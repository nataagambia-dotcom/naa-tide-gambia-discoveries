import { useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import outlines from "@/data/discover-outlines.json";
import geography from "@/data/discover-geo.json";
import { discoverRegions } from "@/lib/discover-regions";
import type { Town } from "@/lib/discover";
import { GambiaAtlas } from "./GambiaAtlas";

export function DiscoverMap({ towns }: { towns: Town[] }) {
  const navigate = useNavigate();
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const active = region ? null : hover ?? selected;
  const focusTown = towns.find(town => town.slug === active);
  const visibleTowns = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    const list = [...towns].sort((a, b) => a.name.localeCompare(b.name));
    return q ? list.filter(town => `${town.name} ${town.region}`.toLocaleLowerCase().includes(q)) : list;
  }, [query, towns]);

  const choose = (slug: string) => {
    if (selected === slug) navigate({ to: "/discover/$slug", params: { slug } });
    else { setSelected(slug); setRegion(null); }
  };
  const hoverTown = (slug: string | null) => { setHover(slug); if (slug) setRegion(null); };
  const hoverRegion = (slug: string | null) => { setRegion(slug); if (slug) setHover(null); };
  const mapProps = { towns, active, region, onHover: hoverTown, onChoose: choose };

  return <>
    <div className="dg-region-second">
      <p className="dg-region-intro">Gambia has 6 administrative regions each offering a distinct blend of Culture, Heritage, Natural landscapes and Lifestyle experiences.</p>
      <div className="dg-region-row">
        {discoverRegions.map(item => {
          const shape = outlines.regions.find(entry => entry.slug === item.slug);
          return <Link key={item.slug} to="/discover/$slug" params={{ slug: item.slug }} className={`dg-region-option ${region === item.slug ? "is-active" : ""}`}
            onMouseEnter={() => hoverRegion(item.slug)} onFocus={() => hoverRegion(item.slug)} onMouseLeave={() => hoverRegion(null)} onBlur={() => hoverRegion(null)}>
            <svg viewBox={shape?.viewBox ?? "0 100 1100 360"} className="dg-region-mini" aria-hidden>{shape && <path d={shape.path} />}</svg>
            <span className="min-w-0"><strong>{item.name}</strong><small>{item.panel.sites.length} places to explore</small></span>
          </Link>;
        })}
      </div>
    </div>

    <div className="ga-card">
      <div className="ga-card-head">
        <p className="ga-count"><strong>{towns.length}</strong> towns &amp; cities, all on the map</p>
        <p className="ga-hint"><span className="ga-legend-dot" aria-hidden />Hover or tap a name to see its area in green · tap again to open</p>
      </div>
      <div className="ga-scroll"><GambiaAtlas variant="country" {...mapProps} /></div>

      <div className="ga-lower">
        <figure className="ga-coast">
          <figcaption><span>Enlarged</span>Greater Banjul &amp; the Atlantic Coast</figcaption>
          <div className="ga-scroll"><GambiaAtlas variant="coast" {...mapProps} /></div>
        </figure>
        <Spotlight town={focusTown ?? towns.find(town => town.slug === "banjul")} featured={!focusTown} />
      </div>
      <p className="ga-credit">
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">Map data © OpenStreetMap contributors</a> · <a href={outlines.source} target="_blank" rel="noreferrer">{outlines.credit}</a>
      </p>
    </div>

    <div className="ga-index">
      <div className="ga-index-head">
        <h3>Every destination, A–Z</h3>
        <label className="ga-search"><Search aria-hidden /><span className="sr-only">Find a town or city</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a town or city…" /></label>
      </div>
      <nav className="ga-chips" aria-label="Towns and cities">
        {visibleTowns.map(town => <Link key={town.slug} to="/discover/$slug" params={{ slug: town.slug }} className={`ga-chip ${active === town.slug ? "is-active" : ""}`}
          onMouseEnter={() => hoverTown(town.slug)} onFocus={() => hoverTown(town.slug)} onMouseLeave={() => hoverTown(null)} onBlur={() => hoverTown(null)}>
          {town.name}<small>{town.sites.length + town.experiences.length + town.beyond.length}</small>
        </Link>)}
      </nav>
      {visibleTowns.length === 0 && <p className="ga-empty">No town matches “{query}”.</p>}
    </div>
  </>;
}

function Spotlight({ town, featured }: { town: Town | undefined; featured: boolean }) {
  if (!town) return <aside className="ga-spotlight is-empty" aria-live="polite">
    <MapPin aria-hidden />
    <h3>Choose a town or city</h3>
    <p>Hover over any name on the maps to light up the area it covers. Tap once to keep it highlighted, and tap again to open its full guide.</p>
  </aside>;
  const photo = town.photos[0];
  const hasOutline = Boolean(geography.towns.find(item => item.slug === town.slug)?.geometry);
  return <aside className="ga-spotlight" aria-live="polite">
    {photo && <figure>
      <img src={photo.url} alt={photo.alt} loading="lazy" referrerPolicy="no-referrer" />
      <figcaption>Photo: <a href={photo.source} target="_blank" rel="noreferrer">{photo.credit}</a></figcaption>
    </figure>}
    <p className="ga-spot-region">{featured ? "Featured · the capital" : town.region}</p>
    <h3>{town.name}</h3>
    <p className="ga-spot-stats">{town.sites.length} {town.sites.length === 1 ? "place" : "places"}{town.experiences.length > 0 && ` · ${town.experiences.length} experience${town.experiences.length === 1 ? "" : "s"}`}{town.beyond.length > 0 && ` · ${town.beyond.length} ${town.beyond.length === 1 ? "story" : "stories"}`}</p>
    {town.sites.length > 0 && <ul>{town.sites.slice(0, 3).map(site => <li key={site.key}>{site.title}</li>)}</ul>}
    {!hasOutline && <p className="ga-spot-note">Town-centre position shown; a mapped outline for {town.name} is not yet available.</p>}
    <Link to="/discover/$slug" params={{ slug: town.slug }} className="ga-open">Open {town.name}<ArrowUpRight aria-hidden /></Link>
  </aside>;
}
