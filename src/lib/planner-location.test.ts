import { afterEach, describe, expect, it, vi } from "vitest";
import { gpsErrorMessage, locationStepState, plannerLocations, requestCurrentLocation, resolvePlannerLocation, searchPlannerLocations } from "./planner-location";
import { buildItinerary, matchesPlannerArea, matchesPlannerMood, type PlannerPreferences } from "./smart-planner";
const choice = { scopeChosen: false, scope: "nearby" as const, hasOrigin: false, random: false, statusChosen: false, cruise: false };
const prefs: PlannerPreferences = { status: "", company: "", duration: "10 days", mood: "Nature & Wildlife", faith: "", faithInterests: [], themes: [], origin: [51.5,-0.1], startPlace: "London", transport: "Private car / taxi", pace: "Balanced", time: "09:00", date: "", budget: "Flexible", needs: [], country: "", exploration: "area", area: "coastal", locationMode: "suggested" };
afterEach(() => vi.unstubAllGlobals());
describe("independent location choices", () => {
  it("does not count an untouched default as a choice", () => expect(locationStepState(choice)).toBe("empty"));
  it("allows travel status without another selection", () => expect(locationStepState({ ...choice, statusChosen: true })).toBe("ready"));
  it("allows a specific area without a town", () => expect(locationStepState({ ...choice, scopeChosen: true, scope: "area" })).toBe("ready"));
  it("allows nationwide without a town or randomize", () => expect(locationStepState({ ...choice, scopeChosen: true, scope: "nationwide" })).toBe("ready"));
  it("allows a resolved manual or GPS origin without a scope", () => expect(locationStepState({ ...choice, hasOrigin: true })).toBe("ready"));
  it("allows randomize without a town", () => expect(locationStepState({ ...choice, random: true })).toBe("ready"));
  it("preserves the cruise origin", () => expect(locationStepState({ ...choice, cruise: true })).toBe("ready"));
  it("nearby alone advances to an origin prompt, not invented nearby results", () => expect(locationStepState({ ...choice, scopeChosen: true })).toBe("needs-origin"));
  it("a location completes the nearby prompt", () => expect(locationStepState({ ...choice, scopeChosen: true, hasOrigin: true })).toBe("ready"));
});
describe("verified locality catalogue", () => {
  it("resolves Tallinding and its supplied spelling variants", () => {
    const matches = resolvePlannerLocation("Tallinding");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.origin).toEqual([13.42558,-16.67261]);
    expect(resolvePlannerLocation("Talinding Kunjang")[0]?.id).toBe(matches[0]?.id);
  });
  it("offers Baddibu districts without inventing one village", () => {
    const matches = resolvePlannerLocation("Badibu");
    expect(matches).toHaveLength(3);
    expect(matches.every(l => l.kind === "district" && l.label.includes("approximate centre"))).toBe(true);
    expect(resolvePlannerLocation(matches[0]!.label)).toHaveLength(1);
  });
  it("supports a sourced remote settlement", () => {
    const matches = resolvePlannerLocation("India Baddibu");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.origin).toEqual([13.56667,-15.75]);
  });
  it("keeps unknown locations unmatched", () => expect(resolvePlannerLocation("Unrecorded village xyz")).toEqual([]));
  it("keeps duplicate settlement names disambiguated", () => {
    const choices = [{ id: "a", label: "Same village — North Bank", origin: [13.5,-16] as [number,number] }, { id: "b", label: "Same village — Upper River", origin: [13.4,-14] as [number,number] }];
    expect(resolvePlannerLocation("Same village",choices)).toHaveLength(2);
    expect(resolvePlannerLocation(choices[1]!.label,choices)[0]?.id).toBe("b");
  });
  it("returns limited matching suggestions without dropping catalogue coverage", () => {
    expect(plannerLocations.length).toBeGreaterThan(2000);
    expect(searchPlannerLocations("Tallind")[0]?.aliases).toContain("Tallinding");
    expect(searchPlannerLocations("a").length).toBeLessThanOrEqual(12);
  });
});
describe("suggested starts preserve scope and interests", () => {
  for (const area of ["coastal","brikama","greater-banjul-area","upper-river"]) {
    it(`keeps an area-only ${area} journey inside its area`, () => {
      const p = { ...prefs, area, mood: "" };
      const result = buildItinerary(p).flatMap(d => d.stops);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(s => matchesPlannerArea(s.site,area))).toBe(true);
      expect(result[0]?.km).toBe(0);
      expect(result.map(s => s.site.key)).toEqual(buildItinerary({ ...p, origin: [0,0] }).flatMap(d => d.stops).map(s => s.site.key));
    });
  }
  it("preserves selected interests for a suggested nationwide journey", () => {
    const result = buildItinerary({ ...prefs, exploration: "nationwide" }).flatMap(d => d.stops);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(s => matchesPlannerMood(s.site,prefs.mood))).toBe(true);
    expect(new Set(result.map(s => s.site.region)).size).toBeGreaterThan(1);
  });
});
describe("GPS permissions", () => {
  it("uses returned coordinates without requiring a town name", () => {
    const success = vi.fn(), status = vi.fn();
    vi.stubGlobal("navigator", { geolocation: { getCurrentPosition: (ok: (p: unknown) => void) => ok({ coords: { latitude: 13.43, longitude: -16.67 } }) } });
    requestCurrentLocation(success,status);
    expect(success).toHaveBeenCalledWith([13.43,-16.67]);
    expect(status).toHaveBeenLastCalledWith("Your current location is ready.");
  });
  for (const code of [1,2,3]) it(`explains GPS failure ${code} and does not set an origin`, () => {
    const success = vi.fn(), status = vi.fn();
    vi.stubGlobal("navigator", { geolocation: { getCurrentPosition: (_ok: unknown, fail: (p: unknown) => void) => fail({ code }) } });
    requestCurrentLocation(success,status);
    expect(success).not.toHaveBeenCalled();
    expect(status).toHaveBeenLastCalledWith(gpsErrorMessage(code));
  });
  it("offers manual entry when GPS is unavailable on a device", () => {
    const success = vi.fn(), status = vi.fn(); vi.stubGlobal("navigator", {});
    requestCurrentLocation(success,status);
    expect(success).not.toHaveBeenCalled();
    expect(status).toHaveBeenLastCalledWith("Location is not available on this device. Enter your city, town or village instead.");
  });
});