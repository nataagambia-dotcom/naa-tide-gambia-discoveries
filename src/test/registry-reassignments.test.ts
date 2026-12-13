import { describe, expect, it } from "vitest";
import history from "@/data/registry-reassignments.json";
import { canonicalSiteKey, filterSites, findSite, registryIssues, tourismSites, vacantSlots } from "@/lib/tourism";
import { filterPlaces, mapPlaces } from "@/lib/tourism-map";
import { allThemes, categorySites } from "@/lib/themes";
import { regionSites, regions } from "@/lib/regions";
import { findTier, tierSites } from "@/lib/classification";

describe("owner-approved reclassified identities", () => {
  it.each(history)("keeps $previousName connected under $newRegistryId", item => {
    const newKey = item.newRegistryId.replace("NATAA ID-", "NATAA-ID-");
    const site = findSite(item.key)!;
    expect(findSite(newKey)).toBe(site);
    expect(canonicalSiteKey(newKey)).toBe(item.key);
    expect([site.registryId, site.number]).toEqual([item.newRegistryId, item.newNumber]);
    expect(site.title).toBe(item.previousName);
    expect(site.photos.length).toBeGreaterThan(0);
    expect(mapPlaces.filter(place => place.site.key === item.key)).toHaveLength(1);
    expect(regions.flatMap(regionSites).filter(place => place.key === item.key)).toHaveLength(1);
    for (const theme of allThemes) for (const category of theme.categories.filter(category => category.siteKeys.includes(item.key))) {
      expect(categorySites(category).filter(place => place.key === item.key)).toHaveLength(1);
    }
    expect(site.themes.length).toBeGreaterThan(0);
    expect(tierSites(findTier(site.classification!.toLowerCase())!).filter(place => place.key === item.key)).toHaveLength(1);
  });
  it.each(history)("holds the previous number $number and $registryId empty", item => {
    expect(vacantSlots).toContainEqual({ number: item.number, registryId: item.registryId, classification: item.classification });
    expect(tourismSites.some(site => site.number === item.number || site.registryId === item.registryId)).toBe(false);
    for (const q of [String(item.number), item.registryId, item.registryId.replace("NATAA ID-", "")]) {
      expect(filterSites({ q })).toEqual([]);
      expect(filterPlaces({ q })).toEqual([]);
    }
    expect(filterSites({ q: String(item.newNumber) }).map(site => site.key)).toEqual([item.key]);
    expect(filterSites({ q: item.newRegistryId }).map(site => site.key)).toEqual([item.key]);
  });
  it("keeps identities unique, existing vacancies untouched and Niumi Biosphere unchanged", () => {
    expect(history).toHaveLength(11);
    expect(registryIssues).toEqual([]);
    expect(tourismSites).toHaveLength(233);
    expect(vacantSlots).toHaveLength(13);
    expect(vacantSlots).toContainEqual({ number: 22, registryId: "NATAA ID-G010", classification: "Gold" });
    expect(vacantSlots).toContainEqual({ number: 159, registryId: "NATAA ID-P060", classification: "Platinum" });
    expect([findSite("NATAA-ID-D015")?.registryId, findSite("NATAA-ID-D015")?.number]).toEqual(["NATAA ID-D015", 202]);
  });
});
