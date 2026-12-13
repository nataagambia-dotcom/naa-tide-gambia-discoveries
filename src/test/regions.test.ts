import { describe, expect, it } from "vitest";
import { nationalSites, pendingRegionSites, regions, regionCover, regionSites, regionThemeOptions } from "@/lib/regions";
import { tourismSites } from "@/lib/tourism";

describe("Explore by Region", () => {
  it("has seven regions (Banjul and KMC separate) and places every attraction exactly once (River Gambia nationwide)", () => {
    expect(regions).toHaveLength(7);
    expect(regionSites(regions[1]!).every(s => s.region === "Kanifing Municipality")).toBe(true);
    const keys = [...regions.flatMap(r => regionSites(r).map(s => s.key)), ...nationalSites.map(s => s.key), ...pendingRegionSites.map(s => s.key)];
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys.length).toBe(tourismSites.length);
    expect(nationalSites.map(s => s.title)).toEqual(["River Gambia"]);
  });
  it("lists only themes with real active places in each region, without duplicate place counts", () => {
    for (const region of regions) {
      const regionalKeys = new Set(regionSites(region).map(site => site.key));
      const options = regionThemeOptions(region);
      expect(new Set(options.map(option => option.theme.slug)).size).toBe(options.length);
      for (const option of options) {
        expect(option.places.length).toBeGreaterThan(0);
        expect(new Set(option.places.map(site => site.key)).size).toBe(option.places.length);
        expect(option.places.every(site => regionalKeys.has(site.key))).toBe(true);
        expect(option.places.every(site => site.region === regionSites(region)[0]?.region)).toBe(true);
      }
    }
  });
  it("retains KMC's crocodile cover and gives every region a credited photographic cover", () => {
    const kmc = regions.find(region => region.slug === "kanifing")!;
    expect(regionCover(kmc)?.url).toContain("Kachikally-crocodile-pool-manify.jpg");
    for (const region of regions) {
      const cover = regionCover(region);
      expect(cover?.url).toBeTruthy();
      expect(cover?.credit).toContain("Photo:");
      expect(cover?.source).toBeTruthy();
    }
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
