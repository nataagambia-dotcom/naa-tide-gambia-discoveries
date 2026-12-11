import { describe, expect, it } from "vitest";
import { siteTypes, availableTypes } from "@/lib/site-types";
import { tourismSites } from "@/lib/tourism";
describe("site type filters", () => {
  it("tags a museum and a beach by name", () => {
    expect(siteTypes({ title: "National Museum of The Gambia", themes: [] })).toContain("Museums");
    expect(siteTypes({ title: "Kotu Beach", themes: [] })).toContain("Coastal Beach");
  });
  it("only offers types that match at least one place", () => {
    for (const t of availableTypes(tourismSites)) expect(tourismSites.some(s => siteTypes(s).includes(t))).toBe(true);
  });
});
