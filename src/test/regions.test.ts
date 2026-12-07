import { describe, expect, it } from "vitest";
import { nationalSites, pendingRegionSites, regions, regionSites } from "@/lib/regions";
import { tourismSites } from "@/lib/tourism";

describe("Explore by Region", () => {
  it("has six regions and places every attraction exactly once (River Gambia nationwide)", () => {
    expect(regions).toHaveLength(6);
    const keys = [...regions.flatMap(r => regionSites(r).map(s => s.key)), ...nationalSites.map(s => s.key), ...pendingRegionSites.map(s => s.key)];
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys.length).toBe(tourismSites.length);
    expect(nationalSites.map(s => s.title)).toEqual(["River Gambia"]);
  });
});
