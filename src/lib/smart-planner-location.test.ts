import { describe, expect, it } from "vitest";
import { mapPlaces, distanceKm } from "./tourism-map";
import { regions } from "./regions";
import { buildItinerary, matchesPlannerArea, matchesPlannerMood, plannerAreas, plannerLocations, resolvePlannerLocation, selectPlannerPlaces, transferMinutes, visitMinutes, type PlannerPreferences } from "./smart-planner";
const prefs: PlannerPreferences = { status: "", company: "", duration: "10 days", mood: "", faith: "", faithInterests: [], themes: [], origin: [13.44, -16.71], startPlace: "Kololi", transport: "Private car / taxi", pace: "Balanced", time: "09:00", date: "", budget: "Flexible", needs: [], country: "", exploration: "nearby", locationMode: "location" };
const stops = (p: PlannerPreferences, seed = 0) => buildItinerary(p, seed).flatMap(day => day.stops);
describe("planner exploration and starting location", () => {
  it("resolves Basse and Serekunda aliases to the actual town", () => {
    expect(resolvePlannerLocation("Basse")[0]?.label).toBe("Basse Santa Su");
    expect(resolvePlannerLocation("Serekunda")[0]?.label).toBe("Serrekunda");
  });
  it("never substitutes coordinates for an unknown location", () => {
    expect(resolvePlannerLocation("unknown-village-xyz")).toEqual([]);
    expect(resolvePlannerLocation("")).toEqual([]);
  });
  it("requires a specific choice for ambiguous mapped localities", () => {
    const choices = mapPlaces.slice(0,2).map(p => ({ id: `site:${p.site.key}`, label: `Shared village — ${p.site.region} (${p.site.title})`, origin: [p.lat,p.lng] as [number,number] }));
    const options = resolvePlannerLocation("Shared village",choices);
    expect(options).toHaveLength(2);
    expect(resolvePlannerLocation(options[0]!.label,choices)).toHaveLength(1);
  });
  it("offers usable locality suggestions with real mapped coordinates", () => {
    const choice = plannerLocations.find(l => l.id.startsWith("site:"));
    expect(choice).toBeDefined();
    expect(resolvePlannerLocation(choice!.label)[0]?.origin).toEqual(choice!.origin);
  });
  it("starts nearby journeys at the nearest fitting site", () => {
    const result = stops({ ...prefs, duration: "Full day" });
    const nearest = [...mapPlaces].sort((a,b) => distanceKm(prefs.origin,[a.lat,a.lng])-distanceKm(prefs.origin,[b.lat,b.lng]) || a.site.key.localeCompare(b.site.key))[0];
    expect(result[0]?.site.key).toBe(nearest?.site.key);
  });
  it("represents every eligible region in the nationwide selection", () => {
    const selected = selectPlannerPlaces(mapPlaces, { ...prefs, exploration: "nationwide" });
    expect(new Set(selected.map(p => p.site.region))).toEqual(new Set(mapPlaces.map(p => p.site.region)));
  });
  it("visits multiple regions in a long nationwide journey", () => {
    const result = stops({ ...prefs, exploration: "nationwide" });
    expect(new Set(result.map(s => s.site.region)).size).toBeGreaterThanOrEqual(5);
    expect(result.length).toBeGreaterThan(10);
  });
  it("keeps randomized selection stable until retry and changes it when alternatives exist", () => {
    const p = { ...prefs, duration: "Full day", locationMode: "random" as const };
    const keys = (seed: number) => selectPlannerPlaces(mapPlaces, p, seed).map(p => p.site.key);
    expect(keys(17)).toEqual(keys(17));
    expect(keys(17)).not.toEqual(keys(18));
    expect(stops(p,17).map(s => s.site.key)).toEqual(stops(p,17).map(s => s.site.key));
  });
  it("does not use an overseas/current origin for randomized journeys", () => {
    const p = { ...prefs, locationMode: "random" as const };
    expect(stops(p,12).map(s => s.site.key)).toEqual(stops({ ...p, origin: [51.5, -0.1], startPlace: "London" },12).map(s => s.site.key));
    expect(stops(p,12)[0]?.km).toBe(0);
  });
  it("geographically sequences a randomized nationwide selection across days", () => {
    const p = { ...prefs, locationMode: "random" as const };
    const pool = selectPlannerPlaces(mapPlaces,p,11);
    const first = [...pool].sort((a,b) => a.lng-b.lng || a.site.key.localeCompare(b.site.key))[0]!;
    let position: [number,number] = [first.lat,first.lng];
    const used = new Set<string>();
    for (const day of buildItinerary(p,11)) {
      let cursor = 540;
      for (const [index,stop] of day.stops.entries()) {
        const candidates = pool.filter(p => !used.has(p.site.key)).map(p => ({ p, km: distanceKm(position,[p.lat,p.lng]) })).filter(({p,km}) => cursor+transferMinutes(km,prefs.transport)+visitMinutes(p.site)+(index===2?45:0)<=1020).sort((a,b) => a.km-b.km || a.p.site.key.localeCompare(b.p.site.key));
        expect(stop.site.key).toBe(candidates[0]?.p.site.key);
        position = [candidates[0]!.p.lat,candidates[0]!.p.lng]; cursor=stop.leave; used.add(stop.site.key);
      }
    }
    expect(used.size).toBeGreaterThan(10);
  });
  it("narrows all seven regional choices before ordering", () => {
    for (const region of regions) {
      const start = mapPlaces.find(p => region.sites.includes(p.site.key))!;
      const result = stops({ ...prefs, origin: [start.lat,start.lng], exploration: "area", area: region.slug });
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(s => region.sites.includes(s.site.key))).toBe(true);
    }
  });
  it("supports coastal, Brikama and Greater Banjul without treating all West Coast as coastal", () => {
    for (const area of ["coastal","brikama","greater-banjul-area"]) {
      const result = stops({ ...prefs, exploration: "area", area });
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(s => matchesPlannerArea(s.site,area))).toBe(true);
      expect(plannerAreas.some(a => a.id===area)).toBe(true);
    }
    const inland = mapPlaces.find(p => /Cooking Pot at Bwiam/i.test(p.site.title))!;
    expect(matchesPlannerArea(inland.site,"coastal")).toBe(false);
  });
  it("preserves explicit Christian faith matching in randomized nationwide journeys", () => {
    const result = stops({ ...prefs, locationMode: "random", mood: "Spiritual Discovery", faith: "Christian" },8);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(s => matchesPlannerMood(s.site,"Spiritual Discovery","Christian"))).toBe(true);
  });
  it("keeps short randomized journeys within the selected time budget", () => {
    const days = buildItinerary({ ...prefs, duration: "2 hours", locationMode: "random" },2);
    expect(days).toHaveLength(1);
    expect(days[0]!.stops.length).toBeGreaterThan(0);
    expect(days[0]!.end).toBeLessThanOrEqual(660);
  });
});
