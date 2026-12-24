import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Compass, LocateFixed, RotateCcw, Search } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TourismMap } from "@/components/tourism/TourismMap";
import { regions } from "@/lib/tourism";
import { distanceKm, filterPlaces, mapLegend, mapPlaces, mapThemeOptions, placeWhere, type MapPlace } from "@/lib/tourism-map";

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
type MapSearch = { q?: string; region?: string; theme?: string; site?: string };
const pin = (place: MapPlace) => ({ "--pin": place.themeNum ? `var(--travel-theme-${place.themeNum})` : "var(--brand-green)" }) as React.CSSProperties;

export const Route = createFileRoute("/map")({ staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): MapSearch => {
    const out: MapSearch = {};
    const q = str(s["q"]), region = str(s["region"]), theme = str(s["theme"]), site = str(s["site"]);
    if (q) out.q = q;
    if (region) out.region = region;
    if (theme) out.theme = theme;
    if (site) out.site = site;
    return out;
  },
  head: () => ({ meta: [
    { title: "Interactive Tourism Map of The Gambia | NaTAA Gambia" },
    { name: "description", content: "Explore every mapped NaTAA tourism site in The Gambia. Search by name, town or NaTAA ID and filter by region and category." },
    { property: "og:title", content: "Interactive Tourism Map — NaTAA Gambia" },
    { property: "og:description", content: "Explore every mapped NaTAA tourism site with search, region and category filters." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MapPage,
});

function MapPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [me, setMe] = useState<[number, number] | null>(null);
  const [nearMsg, setNearMsg] = useState("");
  const [locating, setLocating] = useState(false);
  const [focus, setFocus] = useState(0);
  const set = (patch: { [K in keyof MapSearch]?: MapSearch[K] | undefined }) => void navigate({
    to: ".",
    search: prev => {
      const next: MapSearch = {};
      const merged = { ...prev, ...patch };
      if (merged.q) next.q = merged.q;
      if (merged.region) next.region = merged.region;
      if (merged.theme) next.theme = merged.theme;
      if (merged.site) next.site = merged.site;
      return next;
    },
    replace: true,
    resetScroll: false,
  });
  const filter = (patch: Parameters<typeof set>[0]) => set({ ...patch, site: undefined });

  const places = useMemo(() => filterPlaces({ q: search.q, region: search.region, theme: search.theme }), [search.q, search.region, search.theme]);
  const list = useMemo(() => me ? [...places].sort((a, b) => distanceKm(me, [a.lat, a.lng]) - distanceKm(me, [b.lat, b.lng])) : places, [places, me]);
  const chosen = places.find(place => place.site.key === search.site);
  const hasFilters = Boolean(search.q || search.region || search.theme || me);
  const status = chosen ? chosen.site.title : !mapPlaces.length ? "No mapped places yet" : hasFilters ? `${places.length} mapped ${places.length === 1 ? "place" : "places"}` : "The Gambia";

  function reset() {
    setMe(null);
    setNearMsg("");
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  }

  function findMe() {
    if (!navigator.geolocation) { setNearMsg("Your browser can't share your location."); return; }
    setLocating(true);
    setNearMsg("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      pos => { setMe([pos.coords.latitude, pos.coords.longitude]); setNearMsg("Nearest places now appear first, with approximate straight-line distances."); setLocating(false); },
      () => { setNearMsg("Location access was not allowed. You can still explore every place on the map."); setLocating(false); },
    );
  }

  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main tmap-page">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <header className="tmap-head">
      <p className="section-number">05 / Explore The Gambia</p>
      <h1>Explore on the Map</h1>
      <p>Find heritage, nature, beaches and community places across The Gambia. Search, choose a region or category, then tap a place or a pin.</p>
    </header>

    <section className="tmap-toolbar" aria-label="Map search and filters">
      <label className="tmap-search"><span className="sr-only">Search mapped places</span><Search aria-hidden="true" />
        <input type="text" inputMode="search" autoComplete="off" placeholder="Search a place, town or NaTAA ID…" value={search.q ?? ""} onChange={event => filter({ q: event.target.value || undefined })} />
      </label>
      <label className="tmap-select"><span className="sr-only">Region</span>
        <select value={search.region ?? ""} onChange={event => filter({ region: event.target.value || undefined })}><option value="">All regions</option>{regions.map(region => <option key={region}>{region}</option>)}</select>
      </label>
      <label className="tmap-select"><span className="sr-only">Category</span>
        <select value={search.theme ?? ""} onChange={event => filter({ theme: event.target.value || undefined })}><option value="">All categories</option>{mapThemeOptions.map(theme => <option key={theme.slug} value={theme.slug}>{theme.name}</option>)}</select>
      </label>
      <button type="button" className="tmap-near" disabled={locating} onClick={findMe}><LocateFixed aria-hidden="true" />{locating ? "Finding you…" : "Near me"}</button>
      <button type="button" className="tmap-reset" onClick={reset}><RotateCcw aria-hidden="true" />Reset</button>
    </section>
    {nearMsg && <p className="tmap-near-msg" role="status">{nearMsg}</p>}

    <div className="tmap-shell">
      <aside className="tmap-side" aria-labelledby="tmap-results-title">
        <div className="tmap-side-head"><h2 id="tmap-results-title">Places</h2><span data-testid="tmap-count"><strong>{places.length}</strong> shown</span></div>
        {list.length > 0 ? <ul className="tmap-list">{list.map(place => <li key={place.site.key} data-current={place.site.key === search.site || undefined}>
          <button type="button" className="tmap-row" aria-label={`Show ${place.site.title} on the map`} aria-current={place.site.key === search.site} onClick={() => { set({ site: place.site.key }); setFocus(n => n + 1); }}>
            {place.thumb && <img src={place.thumb} alt="" loading="lazy" width={64} height={64} onError={event => { event.currentTarget.style.display = "none"; }} />}
            <span className="tmap-row-text">
              <span className="tmap-row-cat" style={pin(place)}>{place.themeName}</span>
              <strong>{place.site.title}</strong>
              <small>{placeWhere(place)}</small>
              <small>{place.site.classification}{me ? ` · ${Math.round(distanceKm(me, [place.lat, place.lng]))} km away` : ""}</small>
            </span>
          </button>
          <Link className="tmap-profile" to="/sites/$siteId" params={{ siteId: place.site.key }} aria-label={`View profile of ${place.site.title}`}><span>View profile</span><ArrowUpRight aria-hidden="true" /></Link>
        </li>)}</ul> : <div className="tmap-empty"><Compass aria-hidden="true" /><p>{mapPlaces.length ? "No matching mapped places. Try another filter." : "No published places with coordinates yet. The map will still load."}</p></div>}
        <p className="tmap-side-foot">Only registered places with a mapped location are shown. Pins are approximate research locations; confirm entrances locally.</p>
      </aside>
      <div className="tmap-stage">
        <TourismMap places={places} selected={search.site} me={me} status={status} focus={focus} onSelect={key => set({ site: key })} onOpen={key => void navigate({ to: "/sites/$siteId", params: { siteId: key } })} />
      </div>
    </div>

    <ul className="tmap-legend" aria-label="Map categories">
      {mapLegend.map(theme => <li key={theme.slug} style={{ "--pin": `var(--travel-theme-${theme.num})` } as React.CSSProperties}>{theme.name}</li>)}
    </ul>
  </main></div>;
}
