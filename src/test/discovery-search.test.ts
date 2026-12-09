import { describe, expect, it } from "vitest";
import { discoverySuggestions } from "@/lib/discovery-search";
import { calendarItems, calendarTotals } from "@/lib/events-calendar";
describe("discovery search", () => {
  it("puts the complete Events page first when visitors type events", () => {
    expect(discoverySuggestions("events")[0]).toMatchObject({ kind: "page", to: "/events" });
  });
  it("suggests Events with a close spelling", () => {
    expect(discoverySuggestions("evnts")[0]).toMatchObject({ kind: "page", to: "/events" });
  });
  it("suggests places by permanent number without changing identities", () => {
    expect(discoverySuggestions("200").some(r => r.kind === "site")).toBe(true);
  });
  it("finds specific event titles as well as the gateway", () => {
    expect(discoverySuggestions("birdfair").some(r => r.kind === "event" && r.id === "west-african-birdfair-2026")).toBe(true);
  });
  it("finds a close place spelling", () => {
    expect(discoverySuggestions("Abko").some(r => r.kind === "site" && r.title.includes("Abuko"))).toBe(true);
  });
  it("counts distinct monthly events separately from seasonal inspiration", () => {
    expect(calendarTotals(calendarItems(12, 2026))).toEqual({ events: 10, dated: 6, pending: 4, seasonal: 4 });
  });
});