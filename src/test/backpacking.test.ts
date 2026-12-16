import { describe, expect, it } from "vitest";
import { backpackingRouteKeys, backpackingRoutes, backpackingStyles, backpackingTrailFilters, filterBackpackingRoutes } from "@/lib/backpacking";
import { tourismSites } from "@/lib/tourism";

describe("Backpacking The Gambia", () => {
  it("ties every trail stop to active registry places", () => {
    expect(backpackingRoutes).toHaveLength(4);
    for (const route of backpackingRouteKeys) {
      for (const key of route.keys) expect(tourismSites.some(site => site.key === key)).toBe(true);
      expect(backpackingRoutes.find(item => item.id === route.id)?.stops.flatMap(stop => stop.sites.map(site => site.key))).toEqual(route.keys);
    }
  });
  it("filters trails by length and style as supplied", () => {
    expect(filterBackpackingRoutes({ trail: "short" }).map(route => route.duration)).toEqual(["3–4 Days", "2–3 Days"]);
    expect(filterBackpackingRoutes({ trail: "upriver" })).toHaveLength(2);
    expect(filterBackpackingRoutes({ trail: "coastal" })).toHaveLength(3);
    expect(filterBackpackingRoutes({ style: "nature" })).toHaveLength(2);
    expect(filterBackpackingRoutes({ trail: "short", style: "nature" })).toEqual([]);
    expect(filterBackpackingRoutes({})).toHaveLength(4);
    for (const item of backpackingTrailFilters) expect(filterBackpackingRoutes({ trail: item.id }).length).toBeGreaterThan(0);
    for (const item of backpackingStyles) expect(filterBackpackingRoutes({ style: item.id }).length).toBeGreaterThan(0);
  });
  it("gives each trail a real credited photograph", () => {
    for (const route of backpackingRoutes) expect(route.photo?.credit).toBeTruthy();
  });
});
