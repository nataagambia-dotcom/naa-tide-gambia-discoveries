import { useEffect, useRef } from "react";
import type { GeoJsonObject } from "geojson";
import type { GeoJSON as GeoJSONLayer, Map as LeafletMap, Marker, CircleMarker, Polyline } from "leaflet";
import "leaflet/dist/leaflet.css";
import geography from "@/data/discover-geo.json";
import type { Town } from "@/lib/discover";

type Props = {
  towns: Town[];
  active: string | null;
  selected: string | null;
  region: string | null;
  onHover: (slug: string | null) => void;
  onChoose: (slug: string) => void;
};

/** Browser-only illustrated atlas using sourced country and settlement polygons. */
export default function DiscoverLeafletMap({ towns, active, selected, region, onHover, onChoose }: Props) {
  const element = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const townLayers = useRef(new Map<string, GeoJSONLayer>());
  const regionLayers = useRef(new Map<string, GeoJSONLayer>());
  const markers = useRef(new Map<string, Marker>());
  const dots = useRef(new Map<string, CircleMarker>());
  const leaders = useRef(new Map<string, Polyline>());
  const callbacks = useRef({ onHover, onChoose });
  callbacks.current = { onHover, onChoose };

  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then(({ default: L }) => {
      if (cancelled || !element.current || map.current) return;
      const instance = L.map(element.current, { scrollWheelZoom: false, minZoom: 7, maxZoom: 16, zoomControl: true, zoomSnap: 0.1 });
      map.current = instance;
      instance.fitBounds([[13.82, -16.86], [13.0, -13.77]], { padding: [60, 100] });
      const style = getComputedStyle(document.documentElement);
      const purple = style.getPropertyValue("--atlas-purple").trim();
      const land = style.getPropertyValue("--atlas-land").trim();
      const green = style.getPropertyValue("--atlas-green").trim();
      instance.attributionControl.addAttribution('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · <a href="https://www.geoboundaries.org/">geoBoundaries</a>');
      const country = L.featureGroup().addTo(instance);
      for (const item of geography.regions) {
        const layer = L.geoJSON(item.geometry as GeoJsonObject, {
          interactive: false,
          style: { color: purple, weight: 1.5, fillColor: land, fillOpacity: 1 },
        }).addTo(country);
        regionLayers.current.set(item.slug, layer);
      }
      for (const item of geography.towns) {
        if (!item.geometry) continue;
        const layer = L.geoJSON(item.geometry as GeoJsonObject, {
          interactive: false,
          style: { color: green, weight: 0, fillColor: green, fillOpacity: 0 },
        }).addTo(instance);
        townLayers.current.set(item.slug, layer);
      }
      for (const town of towns) {
        const label = document.createElement("span");
        label.className = "dg-atlas-city-label";
        label.textContent = town.name;
        const marker = L.marker([town.lat, town.lng], {
          icon: L.divIcon({ className: "dg-atlas-label-icon", html: label.outerHTML, iconSize: [112, 30], iconAnchor: [56, 15] }),
          keyboard: true,
          riseOnHover: true,
          title: `${town.name}: ${town.sites.length} places`,
          alt: `Show ${town.name} on the map`,
        }).addTo(instance);
        const dot = L.circleMarker([town.lat, town.lng], { radius: 3, color: purple, fillColor: purple, fillOpacity: 1, weight: 1, interactive: false }).addTo(instance);
        const line = L.polyline([], { color: purple, weight: 1, opacity: 0.5, interactive: false }).addTo(instance);
        marker.on("mouseover", () => callbacks.current.onHover(town.slug));
        marker.on("mouseout", () => callbacks.current.onHover(null));
        marker.on("click", () => callbacks.current.onChoose(town.slug));
        markers.current.set(town.slug, marker);
        dots.current.set(town.slug, dot);
        leaders.current.set(town.slug, line);
      }
      // Lay names out independently from their true positions. Leader lines retain
      // geographical accuracy while keeping every name visible at country zoom.
      const layoutLabels = () => {
        const size = instance.getSize();
        const slots: { x: number; y: number }[] = [];
        const columns = Math.max(2, Math.floor((size.x - 28) / 116));
        const spacing = (size.x - 132) / Math.max(1, columns - 1);
        const countryBounds = country.getBounds();
        const north = instance.latLngToContainerPoint(countryBounds.getNorthWest());
        const south = instance.latLngToContainerPoint(countryBounds.getSouthEast());
        const overview = instance.getZoom() < 10;
        for (let y = 86; y < size.y - 30; y += 34) {
          for (let col = 0; col < columns; col++) {
            const x = 66 + col * spacing;
            if (overview && y > north.y - 24 && y < south.y + 24) continue;
            slots.push({ x, y });
          }
        }
        // Coastal towns are closest together: place these first, without merging them.
        const ordered = [...towns].sort((a, b) => a.lng - b.lng);
        for (const town of ordered) {
          const anchor = instance.latLngToContainerPoint([town.lat, town.lng]);
          const marker = markers.current.get(town.slug);
          const leader = leaders.current.get(town.slug);
          if (!marker || !leader) continue;
          const visible = anchor.x >= 0 && anchor.x <= size.x && anchor.y >= 0 && anchor.y <= size.y;
          marker.setOpacity(visible ? 1 : 0);
          if (!visible) { leader.setLatLngs([]); continue; }
          let best = -1;
          let distance = Infinity;
          slots.forEach((slot, index) => {
            const score = (slot.x - anchor.x) ** 2 + (slot.y - anchor.y) ** 2;
            if (score < distance) { best = index; distance = score; }
          });
          const slot = slots[best];
          if (!slot) continue;
          slots.splice(best, 1);
          const labelPosition = instance.containerPointToLatLng([slot.x, slot.y]);
          marker.setLatLng(labelPosition);
          leader.setLatLngs([[town.lat, town.lng], labelPosition]);
        }
      };
      instance.on("moveend zoomend resize", layoutLabels);
      instance.fitBounds(country.getBounds(), { padding: [35, 85] });
      layoutLabels();
      const observer = new ResizeObserver(() => instance.invalidateSize());
      observer.observe(element.current);
      instance.on("unload", () => observer.disconnect());
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      townLayers.current.clear();
      regionLayers.current.clear();
      markers.current.clear();
      dots.current.clear();
      leaders.current.clear();
    };
    // The map is created once; callbacks and visual state update below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const green = style.getPropertyValue("--atlas-green").trim();
    const purple = style.getPropertyValue("--atlas-purple").trim();
    const land = style.getPropertyValue("--atlas-land").trim();
    for (const [slug, layer] of townLayers.current) {
      const on = slug === active;
      layer.setStyle({ color: green, weight: on ? 3 : 0, fillColor: green, fillOpacity: on ? 0.8 : 0 });
      if (on) layer.bringToFront();
    }
    for (const [slug, layer] of regionLayers.current) {
      const on = slug === region;
      layer.setStyle({ color: on ? green : purple, weight: on ? 2 : 1.5, fillColor: on ? green : land, fillOpacity: 1 });
    }
    for (const [slug, marker] of markers.current) {
      const on = slug === active;
      marker.getElement()?.classList.toggle("is-active", on);
      dots.current.get(slug)?.setStyle({ color: on ? green : purple, fillColor: on ? green : purple });
      leaders.current.get(slug)?.setStyle({ color: on ? green : purple, weight: on ? 2 : 1, opacity: on ? 1 : 0.5 });
    }
  }, [active, region, towns]);

  useEffect(() => {
    const instance = map.current;
    const town = towns.find(item => item.slug === selected);
    if (!instance || !town) return;
    const outline = townLayers.current.get(town.slug);
    if (outline && outline.getBounds().isValid()) instance.flyToBounds(outline.getBounds().pad(0.5), { maxZoom: 12, duration: 0.6 });
    else instance.flyTo([town.lat, town.lng], 11, { duration: 0.6 });
  }, [selected, towns]);

  return <div ref={element} className="dg-leaflet-map" role="region" aria-label="Interactive illustrated map of The Gambia’s towns and cities" />;
}
