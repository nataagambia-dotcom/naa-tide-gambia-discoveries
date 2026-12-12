import { describe, expect, it } from "vitest";
import { canonicalSiteKey, filterSites, findSite, registryRecords, tourismSites } from "@/lib/tourism";
import { filterPlaces } from "@/lib/tourism-map";
import { allThemes, categorySites } from "@/lib/themes";
import { regions, regionSites } from "@/lib/regions";

describe("Westfield is one visitor destination", () => {
  it.each(["Westfield", "Westfield junction", "Westfield roundabout", "P020", "G034", "48", "56"])("finds one profile in the directory and map for %s", q => {
    expect(filterSites({ q }).map(site => site.key)).toEqual(["NATAA-ID-P020"]);
    expect(filterPlaces({ q }).map(place => place.site.key)).toEqual(["NATAA-ID-P020"]);
  });
  it("keeps the original identity and reserves the duplicate's identity", () => {
    const site = findSite("NATAA-ID-P020")!;
    expect([site.title, site.registryId, site.number, site.classification]).toEqual(["Westfield", "NATAA ID-P020", 48, "Platinum"]);
    expect(canonicalSiteKey("NATAA-ID-G034")).toBe(site.key);
    expect(findSite("NATAA-ID-G034")).toBe(site);
    expect(registryRecords.find(record => record.key === "NATAA-ID-G034")?.number).toBe(56);
    expect(tourismSites.filter(record => /westfield/i.test(record.title))).toEqual([site]);
  });
  it("preserves theme links without duplicate cards and exactly one regional membership", () => {
    for (const theme of allThemes) {
      for (const category of theme.categories) {
        expect(category.siteKeys).not.toContain("NATAA-ID-G034");
        const westfield = categorySites(category).filter(site => site.key === "NATAA-ID-P020");
        expect(westfield.length).toBeLessThanOrEqual(1);
      }
    }
    expect(regions.flatMap(regionSites).filter(site => site.key === "NATAA-ID-P020")).toHaveLength(1);
  });
});