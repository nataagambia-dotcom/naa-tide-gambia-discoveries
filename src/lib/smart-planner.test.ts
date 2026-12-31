import { describe, expect, it } from "vitest";
import { distanceKm, mapPlaces } from "./tourism-map";
import {
  buildItinerary,
  faithForSite,
  matchesPlannerMood,
  plannerExperienceGroups,
  plannerExperienceKey,
  selectedPlannerExperiences,
  transferMinutes,
  tripLength,
  type PlannerPreferences,
} from "./smart-planner";
const p: PlannerPreferences = {
  status: "I live in The Gambia",
  company: "Family Trip",
  duration: "Full day",
  mood: "",
  faith: "",
  faithInterests: [],
  themes: [],
  origin: [13.4404292, -16.7155661],
  startPlace: "Kololi",
  transport: "Private car / taxi",
  pace: "Balanced",
  time: "09:00",
  date: "",
  budget: "Flexible",
  needs: [],
  country: "",
};
describe("personal travel planning", () => {
  it("offers selected cultural immersive experiences alongside places without duplicates or invented choices", () => {
    const experiences = selectedPlannerExperiences(["NATAA-EXP072", "NATAA-EXP001", "NATAA-EXP072", "birdwatching", "NATAA-EXP999"]);
    expect(experiences.map((item) => item.id)).toEqual(["NATAA-EXP072", "NATAA-EXP001"]);
    expect(buildItinerary(p).flatMap((day) => day.stops).length).toBeGreaterThan(0);
  });
  it("leaves experiences out when none are selected", () => {
    expect(selectedPlannerExperiences([])).toEqual([]);
  });
  it("offers all 135 cultural immersive experiences in their nine collections", () => {
    const groups = plannerExperienceGroups();
    expect(groups).toHaveLength(9);
    expect(groups.flatMap((group) => group.items)).toHaveLength(135);
    expect(new Set(groups.flatMap((group) => group.items.map((item) => item.id))).size).toBe(135);
  });
  it("narrows the cultural experiences by search and hides empty collections", () => {
    const groups = plannerExperienceGroups("wrestling");
    expect(groups.length).toBeGreaterThan(0);
    expect(groups.every((group) => group.items.length > 0)).toBe(true);
    expect(plannerExperienceGroups("zzzz-no-match")).toEqual([]);
    expect(plannerExperienceKey("NATAA-EXP001")).toBe("exp:NATAA-EXP001");
  });
  it("provides a two-hour escape", () =>
    expect(tripLength("2 hours")).toEqual({ days: 1, minutes: 120 }));
  it("provides a ten-day holiday", () => expect(tripLength("10 days").days).toBe(10));
  it("uses the established 1.3 road factor and 40 km/h driving estimate", () =>
    expect(transferMinutes(10, "Private car / taxi")).toBe(20));
  it("uses the established 5 km/h walking estimate", () =>
    expect(transferMinutes(10, "Walking")).toBe(156));
  it("fits all stops within the selected time and leaves no overlaps", () => {
    const day = buildItinerary({ ...p, duration: "2 hours" })[0];
    expect(day?.stops.length).toBeGreaterThan(0);
    expect(day?.end).toBeLessThanOrEqual(660);
    let last = 540;
    for (const stop of day?.stops ?? []) {
      expect(stop.arrive).toBeGreaterThanOrEqual(last + stop.travel + stop.breakBefore);
      last = stop.leave;
    }
  });
  it("removes skipped places without changing their identity", () => {
    const first = buildItinerary(p)[0]?.stops[0];
    expect(first).toBeDefined();
    if (!first) throw new Error("No first stop");
    const keys = buildItinerary(p, 0, [first.site.key]).flatMap((d) =>
      d.stops.map((s) => s.site.key),
    );
    expect(keys).not.toContain(first.site.key);
    expect(keys.length).toBeGreaterThan(0);
  });
  it("recalculates a longer stay", () => {
    const first = buildItinerary(p)[0]?.stops[0];
    if (!first) throw new Error("No first stop");
    const updated = buildItinerary(p, 0, [], { [first.site.key]: 120 })
      .flatMap((d) => d.stops)
      .find((s) => s.site.key === first.site.key);
    expect(updated?.minutes).toBe(120);
    expect(updated?.leave).toBe((updated?.arrive ?? 0) + 120);
  });
  it("orders a long list of at least thirty places from each preceding stop without restricting the candidate regions", () => {
    const preferences = { ...p, duration: "10 days" };
    const days = buildItinerary(preferences);
    const stops = days.flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThanOrEqual(30);
    const used = new Set<string>();
    let position = p.origin;
    for (const day of days) {
      let cursor = 540;
      for (const [index, stop] of day.stops.entries()) {
        const candidates = mapPlaces.filter((place) => !used.has(place.site.key))
          .map((place) => ({ place, km: distanceKm(position, [place.lat, place.lng]) }))
          .filter(({ place, km }) => cursor + transferMinutes(km, p.transport) + (/beach|forest|national park|reserve/i.test(place.site.title) ? 90 : 60) + (index === 2 ? 45 : 0) <= 1020)
          .sort((a, b) => a.km - b.km || a.place.site.key.localeCompare(b.place.site.key));
        expect(stop.site.key).toBe(candidates[0]?.place.site.key);
        const point = candidates[0]!.place;
        position = [point.lat, point.lng];
        cursor = stop.leave;
        used.add(stop.site.key);
      }
    }
  });
  it("offers more than three places on a full-day balanced plan", () => {
    const stops = buildItinerary(p).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(3);
    expect(stops.length).toBeLessThanOrEqual(6);
  });
  it("uses adventure-tagged places instead of falling back to the whole registry", () => {
    const stops = buildItinerary({
      ...p,
      mood: "Adventure & Discovery",
      themes: ["adventure-tourism"],
    }).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    for (const stop of stops) expect(stop.site.themes).toContain("Adventure & Outdoor");
  });
  it("requires a faith choice before recommending spiritual places", () => {
    const stops = buildItinerary({
      ...p,
      mood: "Spiritual Discovery",
      themes: ["religious-spiritual-travel"],
    }).flatMap((day) => day.stops);
    expect(stops).toEqual([]);
  });
  it("recommends only explicitly identified Muslim places for Muslim faith travel", () => {
    const stops = buildItinerary({
      ...p,
      duration: "10 days",
      mood: "Spiritual Discovery",
      faith: "Muslim",
      themes: ["religious-spiritual-travel"],
    }).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    expect(stops.map((stop) => stop.site.key)).toContain("NATAA-ID-G007");
    for (const stop of stops) expect(faithForSite(stop.site)).toBe("Muslim");
  });
  it("recommends only explicitly identified Christian places for Christian faith travel", () => {
    const stops = buildItinerary({
      ...p,
      duration: "10 days",
      mood: "Spiritual Discovery",
      faith: "Christian",
      themes: ["religious-spiritual-travel"],
    }).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    expect(stops.map((stop) => stop.site.key)).toContain("NATAA-ID-P013");
    for (const stop of stops) expect(faithForSite(stop.site)).toBe("Christian");
  });
  it("includes explicitly documented faith heritage beyond the Religious Tourism tag", () => {
    const christian = buildItinerary({
      ...p,
      duration: "10 days",
      mood: "Spiritual Discovery",
      faith: "Christian",
    }).flatMap((day) => day.stops).map((stop) => stop.site.key);
    const muslim = buildItinerary({
      ...p,
      duration: "10 days",
      mood: "Spiritual Discovery",
      faith: "Muslim",
    }).flatMap((day) => day.stops).map((stop) => stop.site.key);
    expect(christian).toEqual(expect.arrayContaining([
      "NATAA-ID-P016",
      "NATAA-ID-P031",
      "NATAA-ID-P042",
      "NATAA-ID-P050",
    ]));
    expect(muslim).toEqual(expect.arrayContaining(["NATAA-ID-P015", "NATAA-ID-P040"]));
  });
  it("adds only the selected halal-travel interest to a Muslim plan", () => {
    const stops = buildItinerary({
      ...p,
      duration: "3 days",
      mood: "Spiritual Discovery",
      faith: "Muslim",
      faithInterests: ["halal-culture"],
    }).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    for (const stop of stops) expect(stop.site.themes).toContain("Arts & Craft");
  });
  it("keeps faith journeys geographically ordered regardless of the old random seed", () => {
    const preferences: PlannerPreferences = {
      ...p,
      mood: "Spiritual Discovery",
      faith: "Christian",
      origin: [13.44102, -16.56275],
      startPlace: "Banjul",
    };
    const keysFor = (seed: number) => buildItinerary(preferences, seed)
      .flatMap((day) => day.stops)
      .map((stop) => stop.site.key);
    expect(keysFor(11).length).toBeGreaterThan(0);
    expect(keysFor(11)).toEqual(keysFor(97));
  });
  it("uses explicit border connections for cross-border recommendations", () => {
    const stops = buildItinerary({
      ...p,
      duration: "10 days",
      mood: "Cross-border Experiences",
      themes: [],
    }).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    expect(stops.map((stop) => stop.site.key)).toContain("NATAA-ID-G055");
    for (const stop of stops) {
      const text = `${stop.site.title} ${stop.site.categoryLabel ?? ""} ${stop.site.description}`;
      expect(text).toMatch(/cross.border|borderland|border village|frontier|boundary pillar|senegal/i);
    }
  });
  it("keeps every result connected to at least one selected interest", () => {
    const selected = ["Culture & Heritage", "Beach & Coastal Leisure"];
    const stops = buildItinerary({
      ...p,
      duration: "3 days",
      mood: selected.join("|"),
      themes: ["heritage-culture", "beaches-coast"],
    }).flatMap((day) => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    for (const stop of stops) {
      expect(selected.some((mood) => matchesPlannerMood(stop.site, mood))).toBe(true);
    }
  });
});

describe("cruise visitor recommendations", () => {
  it("recognises a cruise visitor from either question and starts them at the Port of Banjul", async () => {
    const { buildItinerary, cruiseStart, isCruiseVisitor } = await import("@/lib/smart-planner");
    const { distanceKm } = await import("@/lib/tourism-map");
    const { mapPlaces } = await import("@/lib/tourism-map");
    expect(isCruiseVisitor({ company: "Cruise Visitor", status: "" })).toBe(true);
    expect(isCruiseVisitor({ company: "Just Me", status: "Cruise Visitor" })).toBe(true);
    expect(isCruiseVisitor({ company: "Just Me", status: "Planning from abroad" })).toBe(false);
    const stops = buildItinerary({ status: "", company: "Cruise Visitor", duration: "Half a day", mood: "", faith: "", faithInterests: [], themes: [], ...cruiseStart, transport: "Private car / taxi", pace: "Balanced", time: "09:00", date: "", budget: "Flexible", needs: [], country: "" }).flatMap(day => day.stops);
    expect(stops.length).toBeGreaterThan(0);
    const first = mapPlaces.find(place => place.site.key === stops[0]?.site.key);
    expect(first && distanceKm(cruiseStart.origin, [first.lat, first.lng])).toBeLessThan(5);
  });
});
