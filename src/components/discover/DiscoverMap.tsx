import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Town } from "@/lib/discover";

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Big blue-toned map of The Gambia with photo pills per town (Leaflet is browser-only). */
export function DiscoverMap({ towns, onSelect }: { towns: Town[]; onSelect: (slug: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const pick = useRef(onSelect);
  pick.current = onSelect;

  useEffect(() => {
    let off = false;
    import("leaflet").then(mod => {
      if (off || !box.current || map.current) return;
      const L = mod.default ?? mod;
      const m = L.map(box.current, { scrollWheelZoom: false, zoomSnap: 0.25 });
      map.current = m;
      m.fitBounds([[13.05, -16.85], [13.85, -13.8]]);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap contributors" }).addTo(m);
      for (const t of towns) {
        const photo = t.photos[0]?.url;
        const html = `<button type="button" class="dmap-pill" aria-label="${esc(t.name)}">${photo ? `<img src="${esc(photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" />` : ""}<span>${esc(t.name)}</span></button>`;
        L.marker([t.lat, t.lng], { icon: L.divIcon({ html, className: "dmap-icon", iconSize: [0, 0] }), riseOnHover: true })
          .on("click", () => pick.current(t.slug)).addTo(m);
      }
    });
    return () => { off = true; map.current?.remove(); map.current = null; };
  }, [towns]);

  return <div ref={box} className="dmap-canvas" role="region" aria-label="Interactive map of towns and cities in The Gambia" />;
}
