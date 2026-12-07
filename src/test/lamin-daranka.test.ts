import { describe, expect, it } from "vitest";
import { canonicalSiteKey, filterSites, findRegistryIssues, findSite, registryRecords, retiredSites, tourismSites } from "@/lib/tourism";
import { filterPlaces } from "@/lib/tourism-map";
import { allThemes } from "@/lib/themes";

describe("Combined Lamin–Daranka visitor destination", () => {
  it.each(["Lamin Island", "Daranka Island", "Lamin Daranka Channel", "G119", "G120", "209", "210", "G062", "89"])("finds one combined profile for %s", q => {
    expect(filterSites({ q }).map(site => site.key)).toEqual(["NATAA-ID-G062"]);
    expect(filterPlaces({ q }).map(place => place.site.key)).toEqual(["NATAA-ID-G062"]);
  });
  it("finds the excursion by Elephant Tree while preserving the tree’s distinct permanent record", () => {
    expect(filterSites({ q: "Elephant Tree" }).map(site => site.key)).toEqual(["NATAA-ID-G062", "NATAA-ID-P072"]);
    expect(filterPlaces({ q: "Elephant Tree" }).map(place => place.site.key)).toContain("NATAA-ID-G062");
    expect(findSite("NATAA-ID-P072")?.number).toBe(197);
  });
  it.each(["NATAA-ID-G119", "NATAA-ID-G120"])("preserves %s without a separate active entry", key => {
    expect(canonicalSiteKey(key)).toBe("NATAA-ID-G062");
    expect(findSite(key)?.key).toBe("NATAA-ID-G062");
    expect(tourismSites.some(site => site.key === key)).toBe(false);
    const retired = retiredSites.find(site => site.key === key)!;
    expect(findRegistryIssues([...registryRecords, { ...retired, title: "New unrelated place" }])).not.toEqual([]);
    expect(allThemes.flatMap(theme => theme.categories.flatMap(category => category.siteKeys))).not.toContain(key);
  });
  it("keeps the lodge identity and explains the channel, boat loop and tree", () => {
    const lodge = findSite("NATAA-ID-G062")!;
    expect([lodge.registryId, lodge.number, lodge.classification]).toEqual(["NATAA ID-G062", 89, "Gold"]);
    expect(lodge.story).toContain("Lamin Daranka Channel");
    expect(lodge.story).toContain("Elephant Tree");
    expect(lodge.directions).toContain("Lamin Lodge → Daranka Island mangrove creek loop");
  });
});