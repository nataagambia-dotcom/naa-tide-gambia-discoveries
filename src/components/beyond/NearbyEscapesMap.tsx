import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { escapeDestinations, escapeMapLink } from "@/lib/nearby-escapes";
import type { BeyondPhoto } from "@/lib/beyond";
import { gentleMapGestures } from "@/lib/map-gestures";

export default function NearbyEscapesMap({ ids, photos }: { ids: string[]; photos: Record<string, BeyondPhoto> }) {
  const element = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then(({ default: L }) => {
      if (cancelled || !element.current) return;
      const instance = L.map(element.current, { scrollWheelZoom: false });
      map.current = instance;
      const releaseGestures = gentleMapGestures(instance);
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
        const photo = photos[id];
        const ours = document.createElement("a");
        ours.href = `#${id}`;
        ours.className = "escape-popup-ours";
        ours.textContent = "Read about it on this page";
        ours.addEventListener("click", () => instance.closePopup());
        popup.className = "escape-popup";
        if (photo) {
          const img = document.createElement("img");
          img.src = photo.url; img.alt = photo.alt; img.width = 240; img.height = 150;
          const credit = document.createElement("a");
          credit.href = photo.source; credit.target = "_blank"; credit.rel = "noopener noreferrer";
          credit.className = "escape-popup-credit"; credit.textContent = photo.credit;
          popup.append(img, credit);
        }
        popup.append(title, description, ours, link);
        const pin = document.createElement("span");
        pin.className = "escape-photo-pin";
        if (photo) { const thumb = document.createElement("img"); thumb.src = photo.url; thumb.alt = ""; pin.append(thumb); }
        const label = document.createElement("small"); label.textContent = d.name; pin.append(label);
        L.marker(position, { icon: L.divIcon({ className: "escape-pin-photo", html: pin.outerHTML, iconSize: [56, 56], iconAnchor: [28, 56], popupAnchor: [0, -54] }), title: d.name }).addTo(instance).bindPopup(popup, { maxWidth: 260 });
      });
      if (bounds.isValid()) instance.fitBounds(bounds.pad(0.15), { maxZoom: 10 });
      const observer = new ResizeObserver(() => instance.invalidateSize());
      observer.observe(element.current);
      instance.on("unload", () => { observer.disconnect(); releaseGestures(); });
    });
    return () => { cancelled = true; map.current?.remove(); map.current = null; };
  }, [ids, photos]);
  return <div ref={element} className="escape-map" role="region" aria-label="Nearby Escapes destination map" />;
}