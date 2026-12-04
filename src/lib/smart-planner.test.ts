import { describe, expect, it } from "vitest";
import {
  buildItinerary,
  transferMinutes,
  tripLength,
  type PlannerPreferences,
} from "./smart-planner";
const p: PlannerPreferences = {
  status: "I live in The Gambia",
  company: "Family Trip",
  duration: "Full day",
  mood: "",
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
});
