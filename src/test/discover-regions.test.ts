import { describe, expect, it } from "vitest";
import { discoverRegions, townRegion } from "@/lib/discover-regions";
import { discoverTowns } from "@/lib/discover";
import { regions, regionSites } from "@/lib/regions";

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
  });
});