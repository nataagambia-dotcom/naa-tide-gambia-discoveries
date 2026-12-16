import { describe, expect, it } from "vitest";
import { enbicSources, guideRequest, isWaGroup, isWaRoute, waCountries, waCountriesFor, waStops } from "@/lib/west-africa";

describe("The Gambia: West Africa's Launchpad", () => {
  it("numbers fourteen countries from The Gambia, with Cameroon as the twelfth and final stop of both routes", () => {
    expect(waCountries.map(c => c.order)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
    expect(waCountries[0]?.name).toBe("The Gambia");
    expect(waCountries[11]?.name).toBe("Cameroon");
    expect(new Set(waCountries.map(c => c.id)).size).toBe(14);
  });
  it("runs Route A along the Atlantic and Gulf and Route B through Mali and Burkina Faso, both starting in The Gambia", () => {
    expect(waStops("a").map(c => c.id)).toEqual(["gambia", "senegal", "guinea-bissau", "guinea", "sierra-leone", "liberia", "cote-divoire", "ghana", "togo", "benin", "nigeria", "cameroon"]);
    expect(waStops("b").map(c => c.id)).toEqual(["gambia", "senegal", "mali", "burkina-faso", "ghana", "togo", "benin", "nigeria", "cameroon"]);
    expect(waStops().length).toBe(14);
    for (const route of ["a", "b"] as const) for (const stop of waStops(route)) expect(stop.routes).toContain(route);
    expect(isWaRoute("c")).toBe(false);
  });
  it("filters countries by the owner's four groups", () => {
    expect(waCountriesFor("atlantic").length).toBe(12);
    expect(waCountriesFor("sahel").map(c => c.id)).toEqual(["gambia", "senegal", "ghana", "togo", "benin", "nigeria", "cameroon", "mali", "burkina-faso"]);
    expect(waCountriesFor("cfa").map(c => c.id)).toEqual(["senegal", "guinea-bissau", "cote-divoire", "togo", "benin", "mali", "burkina-faso"]);
    expect(waCountriesFor("cemac").map(c => c.id)).toEqual(["nigeria", "cameroon"]);
    expect(isWaGroup("east")).toBe(false);
  });
  it("credits every photo, links ID-card facts to published reports and never sends the guide request", () => {
    for (const country of waCountries) if (country.photo) { expect(country.photo.credit).toMatch(/^Photo: /); expect(country.photo.source).toMatch(/^https:\/\//); }
    expect(waCountries.find(c => c.id === "gambia")?.photo).toBeTruthy();
    expect(waCountries.find(c => c.id === "cameroon")?.photo).toBeTruthy();
    expect(enbicSources.length).toBeGreaterThanOrEqual(2);
    expect(guideRequest("Route A: Atlantic & Gulf Arc")).toContain("Route A: Atlantic & Gulf Arc");
  });
});
