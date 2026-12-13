import { describe, expect, it } from "vitest";
import { filterTier, tiers, tierSites, siteType } from "@/lib/classification";
describe("classification region selection", () => {
  it.each(tiers)("only shows actual regional members in $name", tier => {
    const all = tierSites(tier);
    for (const region of new Set(all.map(site => site.region))) {
      expect(filterTier(tier, { region }).map(site => site.key)).toEqual(all.filter(site => site.region === region).map(site => site.key));
      const sample = all.find(site => site.region === region)!;
      expect(filterTier(tier, { region, type: siteType(sample), q: String(sample.number) }).map(site => site.key)).toEqual([sample.key]);
    }
    expect(filterTier(tier, { region: "not a region" })).toEqual([]);
  });
});
