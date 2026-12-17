import { useEffect, useRef } from "react";
import type { LayerGroup, Map as LeafletMap } from "leaflet";
import { Minus, MousePointer2, Plus, RotateCcw } from "lucide-react";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import type { MapPlace } from "@/lib/tourism-map";
import { gentleMapGestures } from "@/lib/map-gestures";

const tierColor: Record<string, string> = { Gold: "#c99a1e", Platinum: "#8a94a6", Diamond: "#2b8fc4" };

type Props = { places: MapPlace[]; selected?: string | undefined; me?: [number, number] | null; onSelect: (key: string) => void };

/** Leaflet and its clustering plugin are browser-only, so they load inside the effect. */
export function TourismMap({ places, selected, me, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const gestures = useRef<(() => void) | null>(null);
  const pick = useRef(onSelect);
  pick.current = onSelect;

  function fitPlaces() {
    const m = map.current;
    if (!m || !places.length) return;
    if (places.length === 1) {
      const place = places[0];
      if (!place) return;
      m.flyTo([place.lat, place.lng], 11, { duration: 0.5 });
      return;
    }
    m.fitBounds(places.map(place => [place.lat, place.lng] as [number, number]), { padding: [42, 42], maxZoom: 10, animate: true });
  }

  function draw() {
    const lf = L.current, g = layer.current;
    if (!lf || !g) return;
    g.clearLayers();
    for (const place of places) {
      const on = place.site.key === selected;
      const marker = lf.circleMarker([place.lat, place.lng], {
        radius: on ? 11 : place.site.classification === "Diamond" ? 8 : 6,
        color: on ? "#17213b" : "#fff",
        weight: on ? 3 : 1.5,
        fillColor: tierColor[place.site.classification] ?? "#c0392b",
        fillOpacity: 0.96,
      }).bindTooltip(`${place.site.title} · ${place.site.classification}`, { direction: "top", offset: [0, -6] })
        .on("click", () => pick.current(place.site.key))
        .addTo(g);
      if (on) marker.bringToFront();
    }
    if (me) lf.circleMarker(me, { radius: 9, color: "#fff", weight: 3, fillColor: "#c0392b", fillOpacity: 1 }).bindTooltip("You are here").addTo(g);
  }

  useEffect(() => {
    let off = false;
    void (async () => {
      const mod = await import("leaflet");
      const lf = mod.default ?? mod;
      // This legacy plugin reads Leaflet's browser global while it is being evaluated.
      Object.assign(globalThis, { L: lf });
      await import("leaflet.markercluster");
      if (off || !box.current || map.current) return;
      L.current = lf;
      map.current = lf.map(box.current, {
        scrollWheelZoom: false,
        zoomControl: false,
        preferCanvas: true,
        minZoom: 7,
        maxZoom: 18,
        zoomSnap: 0.5,
        wheelPxPerZoomLevel: 100,
      }).setView([13.45, -15.5], 8);
      gestures.current = gentleMapGestures(map.current);
      lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map.current);
      layer.current = lf.markerClusterGroup({
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        removeOutsideVisibleBounds: true,
        disableClusteringAtZoom: 12,
        maxClusterRadius: 48,
        iconCreateFunction: cluster => lf.divIcon({
          html: `<span>${cluster.getChildCount()}</span>`,
          className: "tmap-cluster",
          iconSize: [42, 42],
        }),
      }).addTo(map.current);
      draw();
      const initial = places.find(place => place.site.key === selected);
      if (initial) map.current.setView([initial.lat, initial.lng], 12);
      else fitPlaces();
    })();
    return () => { off = true; gestures.current?.(); gestures.current = null; map.current?.remove(); map.current = null; layer.current = null; L.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { draw(); fitPlaces(); }, [places]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    draw();
    const m = map.current, place = places.find(item => item.site.key === selected);
    if (m && place) m.flyTo([place.lat, place.lng], Math.max(m.getZoom(), 12), { duration: 0.6 });
  }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    draw();
    if (me && map.current) map.current.flyTo(me, 11, { duration: 0.6 });
  }, [me]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="tmap-map-wrap">
    <div ref={box} className="tmap-canvas" role="region" aria-label="Map of tourism sites in The Gambia" />
    <div className="tmap-zoom-controls" aria-label="Map zoom controls">
      <button type="button" aria-label="Zoom in" onClick={() => map.current?.zoomIn()}><Plus /></button>
      <button type="button" aria-label="Zoom out" onClick={() => map.current?.zoomOut()}><Minus /></button>
      <button type="button" aria-label="Show all filtered places" onClick={fitPlaces}><RotateCcw /></button>
    </div>
    <p className="tmap-map-hint"><MousePointer2 aria-hidden="true" />Drag to explore · Ctrl or ⌘ + scroll to zoom · Tap a cluster</p>
  </div>;
}
