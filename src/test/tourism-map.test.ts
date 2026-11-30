import { describe, expect, it } from "vitest";
import { distanceKm, filterPlaces, mapPlaces } from "@/lib/tourism-map";
import { tourismSites } from "@/lib/tourism";

describe("tourism map", () => {
  it("places every attraction on the map", () => {
    expect(mapPlaces.length).toBe(tourismSites.length);
  });
  it("filters by classification", () => {
    expect(filterPlaces({ tier: "Diamond" }).every(p => p.site.classification === "Diamond")).toBe(true);
  });
  it("measures distance Banjul to Janjanbureh roughly", () => {
    const d = distanceKm([13.4549, -16.579], [13.5357, -14.7656]);
    expect(d).toBeGreaterThan(180);
    expect(d).toBeLessThan(210);
  });
});
