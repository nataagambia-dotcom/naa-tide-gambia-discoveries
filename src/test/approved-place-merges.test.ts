import { describe, expect, it } from "vitest";
import { canonicalSiteKey, filterSites, findSite, tourismSites, vacantSlots } from "@/lib/tourism";
import { filterPlaces } from "@/lib/tourism-map";
import { allThemes, categorySites } from "@/lib/themes";
import { regions, regionSites } from "@/lib/regions";

describe("Owner-approved distinct places and vacant duplicate slots", () => {
  it("keeps the fort building and the whole island as separate visitor destinations", () => {
    expect(canonicalSiteKey("NATAA-ID-P046")).toBe("NATAA-ID-P046");
    expect(findSite("NATAA-ID-P046")?.number).toBe(127);
    expect(findSite("NATAA-ID-D001")?.number).toBe(105);
    expect(findSite("NATAA-ID-P046")).not.toBe(findSite("NATAA-ID-D001"));
  });
  it.each([
    ["NATAA-ID-P060", "NATAA-ID-P053", 151, "Platinum"],
    ["NATAA-ID-G010", "NATAA-ID-G002", 9, "Gold"],
  ])("resolves the old %s dossier to one active destination", (old, current, number, tier) => {
    const site = findSite(current)!;
    expect(findSite(old)).toBe(site);
    expect([site.number, site.classification]).toEqual([number, tier]);
    expect(tourismSites.some(s => s.key === old)).toBe(false);
    expect(regions.flatMap(regionSites).filter(s => s.key === current)).toHaveLength(1);
    for (const theme of allThemes) for (const category of theme.categories) {
      expect(category.siteKeys).not.toContain(old);
      expect(categorySites(category).filter(s => s.key === current).length).toBeLessThanOrEqual(1);
    }
  });
  it("holds both slots empty with their original classifications until owner-approved replacement", () => {
    expect(vacantSlots).toEqual(expect.arrayContaining([
      { number: 159, registryId: "NATAA ID-P060", classification: "Platinum" },
      { number: 22, registryId: "NATAA ID-G010", classification: "Gold" },
    ]));
  });
  it.each(["159", "22", "P060", "G010"])("does not assign the vacant identifier %s to the merged destination", q => {
    expect(filterSites({ q })).toEqual([]);
    expect(filterPlaces({ q })).toEqual([]);
  });
  it.each([
    ["Janjanbureh Methodist Church Ruins", "NATAA-ID-P053"],
    ["Historic Methodist Church, Janjanbureh", "NATAA-ID-P053"],
    ["Banjul Ferry Terminal", "NATAA-ID-G002"],
    ["Banjul ferry waterfront", "NATAA-ID-G002"],
  ])("keeps the old name %s searchable without duplicate cards", (q, key) => {
    expect(filterSites({ q }).map(s => s.key)).toEqual([key]);
    expect(filterPlaces({ q }).map(p => p.site.key)).toEqual([key]);
  });
  it("keeps the lighthouse separate from Fort Bullen", () => {
    expect(findSite("NATAA-ID-P039")).not.toBe(findSite("NATAA-ID-P030"));
    expect(canonicalSiteKey("NATAA-ID-P039")).toBe("NATAA-ID-P039");
  });
});