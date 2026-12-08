import { describe, expect, it } from "vitest";
import { datedHappenings, happenings, happeningStatus, upcomingFrom, happeningShareCard } from "@/lib/happenings";
import { socialDimensions, socialFilename } from "@/lib/event-share-card";

describe("accurate event calendar statuses", () => {
  const birdfair = datedHappenings.find(h => h.id === "west-african-birdfair-2026")!;
  it("lists a sourced future date as upcoming", () => expect(happeningStatus(birdfair, "2026-12-08")).toBe("Upcoming event"));
  it("marks an event happening now only within its dated window", () => {
    expect(happeningStatus(birdfair, "2026-12-11")).toBe("Happening now");
    expect(happeningStatus(birdfair, "2026-12-13")).toBe("Happening now");
  });
  it("does not roll past announcements forward to a new year", () => {
    expect(happeningStatus(birdfair, "2027-12-11")).toBe("Past event");
    expect(upcomingFrom(11, "2027-12-11").some(h => h.id === birdfair.id)).toBe(false);
  });
  it("never labels a month-level experience as happening now", () => {
    const seasonal = happenings.find(h => !h.source && h.monthIndex === 11)!;
    expect(happeningStatus(seasonal, "2026-12-11")).toBe("Seasonal experience");
  });
  it("keeps listings without a year-specific confirmation out of the spotlight", () => {
    const pending = datedHappenings.find(h => h.id === "banjul-cultural-festival")!;
    expect(happeningStatus(pending, "2026-12-25")).toBe("Dates to confirm");
    expect(upcomingFrom(11, "2026-12-08").some(h => h.id === pending.id)).toBe(false);
  });
  it("handles the documented fair across the year boundary", () => {
    const fair = datedHappenings.find(h => h.id === "bitfair-2026")!;
    expect(happeningStatus(fair, "2027-01-03")).toBe("Happening now");
    expect(happeningStatus(fair, "2027-01-04")).toBe("Past event");
  });
  it("keeps source provenance on every researched listing", () => {
    for (const h of datedHappenings) {
      expect(h.source).toMatch(/^https:\/\//); expect(h.verification).toBeTruthy(); expect(h.checkedOn).toBe("2026-12-08");
    }
  });
  it("exports the exact date qualifier rather than an invented date", () => {
    const card = happeningShareCard(birdfair);
    expect(card.when).toContain("11–13 December 2026");
    expect(card.when).toContain("Organiser-announced dates");
  });
});
describe("social format sizes", () => {
  it("produces a portrait feed card", () => expect(socialDimensions("feed")).toEqual({ width: 1080, height: 1350 }));
  it("produces a full-height story card", () => expect(socialDimensions("story")).toEqual({ width: 1080, height: 1920 }));
  it("distinguishes exported formats", () => expect(socialFilename("Abuko Nature Reserve", "story")).toBe("nataa-abuko-nature-reserve-story.png"));
});
