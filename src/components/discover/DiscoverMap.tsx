import { lazy, Suspense, useMemo, useState } from "react";
import { ClientOnly, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import outlines from "@/data/discover-outlines.json";
import geography from "@/data/discover-geo.json";
import { discoverRegions } from "@/lib/discover-regions";
import type { Town } from "@/lib/discover";

const DiscoverLeafletMap = lazy(() => import("./DiscoverLeafletMap"));

export function DiscoverMap({ towns }: { towns: Town[] }) {
  const navigate = useNavigate();
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const active = region ? null : hover ?? selected;
  const activeTown = towns.find(town => town.slug === active);
  const selectedTown = towns.find(town => town.slug === selected);
  const selectedOutline = geography.towns.find(town => town.slug === selected);
  const visibleTowns = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return q ? towns.filter(town => `${town.name} ${town.region}`.toLocaleLowerCase().includes(q)) : towns;
  }, [query, towns]);

  const open = (slug: string) => navigate({ to: "/discover/$slug", params: { slug } });
  const choose = (slug: string) => {
    if (selected === slug) open(slug);
    else { setSelected(slug); setRegion(null); }
  };
  const hoverTown = (slug: string | null) => { setHover(slug); if (slug) setRegion(null); };
  const hoverRegion = (slug: string | null) => { setRegion(slug); if (slug) setHover(null); };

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

    <div className="dg-atlas-layout">
      <div className="dg-atlas">
        <ClientOnly fallback={<div className="dg-leaflet-map dg-map-loading">Loading the interactive town map…</div>}>
          <Suspense fallback={<div className="dg-leaflet-map dg-map-loading">Loading the interactive town map…</div>}>
            <DiscoverLeafletMap towns={towns} active={active} selected={selected} region={region} onHover={hoverTown} onChoose={choose} />
          </Suspense>
        </ClientOnly>
        <div className="dg-map-status" aria-live="polite">
          <p className="dg-map-instruction">Hover over a photo pin to preview its area in green. Select once to focus, then open the full town profile.</p>
          {activeTown && <p className="dg-active-place"><MapPin aria-hidden /><strong>{activeTown.name}</strong><span>{activeTown.sites.length} places in and around this destination</span></p>}
          {selectedTown && !selectedOutline?.geometry && <p className="dg-outline-note">Town-centre position shown. A settlement outline for {selectedTown.name} is not yet available in the sourced OpenStreetMap data.</p>}
          {selectedTown && <Link to="/discover/$slug" params={{ slug: selectedTown.slug }} className="dg-open-town">Open {selectedTown.name}<ArrowUpRight aria-hidden /></Link>}
        </div>
        <p className="dg-map-credit">
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">Map and settlement data © OpenStreetMap contributors</a> · <a href={outlines.source} target="_blank" rel="noreferrer">{outlines.credit}</a> · Town photographs are credited on their profiles
        </p>
      </div>

      <aside className="dg-town-browser" aria-label="Find a town or city">
        <label className="dg-town-search"><Search aria-hidden /><span className="sr-only">Find a town or city</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a town or city…" /></label>
        <p className="dg-town-count">{visibleTowns.length} destinations</p>
        <nav className="dg-city-list" aria-label="Towns and cities">
          {visibleTowns.map(town => <Link key={town.slug} to="/discover/$slug" params={{ slug: town.slug }} className={`dg-city ${active === town.slug ? "is-active" : ""}`}
            onMouseEnter={() => hoverTown(town.slug)} onFocus={() => hoverTown(town.slug)} onMouseLeave={() => hoverTown(null)} onBlur={() => hoverTown(null)}>
            {town.photos[0] && <img src={town.photos[0].url} alt="" loading="lazy" referrerPolicy="no-referrer" />}
            <span className="min-w-0"><strong>{town.name}</strong><small>{town.sites.length} places · {town.region}</small></span>
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </Link>)}
        </nav>
        {visibleTowns.length === 0 && <p className="dg-no-towns">No town matches “{query}”.</p>}
      </aside>
    </div>
  </>;
}
