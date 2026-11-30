import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { escapeDestinations, escapeMapLink } from "@/lib/nearby-escapes";

export default function NearbyEscapesMap({ ids }: { ids: string[] }) {
  const element = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then(({ default: L }) => {
      if (cancelled || !element.current) return;
      const instance = L.map(element.current, { scrollWheelZoom: false });
      map.current = instance;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap contributors" }).addTo(instance);
      const bounds = L.latLngBounds([]);
      ids.forEach(id => {
        const d = escapeDestinations[id];
        if (!d) return;
        const position = L.latLng(d.lat, d.lng);
        bounds.extend(position);
        const popup = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = d.name;
        const description = document.createElement("p");
        description.textContent = d.summary;
        const link = document.createElement("a");
        link.href = escapeMapLink(id) ?? "https://www.google.com/maps";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open in Google Maps";
        popup.append(title, description, link);
        L.marker(position, { icon: L.divIcon({ className: "escape-pin", html: '<span aria-hidden="true"></span>', iconSize: [20, 20], iconAnchor: [10, 10] }), title: d.name }).addTo(instance).bindPopup(popup);
      });
      if (bounds.isValid()) instance.fitBounds(bounds.pad(0.15), { maxZoom: 10 });
      const observer = new ResizeObserver(() => instance.invalidateSize());
      observer.observe(element.current);
      instance.on("unload", () => observer.disconnect());
    });
    return () => { cancelled = true; map.current?.remove(); map.current = null; };
  }, [ids]);
  return <div ref={element} className="escape-map" role="region" aria-label="Nearby Escapes destination map" />;
}