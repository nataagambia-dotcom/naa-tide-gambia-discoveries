import { useMemo, useState } from "react";
import { Car, ChevronDown, ExternalLink, MapPin, Navigation, Route as RouteIcon, Signpost } from "lucide-react";
import { SiteCard } from "@/components/tourism/SiteCard";
import { Button } from "@/components/ui/button";
import { towns } from "@/lib/discover";
import { MAX_MAP_STOPS, routeMapUrl, routeStartingPlaces, spreadStops, stopsAlongRoute } from "@/lib/route-stops";
import { primaryType } from "@/lib/site-types";
import { mapPlaces } from "@/lib/tourism-map";
import { tourismSites, type TourismSite } from "@/lib/tourism";

type Origin = { label: string; at: [number, number]; choice: string };
const BATCH = 6;
const fmtKm = (km: number) => km < 1 ? `${Math.max(50, Math.round(km * 20) * 50)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
const fmtTime = (h: number) => h < 1 ? `${Math.max(1, Math.round(h * 60))} min` : `${Math.floor(h)} hr ${Math.round((h % 1) * 60)} min`;

/** Optional panel on a place page: registered places a visitor passes on the way there. */
export function StopsAlongTheWay({ site }: { site: TourismSite }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [shown, setShown] = useState(BATCH);
  const stops = useMemo(() => origin ? stopsAlongRoute(origin.at, site.key) : [], [origin, site.key]);
  const startingPlaces = useMemo(() => routeStartingPlaces(site.key), [site.key]);
  if (!mapPlaces.some(place => place.site.key === site.key)) return null;
  const choose = (next: Origin) => { setOrigin(next); setStatus(null); setShown(BATCH); };
  const locate = () => {
    if (!("geolocation" in navigator)) { setStatus("Location is not available on this device. Choose where you are starting from instead."); return; }
    setStatus("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      pos => choose({ label: "your current location", at: [pos.coords.latitude, pos.coords.longitude], choice: "gps" }),
      () => setStatus("We couldn't get your location. Allow location access or choose where you are starting from."),
      { enableHighAccuracy: true, timeout: 10000 });
  };
  const visible = spreadStops(stops, shown);
  const destination = site.mapQuery ?? `${site.title}, ${site.location}`;
  return <div className="saw">
    <Button type="button" variant="outline" className="saw-toggle" aria-expanded={open} aria-controls="saw-panel" onClick={() => setOpen(value => !value)}>
      <Signpost aria-hidden /><span>Stops along the way</span><ChevronDown aria-hidden className="saw-chevron" />
    </Button>
    {open && <div id="saw-panel" className="saw-panel">
      <p className="saw-ask">Where are you starting from?</p>
      <div className="saw-controls">
        <button type="button" className="near-me-gps" onClick={locate}><Navigation aria-hidden />Use my current location</button>
        <label className="saw-origin"><span>1. Start from a town</span><span className="near-me-pick"><MapPin aria-hidden />
          <select aria-label="Start from a town" value={origin?.choice.startsWith("town:") ? origin.choice.slice(5) : ""} onChange={event => { const town = towns.find(item => item.slug === event.target.value); if (town) choose({ label: town.name, at: [town.lat, town.lng], choice: `town:${town.slug}` }); else setOrigin(null); }}>
            <option value="">Choose a town…</option>
            {towns.map(town => <option key={town.slug} value={town.slug}>{town.name}</option>)}
          </select>
        </span></label>
        <label className="saw-origin"><span>2. Or start from a site / attraction</span><span className="near-me-pick"><Signpost aria-hidden />
          <select aria-label="Start from a site or attraction" value={origin?.choice.startsWith("site:") ? origin.choice.slice(5) : ""} onChange={event => { const place = startingPlaces.find(item => item.site.key === event.target.value); if (place) choose({ label: place.site.title, at: [place.lat, place.lng], choice: `site:${place.site.key}` }); else setOrigin(null); }}>
            <option value="">Choose the site you are visiting…</option>
            {startingPlaces.map(place => <option key={place.site.key} value={place.site.key}>{place.site.title} · {place.site.registryId ?? place.site.manuscriptId ?? place.site.key}</option>)}
          </select>
        </span></label>
      </div>
      <p className="saw-caution">Already visiting a place? Choose it as your start to discover registered stops on the way here. Only sites with a mapped position are listed.</p>
      {status && <p className="saw-note" role="status">{status}</p>}
      {origin && <>
        <p className="saw-note" role="status">{stops.length
          ? <><strong>{stops.length} registered {stops.length === 1 ? "place" : "places"}</strong> between {origin.label} and {site.title}, in the order you would pass them.{stops.length > visible.length && ` Showing ${visible.length} spread across the journey.`}</>
          : <>No registered places sit between {origin.label} and {site.title} yet. Try another starting point.</>}</p>
        {stops.length > 0 && <>
          <ol className="saw-list">{visible.map((stop, index) => <li key={stop.site.key}>
            <span className="saw-step" aria-hidden>{index + 1}</span>
            <div className="saw-card"><SiteCard site={stop.site} label={stop.site.categoryLabel ?? primaryType(stop.site, tourismSites)} /></div>
            <p className="near-me-metrics">
              <span><RouteIcon aria-hidden />about {fmtKm(stop.fromStartKm)} from your start</span>
              <span><Car aria-hidden />{fmtTime(stop.drive)}</span>
              <span><MapPin aria-hidden />about {fmtKm(stop.offRouteKm)} off the direct line</span>
            </p>
          </li>)}</ol>
          {shown < stops.length && <button type="button" className="saw-more" onClick={() => setShown(value => value + BATCH)}>See more options<ChevronDown aria-hidden /></button>}
          <a className="saw-map" href={routeMapUrl(origin.at, destination, visible)} target="_blank" rel="noopener noreferrer"><Navigation aria-hidden />Open this route in Google Maps{visible.length > MAX_MAP_STOPS ? ` (${MAX_MAP_STOPS} of these stops)` : visible.length ? ` with ${visible.length === 1 ? "this stop" : `these ${visible.length} stops`}` : ""}<ExternalLink aria-hidden /></a>
        </>}
        <p className="saw-caution">Estimates only: stops are chosen near the direct line between your start and this place. Roads, the river and ferry crossings can change the real route, so check before you set off.</p>
      </>}
    </div>}
  </div>;
}
