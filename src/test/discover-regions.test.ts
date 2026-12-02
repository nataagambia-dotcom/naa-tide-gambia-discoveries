import { describe, expect, it } from "vitest";
import { discoverRegions, townRegion } from "@/lib/discover-regions";
import { discoverTowns } from "@/lib/discover";
import { regions, regionSites } from "@/lib/regions";
import cityOutlines from "@/data/discover-city-outlines.json";

describe("Homepage region selection", () => {
  it("opens every place assigned to the selected region in register order", () => {
    for (const region of regions) {
      expect(discoverRegions.find(r => r.slug === region.slug)?.panel.sites.map(s => s.key))
        .toEqual(regionSites(region).map(s => s.key));
    }
  });
  it("locates all existing homepage towns in exactly one region selector", () => {
    const slugs = discoverRegions.flatMap(r => r.towns.map(t => t.slug));
    expect(new Set(slugs).size).toBe(slugs.length);
    expect([...slugs].sort()).toEqual(discoverTowns.map(t => t.slug).sort());
    expect(townRegion("banjul")).toBe("greater-banjul");
    expect(townRegion("basse")).toBe("upper-river");
    expect(townRegion("sanyang")).toBe("west-coast");
    expect(townRegion("niumi")).toBe("north-bank");
  });
  it("shows Sanyang and Niumi as separate destinations", () => {
    expect(discoverTowns.find(t => t.slug === "sanyang")?.name).toBe("Sanyang");
    expect(discoverTowns.find(t => t.slug === "niumi")?.name).toBe("Niumi");
    expect(discoverTowns.find(t => t.slug === "gunjur")?.name).toBe("Gunjur");
    expect(discoverTowns.find(t => t.slug === "barra")?.name).toBe("Barra & Essau");
    expect(discoverTowns.find(t => t.slug === "sanyang")?.sites.some(s => s.title === "Sanyang Beach")).toBe(true);
    expect(discoverTowns.find(t => t.slug === "niumi")?.sites.some(s => s.title === "Niumi National Park")).toBe(true);
  });
  it("has a distinct settlement outline for every mapped town", () => {
    expect(cityOutlines.cities.map(c => c.slug).sort()).toEqual(discoverTowns.map(t => t.slug).sort());
    expect(new Set(cityOutlines.cities.map(c => c.path)).size).toBe(24);
    for (const city of cityOutlines.cities) expect(city.path.length).toBeGreaterThan(100);
  });
});