import { describe, expect, it } from "vitest";
import { calendarItems, occursOn } from "@/lib/events-calendar";
import { datedHappenings } from "@/lib/happenings";
describe("linked event days", () => {
  it("includes all ten researched December listings and four seasonal highlights", () => {
    const items = calendarItems(12, 2026);
    expect(items.filter(h => h.source)).toHaveLength(10);
    expect(items.filter(h => !h.source)).toHaveLength(4);
  });
  it("pins the birdfair to every published day and no other day", () => {
    const h = datedHappenings.find(h => h.id === "west-african-birdfair-2026")!;
    expect(occursOn(h, "2026-12-11")).toBe(true);
    expect(occursOn(h, "2026-12-13")).toBe(true);
    expect(occursOn(h, "2026-12-14")).toBe(false);
  });
  it("never pins an unconfirmed festival to an invented day", () => {
    const h = datedHappenings.find(h => h.id === "banjul-cultural-festival")!;
    expect(occursOn(h, "2026-12-25")).toBe(false);
  });
  it("includes a cross-year event in January only for its published year", () => {
    expect(calendarItems(1, 2027).some(h => h.id === "bitfair-2026")).toBe(true);
    expect(calendarItems(1, 2026).some(h => h.id === "bitfair-2026")).toBe(false);
  });
  it("filters by theme without discarding valid date overlap", () => {
    const items = calendarItems(12, 2026, "food");
    expect(items.length).toBeGreaterThan(0);
    expect(items.every(h => h.themes.includes("food"))).toBe(true);
  });
});