import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker, MarkerClusterGroup } from "leaflet";
import { Earth, Globe2, Maximize2, Minus, Plus } from "lucide-react";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import { gambiaBounds, placeWhere, type MapPlace } from "@/lib/tourism-map";
import { gentleMapGestures } from "@/lib/map-gestures";
import { allThemes, themeLook } from "@/lib/themes";

type Props = {
  places: MapPlace[];
  selected?: string | undefined;
  me?: [number, number] | null;
  status: string;
  /** Changes on every list tap, so tapping the same place again reopens its card. */
  focus: number;
  onSelect: (key: string) => void;
  onOpen: (key: string) => void;
};

const calm = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Theme numbers come from the theme file; anything else falls back to the brand pin. */
const pinColour = (num: number) => Number.isInteger(num) && num >= 1 && num <= 27 ? `var(--travel-theme-${num})` : "var(--brand-green)";

/** Popups are built as DOM nodes so place names and photo addresses are never parsed as markup. */
function popupFor(place: MapPlace, open: (key: string) => void) {
  const el = (tag: string, cls: string, text?: string) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const box = el("div", "tmap-pop");
  if (place.thumb?.startsWith("https://") || place.thumb?.startsWith("/")) {
    const img = document.createElement("img");
    img.src = place.thumb;
    img.alt = "";
    img.loading = "lazy";
    img.addEventListener("error", () => img.remove());
    box.append(img);
  }
  const body = el("div", "tmap-pop-body");
  const cat = el("p", "tmap-pop-cat", place.themeName);
  cat.style.setProperty("--pin", pinColour(place.themeNum));
  const link = el("a", "tmap-pop-link", "Explore Place") as HTMLAnchorElement;
  link.href = `/sites/${encodeURIComponent(place.site.key)}`;
  link.addEventListener("click", event => { event.preventDefault(); open(place.site.key); });
  body.append(cat, el("h3", "tmap-pop-name", place.site.title), el("p", "tmap-pop-where", placeWhere(place)), el("p", "tmap-pop-tier", `NaTAA ${place.site.classification}`), link);
  box.append(body);
  return box;
}

