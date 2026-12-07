import { describe, expect, it } from "vitest";
import { nationalSites, pendingRegionSites, regions, regionSites } from "@/lib/regions";
import { tourismSites } from "@/lib/tourism";

describe("Explore by Region", () => {
  it("has six regions and places every attraction exactly once (River Gambia nationwide)", () => {
    expect(regions).toHaveLength(6);
    const keys = [...regions.flatMap(r => regionSites(r).map(s => s.key)), ...nationalSites.map(s => s.key), ...pendingRegionSites.map(s => s.key)];
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys.length).toBe(tourismSites.length);
    expect(nationalSites.map(s => s.title)).toEqual(["River Gambia"]);
  });
  it("keeps Elephant's region pending and lists Dankunku Island separately in Central River", () => {
    expect(pendingRegionSites.map(site => site.key)).toContain("NATAA-ID-P076");
    const central = regions.find(region => region.slug === "central-river")!;
    expect(regionSites(central).map(site => site.key)).toContain("NATAA-ID-G122");
    const wetlands = tourismSites.find(site => site.key === "NATAA-ID-G103")!;
    expect(wetlands.key).not.toBe("NATAA-ID-G122");
    expect(regionSites(central).map(site => site.key)).toContain(wetlands.key);
  });
});
