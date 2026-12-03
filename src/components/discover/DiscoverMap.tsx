import { useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Search, Maximize2, Minimize2 } from "lucide-react";
import outlines from "@/data/discover-outlines.json";
import geography from "@/data/discover-geo.json";
import { discoverRegions } from "@/lib/discover-regions";
import type { Town } from "@/lib/discover";
import { townHero } from "@/lib/town-media";
import { GambiaAtlas, inView, type AtlasView } from "./GambiaAtlas";

const photoOf = (town: Town) => townHero(town.slug)?.src ?? town.photos[0]?.url;
const total = (town: Town) => town.sites.length + town.experiences.length + town.beyond.length;

export function DiscoverMap({ towns }: { towns: Town[] }) {
  const navigate = useNavigate();
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [view, setView] = useState<AtlasView>("country");
  const [query, setQuery] = useState("");
  const active = region ? null : hover ?? selected;
  const focus = towns.find(town => town.slug === (active ?? selected));
  const list = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    const sorted = [...towns].sort((a, b) => a.name.localeCompare(b.name));
    return q ? sorted.filter(town => `${town.name} ${town.region}`.toLocaleLowerCase().includes(q)) : sorted;
  }, [query, towns]);

  const choose = (slug: string) => {
    const town = towns.find(item => item.slug === slug);
    if (!town) return;
    if (selected === slug) { navigate({ to: "/discover/$slug", params: { slug } }); return; }
    setSelected(slug); setRegion(null);
    // Busy coastal towns are shown in the close-up; everything else on the whole-country view.
    if (view === "country" && inView(town, "coast")) setView("coast");
    else if (view === "coast" && !inView(town, "coast")) setView("country");
  };
  const hoverTown = (slug: string | null) => { setHover(slug); if (slug) setRegion(null); };
  const hoverRegion = (slug: string | null) => { setRegion(slug); if (slug) { setHover(null); setView("country"); } };
  const hasOutline = focus ? Boolean(geography.towns.find(item => item.slug === focus.slug)?.geometry) : false;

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

    <div className="gx-layout">
      <div className="gx-map-card">
        <div className="gx-map-head">
          <p><strong>{towns.length}</strong> towns &amp; cities</p>
          <div className="gx-view-toggle" role="group" aria-label="Map view">
            <button type="button" aria-pressed={view === "country"} onClick={() => setView("country")}><Minimize2 aria-hidden />Whole country</button>
            <button type="button" aria-pressed={view === "coast"} onClick={() => setView("coast")}><Maximize2 aria-hidden />Coast close-up</button>
          </div>
        </div>
        <GambiaAtlas view={view} towns={towns} active={active} region={region} onHover={hoverTown} onChoose={choose} />
        <div className="gx-focus" aria-live="polite">
          {focus ? <>
            <span className="gx-focus-photo">{photoOf(focus) && <img src={photoOf(focus)} alt="" loading="lazy" />}</span>
            <span className="min-w-0">
              <small>{focus.region}</small>
              <strong>{focus.name}</strong>
              <em>{focus.sites.length} {focus.sites.length === 1 ? "place" : "places"}{focus.experiences.length + focus.beyond.length > 0 && ` · ${focus.experiences.length + focus.beyond.length} experiences & stories`}{!hasOutline && " · town centre shown"}</em>
            </span>
            <Link to="/discover/$slug" params={{ slug: focus.slug }} className="gx-open">Open<span className="gx-open-name">{focus.name}</span><ArrowUpRight aria-hidden /></Link>
          </> : <p className="gx-focus-hint"><span className="gx-legend" aria-hidden />Choose a town from the list or the map — it lights up green with its photo. Tap again to open its guide.</p>}
        </div>
        <p className="gx-credit"><a href={geography.source} target="_blank" rel="noreferrer">{geography.credit}</a></p>
      </div>

      <aside className="gx-list" aria-label="Every town and city">
        <label className="gx-search"><Search aria-hidden /><span className="sr-only">Find a town or city</span>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a town or city…" /></label>
        <p className="gx-list-count">{list.length} destinations · A–Z</p>
        <ul>
          {list.map(town => {
            const on = active === town.slug || selected === town.slug;
            const photo = photoOf(town);
            return <li key={town.slug}>
              <button type="button" className={`gx-item ${on ? "is-active" : ""}`} aria-pressed={selected === town.slug}
                onMouseEnter={() => hoverTown(town.slug)} onMouseLeave={() => hoverTown(null)} onFocus={() => hoverTown(town.slug)} onBlur={() => hoverTown(null)}
                onClick={() => choose(town.slug)}>
                <span className="gx-item-photo">{photo && <img src={photo} alt="" loading="lazy" />}</span>
                <span className="min-w-0"><strong>{town.name}</strong><small>{town.region}</small></span>
                <span className="gx-item-count">{total(town)}</span>
              </button>
            </li>;
          })}
        </ul>
        {list.length === 0 && <p className="gx-empty">No town matches “{query}”.</p>}
      </aside>
    </div>
  </>;
}
