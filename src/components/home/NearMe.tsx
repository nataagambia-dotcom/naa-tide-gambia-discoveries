import { SiteCard } from "@/components/tourism/SiteCard";
import { primaryType } from "@/lib/site-types";
import { tourismSites } from "@/lib/tourism";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Car, Footprints, LocateFixed, MapPin, Navigation, Route as RouteIcon, X } from "lucide-react";
import { mapPlaces, distanceKm } from "@/lib/tourism-map";
import { towns } from "@/lib/discover";

type Origin = { label: string; at: [number, number] };
const ROAD_FACTOR = 1.3; // straight line to approximate road distance
const fmtTime = (h: number) => h < 1 ? `${Math.max(1, Math.round(h * 60))} min` : `${Math.floor(h)} hr ${Math.round((h % 1) * 60)} min`;

/** Estimates only: road km ≈ straight line × 1.3, driving 40 km/h, walking 5 km/h. */
export function nearestPlaces(at: [number, number], limit = 12) {
  return mapPlaces.map(p => {
    const km = distanceKm(at, [p.lat, p.lng]) * ROAD_FACTOR;
    return { ...p, km, drive: km / 40, walk: km / 5 };
  }).sort((a, b) => a.km - b.km).slice(0, limit);
}

/** Experience distances use existing town assignments, not an invented venue pin. */
export function nearestExperiences(at: [number, number], limit = 8) {
  const matches = towns.flatMap(t => t.experiences.map(e => ({ experience: e, town: t, km: distanceKm(at, [t.lat, t.lng]) * ROAD_FACTOR })));
  const seen = new Set<string>();
  return matches.sort((a, b) => a.km - b.km).filter(r => { if (seen.has(r.experience.id)) return false; seen.add(r.experience.id); return true; }).slice(0, limit);
}

type NearMeProps = {
  dock?: boolean;
  trigger?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function NearMe({ dock = false, trigger = true, open: controlledOpen, onOpenChange }: NearMeProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (value: boolean) => {
    if (controlledOpen === undefined) setUncontrolledOpen(value);
    onOpenChange?.(value);
  };
  const [origin, setOrigin] = useState<Origin | null>({ label: "Banjul · choose your location for accurate nearby results", at: [13.45535, -16.575646] });
  const [status, setStatus] = useState<string | null>(null);
  const results = useMemo(() => origin ? nearestPlaces(origin.at) : [], [origin]);
  const nearbyActivities = useMemo(() => origin ? nearestExperiences(origin.at) : [], [origin]);
  const locate = () => {
    if (!("geolocation" in navigator)) { setStatus("Location is not available on this device. Choose where you are instead."); return; }
    setStatus("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      pos => { setOrigin({ label: "Your current location", at: [pos.coords.latitude, pos.coords.longitude] }); setStatus(null); },
      () => setStatus("We couldn't get your location. Allow location access or choose where you are."),
      { enableHighAccuracy: true, timeout: 10000 });
  };
  return <>
    {trigger && <button type="button" aria-label="What's near me" className={dock ? "near-me-dock-btn" : "near-me-btn"} onClick={() => setOpen(true)}><LocateFixed aria-hidden />{!dock && "What's near me"}</button>}
    {open && <div className="near-me-overlay" role="dialog" aria-modal="true" aria-label="What's near me" onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="near-me-panel">
        <header className="near-me-head">
          <div><p>NaTAA Gambia</p><h2 className="font-display">What's near me</h2></div>
          <button type="button" aria-label="Close" onClick={() => setOpen(false)}><X /></button>
        </header>
        <div className="near-me-controls">
          <button type="button" className="near-me-gps" onClick={locate}><Navigation aria-hidden />Use my current location</button>
          <label className="near-me-pick"><MapPin aria-hidden /><span className="sr-only">Or choose where you are</span>
            <select value="" onChange={e => { const t = towns.find(x => x.slug === e.target.value); if (t) { setOrigin({ label: t.name, at: [t.lat, t.lng] }); setStatus(null); } }}>
              <option value="">Or choose where you are…</option>
              {towns.map(t => <option key={t.slug} value={t.slug}>{t.name}</option>)}
            </select>
          </label>
        </div>
        {status && <p className="near-me-status" role="status">{status}</p>}
        {origin && <>
          <p className="near-me-from">Closest to <strong>{origin.label}</strong> · nearest first · distances and times are estimates</p>
          <ol className="near-me-list">
            {results.map(r => <li key={r.site.key}>
              <div className="near-me-card" onClick={() => setOpen(false)}><SiteCard site={r.site} label={r.site.categoryLabel ?? primaryType(r.site, tourismSites)} /></div>
                <span className="near-me-body">
                  <span className="near-me-metrics">
                    <span><RouteIcon aria-hidden />{r.km < 1 ? `${Math.round(r.km * 1000)} m` : `${r.km.toFixed(1)} km`}</span>
                    <span><Car aria-hidden />{fmtTime(r.drive)}</span>
                    {r.km <= 5 && <span><Footprints aria-hidden />{fmtTime(r.walk)}</span>}
                  </span>
                </span>
              <a className="near-me-dir" href={`https://www.google.com/maps/dir/?api=1&origin=${origin.at[0]},${origin.at[1]}&destination=${r.lat},${r.lng}`} target="_blank" rel="noopener noreferrer">Directions</a>
            </li>)}
          </ol>
          <h3 className="near-me-from">Experiences nearby · approximate town locations</h3>
          <ol className="near-me-list">{nearbyActivities.map(r => <li key={r.experience.id}><Link to="/experience/$id" params={{ id: r.experience.id.toLowerCase() }} className="near-me-item" onClick={() => setOpen(false)}><span className="near-me-body"><strong>{r.experience.title}</strong><small>{r.town.name} · about {r.km.toFixed(1)} km to the town; confirm the activity meeting point</small></span></Link><a className="near-me-dir" href={`https://www.google.com/maps/dir/?api=1&origin=${origin?.at[0]},${origin?.at[1]}&destination=${r.town.lat},${r.town.lng}`} target="_blank" rel="noopener noreferrer">Town directions</a></li>)}</ol>
        </>}
      </div>
    </div>}
  </>;
}
