import { describe, expect, it } from "vitest";
import { activityRecordPhoto, validateActivitySearch } from "@/lib/activity-discovery";
import { micePage } from "@/lib/mice";

describe("MICE existing-record discovery", () => {
  it("accepts each of the five supplied categories as shareable URL state", () => {
    expect(micePage.groups.map(group => group.id)).toEqual(["meetings-conferences", "incentive-travel", "exhibitions-trade-shows", "corporate-retreats", "business-travel"]);
    for (const group of micePage.groups) expect(validateActivitySearch({ group: group.id }).group).toBe(group.id);
  });
  it("uses existing unique guides and accommodation records without invented events", () => {
    expect(micePage.groups.map(group => group.records.length)).toEqual([2, 3, 1, 3, 4]);
    for (const group of micePage.groups) {
      expect(new Set(group.records.map(record => record.id)).size).toBe(group.records.length);
      for (const record of group.records) expect(["guide", "listing"]).toContain(record.kind);
    }
    expect(micePage.groups[2]?.records[0]?.id).toBe("mice-and-business:Exhibition Spaces & Organisers");
  });
  it("reuses credited photographs with an honest context label for exhibitions", () => {
    for (const group of micePage.groups) {
      expect(group.cover).toBeDefined();
      for (const photo of [group.cover, ...group.records.map(activityRecordPhoto)]) {
        expect(photo?.credit).toBeTruthy();
        expect(photo?.credit).not.toMatch(/AI-generated/i);
        expect(photo?.source).toMatch(/^https:\/\//);
      }
    }
    expect(micePage.groups[2]?.cover?.contextLabel).toMatch(/not a trade-show/);
  });
});