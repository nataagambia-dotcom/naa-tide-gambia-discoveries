import { describe, expect, it } from "vitest";
import { corridorKm, MAX_MAP_STOPS, routeMapUrl, routeStartingPlaces, spreadStops, stopsAlongRoute } from "@/lib/route-stops";
import { mapPlaces } from "@/lib/tourism-map";
import { tourismSites } from "@/lib/tourism";

const kololi: [number, number] = [13.4404292, -16.7155661];
// A mapped place far up-river, so the route from the coast passes many registered places.
const farEast = [...mapPlaces].sort((a, b) => b.lng - a.lng)[0]!;

describe("Stops along the way", () => {
  it("offers registered mapped sites as starts, excluding the destination", () => {
    const choices = routeStartingPlaces(farEast.site.key);
    expect(choices.length).toBe(mapPlaces.length - 1);
    expect(choices.some(place => place.site.key === farEast.site.key)).toBe(false);
    for (const choice of choices) expect(tourismSites.some(site => site.key === choice.site.key)).toBe(true);
    expect(choices.map(place => place.site.title)).toEqual(choices.map(place => place.site.title).sort((a, b) => a.localeCompare(b)));
  });
  it("uses a visited site's position to find stops without repeating either endpoint", () => {
    const start = routeStartingPlaces(farEast.site.key).find(place => place.site.title.includes("Kachikally"))!;
    expect(start).toBeDefined();
    const stops = stopsAlongRoute([start.lat, start.lng], farEast.site.key);
    expect(stops.length).toBeGreaterThan(0);
    expect(stops.some(stop => stop.site.key === start.site.key || stop.site.key === farEast.site.key)).toBe(false);
  });
  it("lists only registered places, never the destination itself", () => {
    const stops = stopsAlongRoute(kololi, farEast.site.key);
    expect(stops.length).toBeGreaterThan(0);
    for (const stop of stops) {
      expect(stop.site.key).not.toBe(farEast.site.key);
      expect(tourismSites.some(site => site.key === stop.site.key)).toBe(true);
    }
  });
  it("orders stops in the order a traveller passes them", () => {
    const stops = stopsAlongRoute(kololi, farEast.site.key);
    for (let i = 1; i < stops.length; i++) expect(stops[i]!.fromStartKm).toBeGreaterThanOrEqual(stops[i - 1]!.fromStartKm);
  });
  it("keeps every stop between start and destination and close to the route", () => {
    const stops = stopsAlongRoute(kololi, farEast.site.key);
    const limit = corridorKm(250) * 1.3;
    for (const stop of stops) {
      expect(stop.lng).toBeGreaterThan(kololi[1]);
      expect(stop.lng).toBeLessThan(farEast.lng);
      expect(stop.offRouteKm).toBeLessThanOrEqual(limit + 0.01);
      expect(stop.drive).toBeCloseTo(stop.fromStartKm / 40);
    }
  });
  it("shows nothing when the start is the place itself or the place has no map point", () => {
    expect(stopsAlongRoute([farEast.lat, farEast.lng], farEast.site.key)).toEqual([]);
    expect(stopsAlongRoute(kololi, "not-a-place")).toEqual([]);
  });
  it("sends Google Maps no more stops than it names", () => {
    const stops = stopsAlongRoute(kololi, farEast.site.key);
    const url = routeMapUrl(kololi, "Somewhere, The Gambia", stops);
    const waypoints = decodeURIComponent(new URL(url).searchParams.get("waypoints") ?? "").split("|").filter(Boolean);
    expect(waypoints.length).toBe(Math.min(stops.length, MAX_MAP_STOPS));
    expect(new URL(routeMapUrl(kololi, "Somewhere", [])).searchParams.has("waypoints")).toBe(false);
  });
  it("spreads a short selection across the whole journey without reordering or repeating", () => {
    const all = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    expect(spreadStops(all, 3)).toEqual([1, 6, 11]);
    expect(spreadStops(all, 20)).toEqual(all);
    const picked = spreadStops(all, 6);
    expect(new Set(picked).size).toBe(6);
    expect([...picked].sort((a, b) => a - b)).toEqual(picked);
  });
});
