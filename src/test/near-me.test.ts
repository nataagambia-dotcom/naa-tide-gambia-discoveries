import { describe, expect, it } from "vitest";
import { nearestPlaces } from "@/components/home/NearMe";

describe("What's near me", () => {
  it("orders places from nearest to farthest", () => {
    const r = nearestPlaces([13.4549, -16.579], 10);
    for (let i = 1; i < r.length; i++) expect(r[i]!.km).toBeGreaterThanOrEqual(r[i - 1]!.km);
  });
  it("estimates driving at 40 km/h and walking at 5 km/h", () => {
    const [p] = nearestPlaces([13.4549, -16.579], 1);
    expect(p!.drive).toBeCloseTo(p!.km / 40);
    expect(p!.walk).toBeCloseTo(p!.km / 5);
  });
});
