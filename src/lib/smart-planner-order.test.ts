import { describe, expect, it, vi } from "vitest";
import { mapPlaces, distanceKm } from "./tourism-map";
import { buildItinerary, transferMinutes, visitMinutes, type PlannerPreferences } from "./smart-planner";

// A controlled three-place corridor uses existing records and their real mapped points.
vi.mock("./tourism-map", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./tourism-map")>();
  const names = ["Bakau Fish market Area", "Wassu Stone Circles", "Historic Basse Santa Su Market"];
  const corridor = names.map((name) => actual.mapPlaces.find((place) => place.site.title === name));
  if (corridor.some((place) => !place)) throw new Error("Missing corridor test record");
  return { ...actual, mapPlaces: corridor };
});
const preferences: PlannerPreferences = {
  status: "", company: "Family Trip", duration: "10 days", mood: "", faith: "",
  faithInterests: [], themes: [], origin: [13.48, -16.7], startPlace: "Bakau",
  transport: "Private car / taxi", pace: "Balanced", time: "09:00", date: "",
  budget: "Flexible", needs: [], country: "",
};
describe("geographically ordered recommendation journeys", () => {
  it("visits Bakau, then Wassu Stone Circles, then Basse when starting on the coast", () => {
    const stops = buildItinerary(preferences, 97).flatMap((day) => day.stops);
    expect(stops.map((stop) => stop.site.title)).toEqual(["Bakau Fish market Area", "Wassu Stone Circles", "Historic Basse Santa Su Market"]);
  });
  it("starts near Basse and follows the reverse corridor when the origin changes", () => {
    const basse = mapPlaces.find((place) => place.site.title === "Historic Basse Santa Su Market")!;
    const stops = buildItinerary({ ...preferences, origin: [basse.lat, basse.lng], startPlace: "Basse" }).flatMap((day) => day.stops);
    expect(stops.map((stop) => stop.site.title)).toEqual(["Historic Basse Santa Su Market", "Wassu Stone Circles", "Bakau Fish market Area"]);
  });
  it("chooses the nearest fitting next stop, carrying the position across days", () => {
    const days = buildItinerary(preferences);
    const used = new Set<string>();
    let position = preferences.origin;
    let total = 0;
    for (const day of days) {
      let cursor = 540;
      for (const [index, stop] of day.stops.entries()) {
        const candidates = mapPlaces.filter((place) => !used.has(place.site.key))
          .map((place) => ({ place, km: distanceKm(position, [place.lat, place.lng]) }))
          .filter(({ place, km }) => cursor + transferMinutes(km, preferences.transport) + visitMinutes(place.site) + (index === 2 ? 45 : 0) <= 1020)
          .sort((a, b) => a.km - b.km || a.place.site.key.localeCompare(b.place.site.key));
        expect(stop.site.key).toBe(candidates[0]?.place.site.key);
        expect(stop.km).toBeCloseTo(distanceKm(position, [candidates[0]!.place.lat, candidates[0]!.place.lng]) * 1.3);
        position = [candidates[0]!.place.lat, candidates[0]!.place.lng];
        cursor = stop.leave;
        used.add(stop.site.key);
        total++;
      }
    }
    expect(total).toBe(3);
  });
});
