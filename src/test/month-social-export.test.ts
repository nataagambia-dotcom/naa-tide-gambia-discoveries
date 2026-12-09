import { describe, expect, it } from "vitest";
import { filterHappenings, happeningShareCard } from "@/lib/happenings";
import { monthExportCaptions, monthExportEntries } from "@/lib/month-social-export";

describe("monthly social exports", () => {
  it("exports every matching monthly item, including those past the visible batch", () => {
    const december = filterHappenings("all", 11);
    const entries = monthExportEntries(december.map(happeningShareCard), "feed");
    expect(entries.length).toBeGreaterThan(9);
    expect(entries.map(e => e.card.title)).toEqual(december.map(h => h.title));
    expect(december.every(h => h.monthIndex === 11)).toBe(true);
  });
  it("respects the selected theme as well as month", () => {
    const items = filterHappenings("nature", 11);
    expect(items.length).toBeGreaterThan(0);
    expect(items.every(h => h.monthIndex === 11 && h.themes.includes("nature"))).toBe(true);
    expect(monthExportEntries(items.map(happeningShareCard), "story")).toHaveLength(items.length);
  });
  it("keeps filenames unique even when two events have the same title", () => {
    const card = happeningShareCard(filterHappenings("all", 11)[0]!);
    const entries = monthExportEntries([card, card], "feed");
    expect(entries[0]!.filename).toMatch(/^001-/);
    expect(entries[1]!.filename).toMatch(/^002-/);
    expect(new Set(entries.map(e => e.filename)).size).toBe(2);
  });
  it("preserves event sources and date caveats in the caption file", () => {
    const cards = filterHappenings("all", 11).map(happeningShareCard);
    const text = monthExportCaptions(cards, "December");
    expect(text).toContain("Event source: https://");
    expect(text).toContain("Seasonal experience");
    expect(text).toContain("#NaTAAGambia");
    for (const card of cards) expect(text).toContain(card.title);
  });
});