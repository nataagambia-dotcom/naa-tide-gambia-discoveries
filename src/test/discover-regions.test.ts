import { describe, expect, it } from "vitest";
import { discoverRegions, townRegion } from "@/lib/discover-regions";
import { discoverTowns, towns, townThemes } from "@/lib/discover";
import { regions, regionSites } from "@/lib/regions";
import geography from "@/data/discover-geo.json";

const town = (slug: string) => discoverTowns.find(item => item.slug === slug);

describe("Discover towns and regions", () => {
  it("opens every place assigned to the selected region in register order", () => {
    for (const region of regions) {
      expect(discoverRegions.find(item => item.slug === region.slug)?.panel.sites.map(site => site.key))
        .toEqual(regionSites(region).map(site => site.key));
    }
  });

  it("locates every visible town in exactly one region selector", () => {
    const slugs = discoverRegions.flatMap(region => region.towns.map(item => item.slug));
    expect(new Set(slugs).size).toBe(slugs.length);
    expect([...slugs].sort()).toEqual(discoverTowns.map(item => item.slug).sort());
    expect(townRegion("banjul")).toBe("greater-banjul");
    expect(townRegion("basse")).toBe("upper-river");
    expect(townRegion("brufut")).toBe("west-coast");
    expect(townRegion("mansa-konko")).toBe("lower-river");
  });

  it("shows every mapped town and city, including Kanilai and Essau", () => {
    expect(discoverTowns.map(item => item.slug).sort()).toEqual(towns.map(item => item.slug).sort());
    expect(town("kanilai")?.beyond.some(entry => entry.item.id === "kanilai")).toBe(true);
    expect(town("essau")?.sites.some(site => site.key === "NATAA-ID-P074")).toBe(true);
  });

  it("keeps previously combined towns separate", () => {
    expect(town("brufut")?.name).toBe("Brufut");
    expect(town("tanji")?.name).toBe("Tanji");
    expect(town("barra")?.name).toBe("Barra");
    expect(town("soma")?.name).toBe("Soma");
    expect(town("mansa-konko")?.name).toBe("Mansa Konko");
    expect(town("kotu")?.name).toBe("Kotu");
    expect(discoverTowns.every(item => !item.name.includes(" & "))).toBe(true);
    expect(town("brufut")?.sites.some(site => site.key === "NATAA-ID-G040")).toBe(true);
    expect(town("brufut")?.sites.some(site => site.key === "NATAA-ID-P023")).toBe(false);
    expect(town("tanji")?.sites.some(site => site.key === "NATAA-ID-P023")).toBe(true);
  });

  it("does not confuse Pipeline Mosque with Soma", () => {
    expect(town("kanifing")?.sites.some(site => site.key === "NATAA-ID-P019")).toBe(true);
    expect(town("soma")?.sites.some(site => site.key === "NATAA-ID-P019")).toBe(false);
  });

  it("resolves other ambiguous names to their verified destination", () => {
    expect(town("albreda")?.sites.some(site => site.key === "NATAA-ID-P033")).toBe(true);
    expect(town("senegambia")?.sites.some(site => site.key === "NATAA-ID-P033")).toBe(false);
    expect(town("farafenni")?.sites.some(site => site.key === "NATAA-ID-G078")).toBe(true);
    expect(town("janjanbureh")?.sites.some(site => site.key === "NATAA-ID-D004")).toBe(true);
    expect(town("lamin")?.sites.some(site => site.key === "NATAA-ID-D004")).toBe(false);
    expect(town("niumi")?.sites.some(site => site.key === "NATAA-ID-P074")).toBe(true);
    expect(discoverTowns.every(item => item.sites.every(site => site.key !== "NATAA-ID-D014"))).toBe(true);
  });

  it("limits every town's theme filters to places actually shown in that town", () => {
    for (const item of discoverTowns) {
      const siteKeys = new Set(item.sites.map(site => site.key));
      for (const theme of townThemes(item)) {
        expect(theme.keys.size).toBeGreaterThan(0);
        for (const key of theme.keys) expect(siteKeys.has(key)).toBe(true);
      }
    }
  });

  it("uses sourced geometry and leaves unavailable outlines explicitly empty", () => {
    expect(geography.towns.map(item => item.slug).sort()).toEqual(towns.map(item => item.slug).sort());
    expect(geography.regions).toHaveLength(7);
    expect(geography.regions.map(item => item.slug)).toContain("kanifing");
    expect(geography.towns.find(item => item.slug === "brufut")?.geometry).toBeNull();
    expect(geography.towns.find(item => item.slug === "barra")?.geometry).not.toBeNull();
    const niumi = geography.towns.find(item => item.slug === "niumi")?.geometry;
    const firstNiumiCoordinate: unknown = niumi?.type === "MultiPolygon" ? niumi.coordinates[0]?.[0]?.[0] : undefined;
    expect(Array.isArray(firstNiumiCoordinate)).toBe(true);
    const coordinatePair = firstNiumiCoordinate as unknown[];
    expect(coordinatePair).toHaveLength(2);
    expect(typeof coordinatePair[0]).toBe("number");
    for (const item of geography.towns) {
      if (item.geometry) expect(item.geometry.coordinates.length).toBeGreaterThan(0);
      else expect(item.source).toBeNull();
    }
  });
});
