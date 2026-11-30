import { useEffect, useRef } from "react";
import type { LayerGroup, Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapPlace } from "@/lib/tourism-map";

const tierColor: Record<string, string> = { Gold: "#c99a1e", Platinum: "#8a94a6", Diamond: "#2b8fc4" };

type Props = { places: MapPlace[]; selected?: string | undefined; me?: [number, number] | null; onSelect: (key: string) => void };

/** Leaflet is browser-only, so it is imported inside the effect. */
export function TourismMap({ places, selected, me, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const pick = useRef(onSelect);
  pick.current = onSelect;

  useEffect(() => {
    let off = false;
    import("leaflet").then(mod => {
      if (off || !box.current || map.current) return;
      L.current = mod.default ?? mod;
      map.current = L.current.map(box.current, { scrollWheelZoom: true }).setView([13.45, -15.5], 8);
      L.current.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map.current);
      layer.current = L.current.layerGroup().addTo(map.current);
      draw();
    });
    return () => { off = true; map.current?.remove(); map.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const lf = L.current, m = map.current, g = layer.current;
    if (!lf || !m || !g) return;
    g.clearLayers();
    for (const p of places) {
      const on = p.site.key === selected;
      lf.circleMarker([p.lat, p.lng], { radius: on ? 11 : p.site.classification === "Diamond" ? 8 : 6, color: on ? "#111" : "#fff", weight: on ? 3 : 1.5, fillColor: tierColor[p.site.classification] ?? "#c0392b", fillOpacity: 0.95 })
        .bindTooltip(`${p.site.title} · ${p.site.classification}`)
        .on("click", () => pick.current(p.site.key))
        .addTo(g);
    }
    if (me) lf.circleMarker(me, { radius: 9, color: "#fff", weight: 3, fillColor: "#c0392b", fillOpacity: 1 }).bindTooltip("You are here").addTo(g);
  }

  useEffect(() => { draw(); }, [places, selected, me]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const m = map.current, p = places.find(x => x.site.key === selected);
    if (m && p) m.flyTo([p.lat, p.lng], Math.max(m.getZoom(), 12), { duration: 0.6 });
  }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (me && map.current) map.current.flyTo(me, 11, { duration: 0.6 }); }, [me]);

  return <div ref={box} className="tmap-canvas" role="region" aria-label="Map of tourism sites in The Gambia" />;
}
