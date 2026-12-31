import { describe, expect, it } from "vitest";
import { nearestPlaces, nearestExperiences } from "@/components/home/NearMe";

describe("What's near me", () => {
  it("orders places from nearest to farthest", () => {
    const r = nearestPlaces([13.4549, -16.579], 10);
    for (let i = 1; i < r.length; i++) expect(r[i]!.km).toBeGreaterThanOrEqual(r[i - 1]!.km);
  });
  it.each([[13.48, -16.67], [13.31, -14.22], [13.49, -14.88]] as [number, number][])("orders nearby results from each selected location (%s, %s)", (lat, lng) => {
    const rows = nearestPlaces([lat, lng], 12);
    expect(rows).toHaveLength(12);
    for (let i = 1; i < rows.length; i++) expect(rows[i]!.km).toBeGreaterThanOrEqual(rows[i - 1]!.km);
  });
  it("estimates driving at 40 km/h and walking at 5 km/h", () => {
    const [p] = nearestPlaces([13.4549, -16.579], 1);
    expect(p!.drive).toBeCloseTo(p!.km / 40);
    expect(p!.walk).toBeCloseTo(p!.km / 5);
  });
});

describe("Nearby experiences", () => {
 it("uses real town assignments and nearest-first unique experiences", () => {
  const rows = nearestExperiences([13.4549, -16.579]);
  expect(rows.length).toBeGreaterThan(0);
  expect(new Set(rows.map(r => r.experience.id)).size).toBe(rows.length);
  for (const r of rows) expect(r.town.experiences.some(e => e.id === r.experience.id)).toBe(true);
  for (let i=1;i<rows.length;i++) expect(rows[i]!.km).toBeGreaterThanOrEqual(rows[i-1]!.km);
 });
});
