import { distanceKm, mapPlaces, type MapPlace } from "@/lib/tourism-map";

/** Same keyless estimate as What's near me: road km ≈ straight line × 1.3, driving 40 km/h. */
const ROAD_FACTOR = 1.3;
export type RouteStop = MapPlace & { fromStartKm: number; offRouteKm: number; drive: number };

/** Only active mapped sites can supply a starting position; the destination is not a start choice. */
export function routeStartingPlaces(destinationKey: string): MapPlace[] {
  return mapPlaces.filter(place => place.site.key !== destinationKey)
    .sort((a, b) => a.site.title.localeCompare(b.site.title));
}

/** How far either side of the direct line a registered place may sit and still count as "on the way". */
export function corridorKm(lineKm: number) { return Math.min(12, Math.max(3, lineKm * 0.12)); }

/**
 * Registered places between a starting point and a destination place, in travel order.
 * An estimate from the direct line, not a road route: roads and ferry crossings can differ.
 */
export function stopsAlongRoute(origin: [number, number], destinationKey: string): RouteStop[] {
  const destination = mapPlaces.find(place => place.site.key === destinationKey);
  if (!destination) return [];
  const end: [number, number] = [destination.lat, destination.lng];
  const lineKm = distanceKm(origin, end);
  if (lineKm < 0.5) return [];
  const limit = corridorKm(lineKm);
  // Flat local grid in km, accurate enough across a country this small.
  const kmPerLng = 111.32 * Math.cos(((origin[0] + end[0]) / 2) * Math.PI / 180);
  const toXY = (at: [number, number]): [number, number] => [(at[1] - origin[1]) * kmPerLng, (at[0] - origin[0]) * 110.57];
  const [ex, ey] = toXY(end);
  const length = Math.hypot(ex, ey);
  return mapPlaces.flatMap(place => {
    if (place.site.key === destinationKey) return [];
    const [px, py] = toXY([place.lat, place.lng]);
    const along = (px * ex + py * ey) / length;
    const off = Math.abs(px * ey - py * ex) / length;
    if (along <= 0 || along >= length || off > limit) return [];
    const fromStartKm = along * ROAD_FACTOR;
    return [{ ...place, fromStartKm, offRouteKm: off * ROAD_FACTOR, drive: fromStartKm / 40 }];
  }).sort((a, b) => a.fromStartKm - b.fromStartKm);
}

/** Up to `count` stops spaced evenly through the journey, still in travel order, so a long route is not all near the start. */
export function spreadStops<T>(stops: T[], count: number): T[] {
  if (count >= stops.length) return stops;
  if (count <= 1) return stops.slice(0, Math.max(0, count));
  return Array.from({ length: count }, (_, i) => stops[Math.round(i * (stops.length - 1) / (count - 1))]!);
}

/** Google Maps accepts a limited number of waypoints, so the link carries only the stops it names. */
export const MAX_MAP_STOPS = 8;
export function routeMapUrl(origin: [number, number], destination: string, stops: RouteStop[]) {
  const waypoints = spreadStops(stops, MAX_MAP_STOPS).map(stop => `${stop.lat},${stop.lng}`).join("|");
  return `https://www.google.com/maps/dir/?api=1&origin=${origin[0]},${origin[1]}&destination=${encodeURIComponent(destination)}${waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : ""}`;
}
