import { describe, expect, it } from "vitest";
import { activityRecordPhoto, validateActivitySearch } from "@/lib/activity-discovery";
import { cruiseGuideTopics, cruiseReturnNote, cruiseVisitorsPage } from "@/lib/cruise-visitors";

describe("Cruise Visitors existing-record discovery", () => {
  it("keeps all eight supplied collections shareable", () => {
    expect(cruiseVisitorsPage.groups.map(group => group.id)).toEqual(["discover-banjul", "shore-excursions", "heritage-cultural-tours", "nature-wildlife-excursions", "shopping-dining", "beach-escapes", "half-day-experiences", "full-day-experiences"]);
    for (const group of cruiseVisitorsPage.groups) expect(validateActivitySearch({ group: group.id }).group).toBe(group.id);
  });
  it("prioritises Albert Market and Banjul dining without duplicate identities", () => {
    const shopping = cruiseVisitorsPage.groups.find(group => group.id === "shopping-dining");
    expect(shopping?.records[0]?.id).toBe("NATAA-ID-P007");
    expect(shopping?.records[1]?.id).toBe("NTB-0040");
    for (const group of cruiseVisitorsPage.groups) {
      expect(group.records.length).toBeGreaterThan(0);
      expect(new Set(group.records.map(record => record.id)).size).toBe(group.records.length);
    }
  });
  it("does not guarantee excursion duration or return deadlines", () => {
    for (const group of cruiseVisitorsPage.groups) expect(group.note).toBe(cruiseReturnNote);
    expect(cruiseReturnNote).toMatch(/do not guarantee a half-day or full-day/);
    expect(cruiseGuideTopics.find(([title]) => title === "Returning to Your Ship")?.[1]).toMatch(/Follow your ship’s time and all-aboard deadline/);
  });
  it("reuses authentic credited covers and record photographs", () => {
    for (const group of cruiseVisitorsPage.groups) {
      expect(group.cover).toBeDefined();
      for (const photo of [group.cover, ...group.records.map(activityRecordPhoto)]) {
        expect(photo?.credit).toBeTruthy();
        expect(photo?.credit).not.toMatch(/AI-generated/i);
        expect(photo?.source).toMatch(/^https:\/\//);
      }
    }
  });
});