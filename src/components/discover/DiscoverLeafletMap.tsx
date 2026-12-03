/// <reference types="leaflet.markercluster" />
import { useEffect, useRef } from "react";
import type { GeoJsonObject } from "geojson";
import type { GeoJSON as GeoJSONLayer, Map as LeafletMap, Marker, MarkerCluster, MarkerClusterGroup } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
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

/** Browser-only Leaflet view: real town positions and sourced settlement/district geometry. */
export default function DiscoverLeafletMap({ towns, active, selected, region, onHover, onChoose }: Props) {
  const element = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const townLayers = useRef(new Map<string, GeoJSONLayer>());
  const regionLayers = useRef(new Map<string, GeoJSONLayer>());
  const markers = useRef(new Map<string, Marker>());
  const cluster = useRef<MarkerClusterGroup | null>(null);
  const callbacks = useRef({ onHover, onChoose });
  callbacks.current = { onHover, onChoose };

  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then(async ({ default: L }) => {
      await import("leaflet.markercluster");
      if (cancelled || !element.current || map.current) return;
      const instance = L.map(element.current, { scrollWheelZoom: true, minZoom: 7, maxZoom: 16, zoomControl: true });
      map.current = instance;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(instance);
      instance.fitBounds([[13.82, -16.86], [13.0, -13.77]], { padding: [18, 18] });
      cluster.current = L.markerClusterGroup({
        maxClusterRadius: 38,
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        zoomToBoundsOnClick: true,
        iconCreateFunction: (group: MarkerCluster) => L.divIcon({
          className: "dg-town-cluster-icon",
          html: `<span class="dg-town-cluster">${group.getChildCount()}</span>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        }),
      });
      instance.addLayer(cluster.current);
      const style = getComputedStyle(document.documentElement);
      const green = style.getPropertyValue("--brand-green").trim();
      const card = style.getPropertyValue("--card").trim();

      for (const item of geography.regions) {
        const layer = L.geoJSON(item.geometry as GeoJsonObject, {
          interactive: false,
          style: { color: green, weight: 2, fillColor: green, fillOpacity: 0 },
        }).addTo(instance);
        regionLayers.current.set(item.slug, layer);
      }
      for (const item of geography.towns) {
        if (!item.geometry) continue;
        const layer = L.geoJSON(item.geometry as GeoJsonObject, {
          interactive: false,
          style: { color: card, weight: 3, fillColor: green, fillOpacity: 0 },
        }).addTo(instance);
        townLayers.current.set(item.slug, layer);
      }
      for (const town of towns) {
        const photo = town.photos[0];
        const pin = document.createElement("span");
        pin.className = "dg-town-photo-marker";
        if (photo) {
          const image = document.createElement("img");
          image.src = photo.url;
          image.alt = "";
          image.loading = "lazy";
          image.referrerPolicy = "no-referrer";
          pin.append(image);
        } else pin.classList.add("is-empty");
        const marker = L.marker([town.lat, town.lng], {
          icon: L.divIcon({ className: "dg-leaflet-icon", html: pin.outerHTML, iconSize: [42, 42], iconAnchor: [21, 21] }),
          keyboard: true,
          riseOnHover: true,
          title: `${town.name}: ${town.sites.length} places`,
          alt: `Show ${town.name} on the map`,
        });
        marker.bindTooltip(town.name, { direction: "top", offset: [0, -22], className: "dg-map-tooltip" });
        marker.on("mouseover", () => callbacks.current.onHover(town.slug));
        marker.on("mouseout", () => callbacks.current.onHover(null));
        marker.on("click", () => callbacks.current.onChoose(town.slug));
        markers.current.set(town.slug, marker);
        cluster.current?.addLayer(marker);
      }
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
      cluster.current = null;
    };
    // The map is created once; callbacks and visual state are updated in the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const green = style.getPropertyValue("--brand-green").trim();
    const card = style.getPropertyValue("--card").trim();
    for (const [slug, layer] of townLayers.current) {
      const on = slug === active;
      layer.setStyle({ color: on ? card : green, weight: on ? 3 : 0, fillColor: green, fillOpacity: on ? 0.68 : 0 });
    }
    for (const [slug, layer] of regionLayers.current) {
      const on = slug === region;
      layer.setStyle({ color: green, weight: on ? 3 : 0, fillColor: green, fillOpacity: on ? 0.38 : 0 });
    }
    for (const [slug, marker] of markers.current) marker.getElement()?.classList.toggle("is-active", slug === active);
  }, [active, region, towns]);

  useEffect(() => {
    const instance = map.current;
    const town = towns.find(item => item.slug === selected);
    if (!instance || !town) return;
    const outline = townLayers.current.get(town.slug);
    if (outline) {
      const bounds = outline.getBounds();
      if (bounds.isValid()) instance.flyToBounds(bounds.pad(0.35), { maxZoom: 13, duration: 0.6 });
      else instance.flyTo([town.lat, town.lng], 11, { duration: 0.6 });
    } else instance.flyTo([town.lat, town.lng], 11, { duration: 0.6 });
  }, [selected, towns]);

  return <div ref={element} className="dg-leaflet-map" role="region" aria-label="Accurate interactive map of The Gambia’s towns and cities" />;
}
