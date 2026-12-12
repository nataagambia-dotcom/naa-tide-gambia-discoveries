import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Compass, Landmark, Leaf, LocateFixed, MapPin, Search, Shell, SlidersHorizontal, Sparkles, Waves, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TourismMap } from "@/components/tourism/TourismMap";
import { matchesSiteQuery, regions, tourismSites } from "@/lib/tourism";
import { distanceKm, filterPlaces, mapDiscoveryThemes, mapPlaces, mapThemeOptions, mapThemes, mapTypes } from "@/lib/tourism-map";
import { SiteCard } from "@/components/tourism/SiteCard";
import { primaryType } from "@/lib/site-types";

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
type MapSearch = { q?: string | undefined; tier?: string | undefined; region?: string | undefined; type?: string | undefined; theme?: string | undefined; site?: string | undefined };
const discoveryIcons = { "heritage-culture": Landmark, "beaches-coast": Shell, "nature-wildlife": Leaf, "rivers-wetlands": Waves };

export const Route = createFileRoute("/map")({
  validateSearch: (s: Record<string, unknown>): MapSearch => ({ q: str(s["q"]), tier: str(s["tier"]), region: str(s["region"]), type: str(s["type"]), theme: str(s["theme"]), site: str(s["site"]) }),
  head: () => ({ meta: [
    { title: "Interactive Tourism Map of The Gambia | NaTAA Gambia" },
    { name: "description", content: "Find every NaTAA tourism site on one map. Filter by classification, region, theme and place type, or find places near you." },
    { property: "og:title", content: "Interactive Tourism Map — NaTAA Gambia" },
    { property: "og:description", content: "Find every NaTAA tourism site on one map with classification, region and theme filters." },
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(() => Boolean(search.tier || search.region || search.type || search.theme));
  const set = (patch: Partial<typeof search>) => navigate({ to: ".", search: prev => ({ ...prev, ...patch }), replace: true });
  const updateFilters = (patch: Partial<typeof search>) => set({ ...patch, site: undefined });

  const places = useMemo(() => filterPlaces(search), [search]);
  const list = useMemo(() => me ? [...places].sort((a, b) => distanceKm(me, [a.lat, a.lng]) - distanceKm(me, [b.lat, b.lng])) : places, [places, me]);
  const chosen = places.find(p => p.site.key === search.site);
  const suggestions = useMemo(() => {
    const q = search.q?.trim() ?? "";
    return q.length < 2 ? [] : mapPlaces.filter(place => matchesSiteQuery(place.site, q, place.site.locality ?? "")).slice(0, 6);
  }, [search.q]);
  const filterCount = [search.tier, search.region, search.type, search.theme].filter(Boolean).length;
  const hasFilters = Boolean(search.q || filterCount);
  const activeTheme = mapThemes.find(theme => theme.slug === search.theme)?.name;

  function selectSuggestion(key: string) {
    set({ q: undefined, tier: undefined, region: undefined, type: undefined, theme: undefined, site: key });
    setSearchOpen(false);
  }

  function clearAll() {
    set({ q: undefined, tier: undefined, region: undefined, type: undefined, theme: undefined, site: undefined });
    setSearchOpen(false);
  }

  function surpriseMe() {
    const options = places.filter(place => place.site.key !== search.site);
    const pool = options.length ? options : places;
    const place = pool[Math.floor(Math.random() * pool.length)];
    if (place) set({ site: place.site.key });
  }

  function findMe() {
    if (!navigator.geolocation) { setNearMsg("Your browser can't share your location."); return; }
    setLocating(true);
    setNearMsg("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      pos => {
        setMe([pos.coords.latitude, pos.coords.longitude]);
        setNearMsg("Nearest places now appear first, with approximate straight-line distances.");
        setLocating(false);
      },
      () => {
        setNearMsg("Location access was not allowed. You can still explore every place on the map.");
        setLocating(false);
      },
    );
  }

  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main tmap-page">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <section className="tmap-hero" aria-labelledby="tmap-title">
      <div>
        <p className="section-number">05 / Explore The Gambia</p>
        <h1 id="tmap-title">Tourism Map</h1>
        <p>Follow your curiosity. {mapPlaces.length} remarkable places, one easy map.</p>
      </div>
      <ol className="tmap-how" aria-label="How to use the map">
        <li><span>01</span>Pick a mood</li>
        <li><span>02</span>Tap a pin</li>
        <li><span>03</span>Discover a place</li>
      </ol>
    </section>

    <section className="tmap-discovery" aria-labelledby="tmap-discovery-title">
      <div className="tmap-section-heading"><div><p className="tmap-kicker">Not sure where to start?</p><h2 id="tmap-discovery-title">What would you love to explore?</h2></div><span>Choose one — we'll show you the way.</span></div>
      <div className="tmap-discovery-grid">
        {mapDiscoveryThemes.map(theme => {
          const Icon = discoveryIcons[theme.slug as keyof typeof discoveryIcons];
          return <button key={theme.slug} type="button" className="tmap-mood" aria-label={`Explore ${theme.name}`} aria-pressed={search.theme === theme.slug} onClick={() => updateFilters({ theme: search.theme === theme.slug ? undefined : theme.slug })}>
            <span className="tmap-mood-icon"><Icon aria-hidden="true" /></span>
            <span><strong>{theme.name}</strong><small>{theme.count} places</small></span>
            <ChevronRight aria-hidden="true" />
          </button>;
        })}
        <button type="button" className="tmap-mood tmap-surprise" aria-label="Surprise me with a place" disabled={!places.length} onClick={surpriseMe}>
          <span className="tmap-mood-icon"><Sparkles aria-hidden="true" /></span>
          <span><strong>Surprise me</strong><small>Pick a place for me</small></span>
          <Sparkles aria-hidden="true" />
        </button>
      </div>
    </section>

    <section className="tmap-controls" aria-label="Map search and filters">
      <form className="tmap-search-form" onSubmit={event => { event.preventDefault(); if (suggestions[0]) selectSuggestion(suggestions[0].site.key); }}>
        <div className="tmap-search">
          <Search aria-hidden="true" />
          <input role="combobox" aria-autocomplete="list" aria-expanded={searchOpen && suggestions.length > 0} aria-controls="tmap-suggestions" aria-label="Search mapped places" type="text" inputMode="search" autoComplete="off" placeholder="Search a place, town or NaTAA ID…" value={search.q ?? ""} onFocus={() => setSearchOpen(true)} onBlur={() => setSearchOpen(false)} onKeyDown={event => { if (event.key === "Escape") setSearchOpen(false); }} onChange={event => { updateFilters({ q: event.target.value || undefined }); setSearchOpen(true); }} />
          {search.q && <button type="button" className="tmap-search-clear" aria-label="Clear search" onClick={() => updateFilters({ q: undefined })}><X /></button>}
          {searchOpen && suggestions.length > 0 && <ul id="tmap-suggestions" className="tmap-suggestions" role="listbox" aria-label="Place suggestions">
            {suggestions.map(place => <li key={place.site.key}><button type="button" role="option" aria-selected="false" onPointerDown={event => event.preventDefault()} onClick={() => selectSuggestion(place.site.key)}>
              <MapPin aria-hidden="true" /><span><strong>{place.site.title}</strong><small>{place.site.locality} · {place.site.classification}</small></span><ArrowRight aria-hidden="true" />
            </button></li>)}
          </ul>}
        </div>
      </form>
      <button type="button" className="tmap-filter-toggle" aria-expanded={filtersOpen} aria-controls="tmap-filters" onClick={() => setFiltersOpen(open => !open)}><SlidersHorizontal aria-hidden="true" />Filters{filterCount > 0 && <span>{filterCount}</span>}</button>
      <button type="button" className="tmap-locate" disabled={locating} onClick={findMe}><LocateFixed aria-hidden="true" />{locating ? "Finding you…" : me ? "Update my location" : "Near me"}</button>
      {hasFilters && <button type="button" className="tmap-reset" onClick={clearAll}><X aria-hidden="true" />Clear all</button>}
    </section>

    <div className="tmap-filter-wrap">
      <section id="tmap-filters" className="tmap-filters" aria-label="Detailed map filters" hidden={!filtersOpen}>
        <fieldset><legend>NaTAA classification</legend><div className="tmap-tiers" role="group" aria-label="Classification">
          {["Diamond", "Platinum", "Gold"].map(tier => <button key={tier} type="button" data-tier={tier.toLowerCase()} aria-pressed={search.tier === tier} onClick={() => updateFilters({ tier: search.tier === tier ? undefined : tier })}><span className="tmap-dot" data-tier={tier.toLowerCase()} />{tier}</button>)}
        </div></fieldset>
        <label className="tmap-label">Region<select value={search.region ?? ""} onChange={event => updateFilters({ region: event.target.value || undefined })}><option value="">All regions</option>{regions.map(region => <option key={region}>{region}</option>)}</select></label>
        <label className="tmap-label">Theme<select value={search.theme ?? ""} onChange={event => updateFilters({ theme: event.target.value || undefined })}><option value="">All themes</option>{mapThemeOptions.map(theme => <option key={theme.slug} value={theme.slug}>{theme.name} ({theme.count})</option>)}</select></label>
        <label className="tmap-label">Place type<select value={search.type ?? ""} onChange={event => updateFilters({ type: event.target.value || undefined })}><option value="">All place types</option>{mapTypes.map(type => <option key={type}>{type}</option>)}</select></label>
      </section>
      {(hasFilters || me || nearMsg) && <div className="tmap-status-row">
        <div className="tmap-active-filters" aria-label="Active filters">
          {search.q && <button type="button" onClick={() => updateFilters({ q: undefined })}>Search: {search.q}<X /></button>}
          {search.tier && <button type="button" onClick={() => updateFilters({ tier: undefined })}>{search.tier}<X /></button>}
          {search.region && <button type="button" onClick={() => updateFilters({ region: undefined })}>{search.region}<X /></button>}
          {activeTheme && <button type="button" onClick={() => updateFilters({ theme: undefined })}>{activeTheme}<X /></button>}
          {search.type && <button type="button" onClick={() => updateFilters({ type: undefined })}>{search.type}<X /></button>}
          {me && <button type="button" onClick={() => { setMe(null); setNearMsg(""); }}>Nearest first<X /></button>}
        </div>
        {nearMsg && <p role="status">{nearMsg}</p>}
      </div>}
    </div>

    <div className="tmap-shell">
      <aside className="tmap-side" aria-labelledby="tmap-results-title">
        <div className="tmap-results-head"><div><p className="tmap-kicker">Your next discovery</p><h2 id="tmap-results-title">Places to explore</h2></div><span><strong>{places.length}</strong> shown</span></div>
        {me && places.length > 0 && <p className="tmap-nearest"><LocateFixed aria-hidden="true" />Sorted by distance from you</p>}
        {list.length > 0 ? <ul className="tmap-list">{list.map(place => <li key={place.site.key}>
          <button type="button" aria-label={`Show ${place.site.title} on map`} aria-current={place.site.key === search.site} onClick={() => set({ site: place.site.key })}>
            <span className="tmap-dot" data-tier={place.site.classification.toLowerCase()} />
            <span className="tmap-li-text"><strong>{place.site.title}</strong><small>{place.site.locality}</small><span>{place.site.classification}{me ? ` · ${Math.round(distanceKm(me, [place.lat, place.lng]))} km away` : ""}</span></span>
            <ChevronRight aria-hidden="true" />
          </button>
        </li>)}</ul> : <div className="tmap-empty"><Compass aria-hidden="true" /><h3>No places match yet</h3><p>Try another mood or clear your filters to see the whole country again.</p><button type="button" onClick={clearAll}>Show all places</button></div>}
      </aside>
      <div className="tmap-stage">
        <TourismMap places={places} selected={search.site} me={me} onSelect={key => set({ site: key })} />
        <div className="tmap-legend" aria-label="Map classification legend"><span><i className="tmap-dot" data-tier="diamond" />Diamond</span><span><i className="tmap-dot" data-tier="platinum" />Platinum</span><span><i className="tmap-dot" data-tier="gold" />Gold</span></div>
        {!places.length && <div className="tmap-map-empty"><Compass aria-hidden="true" /><strong>Your map is waiting</strong><span>Clear the filters to bring every place back.</span><button type="button" onClick={clearAll}>Show all places</button></div>}
        {chosen && <aside className="tmap-card" data-tier={chosen.site.classification.toLowerCase()} aria-label="Selected place">
          <div className="tmap-card-heading"><span><MapPin aria-hidden="true" />Selected place</span><button type="button" className="tmap-card-close" aria-label="Close selected place" onClick={() => set({ site: undefined })}><X /></button></div>
          <SiteCard site={chosen.site} label={chosen.site.categoryLabel ?? primaryType(chosen.site, tourismSites)} />
          <div className="tmap-card-actions">
            <Link to="/sites/$siteId" params={{ siteId: chosen.site.key }}>Open place page<ArrowRight /></Link>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${chosen.lat},${chosen.lng}`} target="_blank" rel="noreferrer">Directions</a>
          </div>
        </aside>}
      </div>
    </div>
    <p className="tmap-note">Numbered circles group nearby places — select one to zoom in. Pins are approximate research locations; confirm entrances locally. Map data © OpenStreetMap contributors.</p>
  </main></div>;
}
