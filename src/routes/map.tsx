import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, LocateFixed, MapPin, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TourismMap } from "@/components/tourism/TourismMap";
import { regions } from "@/lib/tourism";
import { distanceKm, filterPlaces, mapPlaces, mapThemes, mapTypes } from "@/lib/tourism-map";
import { CardLabels } from "@/components/tourism/CardLabels";

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
type MapSearch = { q?: string | undefined; tier?: string | undefined; region?: string | undefined; type?: string | undefined; theme?: string | undefined; site?: string | undefined };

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
  const set = (patch: Partial<typeof search>) => navigate({ to: ".", search: prev => ({ ...prev, ...patch }), replace: true });

  const places = useMemo(() => filterPlaces(search), [search]);
  const list = useMemo(() => me ? [...places].sort((a, b) => distanceKm(me, [a.lat, a.lng]) - distanceKm(me, [b.lat, b.lng])) : places, [places, me]);
  const chosen = mapPlaces.find(p => p.site.key === search.site);

  function findMe() {
    if (!navigator.geolocation) { setNearMsg("Your browser can't share your location."); return; }
    setNearMsg("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      pos => { setMe([pos.coords.latitude, pos.coords.longitude]); setNearMsg("Places are now sorted by distance from you."); },
      () => setNearMsg("Location access was not allowed, so places aren't sorted by distance."),
    );
  }

  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">05 / Explore The Gambia</p>
      <div className="directory-title-row"><div><h1>Tourism Map</h1><p className="directory-lede">All {mapPlaces.length} places on one map.</p></div></div>
      <p className="directory-copy">Tap a dot to see the place. Gold, platinum and blue dots match each site's NaTAA classification.</p>
    </div>

    <div className="tmap-shell">
      <aside className="tmap-side">
        <input className="tmap-input" type="search" placeholder="Search places or NaTAA ID…" aria-label="Search places" value={search.q ?? ""} onChange={e => set({ q: e.target.value || undefined })} />
        <div className="tmap-tiers" role="group" aria-label="Classification">
          {["Diamond", "Platinum", "Gold"].map(t => <button key={t} type="button" data-tier={t.toLowerCase()} aria-pressed={search.tier === t} onClick={() => set({ tier: search.tier === t ? undefined : t })}>{t}</button>)}
        </div>
        <label className="tmap-label">Region<select value={search.region ?? ""} onChange={e => set({ region: e.target.value || undefined })}><option value="">All regions</option>{regions.map(r => <option key={r}>{r}</option>)}</select></label>
        <label className="tmap-label">Theme<select value={search.theme ?? ""} onChange={e => set({ theme: e.target.value || undefined })}><option value="">All themes</option>{mapThemes.map(t => <option key={t.slug} value={t.slug}>{t.name} ({t.keys.size})</option>)}</select></label>
        <label className="tmap-label">Place type<select value={search.type ?? ""} onChange={e => set({ type: e.target.value || undefined })}><option value="">All place types</option>{mapTypes.map(r => <option key={r}>{r}</option>)}</select></label>
        <div className="tmap-near">
          <button type="button" onClick={findMe}><LocateFixed aria-hidden="true" />Find places near me</button>
          {me && <button type="button" className="tmap-clear" onClick={() => { setMe(null); setNearMsg(""); }}><X aria-hidden="true" />Clear</button>}
          {nearMsg && <p>{nearMsg}</p>}
        </div>
        <p className="tmap-count"><strong>{places.length}</strong> of {mapPlaces.length} places shown</p>
        <ul className="tmap-list">{list.map(p => <li key={p.site.key}>
          <button type="button" aria-current={p.site.key === search.site} onClick={() => set({ site: p.site.key })}>
            <span className="tmap-dot" data-tier={p.site.classification.toLowerCase()} />
            <span className="tmap-li-text"><strong>{p.site.title}</strong><small>{p.site.locality} · {p.site.classification}{me ? ` · ${Math.round(distanceKm(me, [p.lat, p.lng]))} km away` : ""}</small></span>
          </button>
        </li>)}</ul>
      </aside>
      <div className="tmap-stage">
        <TourismMap places={places} selected={search.site} me={me} onSelect={key => set({ site: key })} />
        {chosen && <div className="tmap-card" data-tier={chosen.site.classification.toLowerCase()}>
          <button type="button" className="tmap-card-close" aria-label="Close" onClick={() => set({ site: undefined })}><X /></button>
          {chosen.site.photos[0] && <figure className="labelled-media"><img src={chosen.site.photos[0].url} alt={chosen.site.photos[0].alt} /><figcaption>{chosen.site.photos[0].credit}</figcaption><CardLabels site={chosen.site} /></figure>}
          <p className="tmap-card-tier">{chosen.site.classification} · {chosen.site.registryId ?? chosen.site.manuscriptId}</p>
          <h2>{chosen.site.title}</h2>
          <p className="tmap-card-loc"><MapPin aria-hidden="true" />{chosen.site.locality} · {chosen.type}</p>
          <div className="tmap-card-actions">
            <Link to="/sites/$siteId" params={{ siteId: chosen.site.key }}>Open place page<ArrowRight /></Link>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${chosen.lat},${chosen.lng}`} target="_blank" rel="noreferrer">Directions</a>
          </div>
        </div>}
      </div>
    </div>
    <p className="tmap-note">Map pins come from your research file and are approximate; confirm entrances locally. Map data © OpenStreetMap contributors.</p>
  </main></div>;
}
