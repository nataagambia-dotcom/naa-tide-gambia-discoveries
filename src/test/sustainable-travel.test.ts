import { describe, expect, it } from "vitest";
import { activityRecordPhoto } from "@/lib/activity-discovery";
import { sustainableTravelPage } from "@/lib/sustainable-travel";

describe("Sustainable Travel discovery", () => {
  it("keeps the five supplied collections in order", () => {
    expect(sustainableTravelPage.groups.map(group => group.id)).toEqual([
      "ecotourism",
      "community-based-tourism",
      "regenerative-tourism",
      "agritourism",
      "responsible-travel",
    ]);
  });

  it("shows category tabs only on the overview and records on dedicated pages", () => {
    expect(sustainableTravelPage.showAllTab).toBe(true);
    expect(sustainableTravelPage.recordsOnly).toBe(true);
  });

  it("connects every collection to real, unique existing records", () => {
    for (const group of sustainableTravelPage.groups) {
      expect(group.records.length, group.id).toBeGreaterThanOrEqual(5);
      expect(new Set(group.records.map(record => record.id)).size, group.id).toBe(group.records.length);
      expect(group.cover, group.id).toBeDefined();
    }
  });

  it("retains Abuko as an ecotourism record and genuine agritourism experiences", () => {
    const eco = sustainableTravelPage.groups.find(group => group.id === "ecotourism");
    const agri = sustainableTravelPage.groups.find(group => group.id === "agritourism");
    expect(eco?.records.some(record => record.id === "NATAA-ID-G012")).toBe(true);
    expect(agri?.records.some(record => record.id === "NATAA-REG006")).toBe(true);
    expect(agri?.records.some(record => record.id === "NATAA-EXP108")).toBe(true);
  });

  it("uses authentic credited photographs rather than the upload's illustrative images", () => {
    const photos = sustainableTravelPage.groups.flatMap(group => [group.cover, ...group.records.map(activityRecordPhoto)]);
    for (const photo of photos) {
      expect(photo).toBeDefined();
      expect(photo?.credit).not.toMatch(/AI-generated/i);
      expect(photo?.source).toMatch(/^https:\/\//);
    }
  });
});