/** Leaflet and its clustering plugin are browser-only, so they load inside the effect. */
export function TourismMap({ places, selected, me, status, focus, onSelect, onOpen }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<MarkerClusterGroup | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const icons = useRef<Record<number, string>>({});
  const markers = useRef(new Map<string, Marker>());
  const meLayer = useRef<import("leaflet").CircleMarker | null>(null);
  const gestures = useRef<(() => void) | null>(null);
  const pick = useRef(onSelect);
  const open = useRef(onOpen);
  pick.current = onSelect;
  open.current = onOpen;
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [tilesDown, setTilesDown] = useState(false);

  function showWorld() {
    map.current?.closePopup();
    map.current?.setView([18, 0], 2, { animate: !calm() });
  }

  function showCountry() {
    map.current?.closePopup();
    map.current?.fitBounds(gambiaBounds, { animate: !calm() });
  }

  function fitPlaces() {
    const m = map.current;
    if (!m) return;
    m.closePopup();
    const [only] = places;
    if (!only) return showCountry();
    if (places.length === 1) return void m.setView([only.lat, only.lng], 12, { animate: !calm() });
    m.fitBounds(places.map(place => [place.lat, place.lng] as [number, number]), { padding: [42, 42], maxZoom: 11, animate: !calm() });
  }

  function draw() {
    const lf = L.current, g = layer.current;
    if (!lf || !g) return;
    g.clearLayers();
    markers.current.clear();
    const batch: Marker[] = [];
    for (const place of places) {
      const marker = lf.marker([place.lat, place.lng], {
        title: place.site.title,
        icon: lf.divIcon({
          className: "tmap-pin-wrap",
          html: `<span class="tmap-pin" style="--pin:${pinColour(place.themeNum)}"><i>${icons.current[place.themeNum] ?? ""}</i></span>`,
          iconSize: [38, 38],
          iconAnchor: [19, 40],
          popupAnchor: [0, -38],
        }),
      }).bindPopup(() => popupFor(place, key => open.current(key)), { minWidth: 235, maxWidth: 235, autoPanPadding: [24, 24] })
        .on("click", () => pick.current(place.site.key));
      markers.current.set(place.site.key, marker);
      batch.push(marker);
    }
    g.addLayers(batch);
  }

  function showSelected() {
    const marker = selected ? markers.current.get(selected) : undefined;
    const g = layer.current;
    if (!marker || !g) return;
    g.zoomToShowLayer(marker, () => marker.openPopup());
  }

  useEffect(() => {
    let off = false;
    void (async () => {
      try {
        const mod = await import("leaflet");
        const lf = mod.default ?? mod;
        // This legacy plugin reads Leaflet's browser global while it is being evaluated.
        Object.assign(globalThis, { L: lf });
        await import("leaflet.markercluster");
        const { renderToStaticMarkup } = await import("react-dom/server");
        if (off || !box.current || map.current) return;
        for (const theme of allThemes) {
          const Icon = themeLook(theme).icon;
          icons.current[theme.num] = renderToStaticMarkup(<Icon aria-hidden="true" />);
        }
        L.current = lf;
        map.current = lf.map(box.current, { scrollWheelZoom: false, zoomControl: false, minZoom: 2, maxZoom: 18, worldCopyJump: true, maxBounds: [[-85, -540], [85, 540]], maxBoundsViscosity: 1, zoomSnap: 0.5, wheelPxPerZoomLevel: 100 }).fitBounds(gambiaBounds);
        gestures.current = gentleMapGestures(map.current);
        lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors' })
          .on("tileerror", () => setTilesDown(true)).on("tileload", () => setTilesDown(false)).addTo(map.current);
        layer.current = lf.markerClusterGroup({
          showCoverageOnHover: false,
          spiderfyOnMaxZoom: true,
          disableClusteringAtZoom: 13,
          maxClusterRadius: 44,
          iconCreateFunction: cluster => lf.divIcon({ html: `<span>${cluster.getChildCount()}</span>`, className: "tmap-cluster", iconSize: [42, 42] }),
        }).addTo(map.current);
        draw();
        if (selected && markers.current.has(selected)) showSelected();
        else if (places.length === 0 || !selected) showCountry();
        else fitPlaces();
        setState("ready");
      } catch {
        if (!off) setState("failed");
      }
    })();
    return () => { off = true; gestures.current?.(); gestures.current = null; map.current?.remove(); map.current = null; layer.current = null; L.current = null; markers.current.clear(); meLayer.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { draw(); fitPlaces(); }, [places]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { showSelected(); }, [selected, focus]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const lf = L.current, m = map.current;
    meLayer.current?.remove();
    meLayer.current = null;
    if (!lf || !m || !me) return;
    meLayer.current = lf.circleMarker(me, { radius: 9, color: "#fff", weight: 3, fillColor: "#c0392b", fillOpacity: 1 }).bindTooltip("You are here").addTo(m);
    m.setView(me, 11, { animate: !calm() });
  }, [me]);

  return <div className="tmap-map-wrap">
    <div ref={box} className="tmap-canvas" role="region" aria-label="Map of tourism sites in The Gambia" />
    {state === "loading" && <p className="tmap-overlay">Loading interactive map…</p>}
    {state === "failed" && <p className="tmap-overlay" role="alert">Map unavailable. Browse registered places using the list.</p>}
    {state === "ready" && tilesDown && <p className="tmap-tiles-note" role="status">The background map is not loading right now. Pins and the place list still work.</p>}
    <p className="tmap-status" role="status" aria-live="polite">{status}</p>
    <div className="tmap-zoom-controls" aria-label="Map zoom controls">
      <button type="button" aria-label="Zoom in" onClick={() => map.current?.zoomIn()}><Plus /></button>
      <button type="button" aria-label="Zoom out" onClick={() => map.current?.zoomOut()}><Minus /></button>
    </div>
    <div className="tmap-view-controls">
      <button type="button" onClick={fitPlaces}><Maximize2 aria-hidden="true" />Fit Map</button>
      <button type="button" onClick={showCountry}><Globe2 aria-hidden="true" />The Gambia</button>
      <button type="button" onClick={showWorld}><Earth aria-hidden="true" />World</button>
    </div>
  </div>;
}
