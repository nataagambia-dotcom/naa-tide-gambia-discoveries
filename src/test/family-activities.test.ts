import { describe, expect, it } from "vitest";
import { familyPage } from "@/lib/family";

describe("Family Activities", () => {
  it("keeps the eight supplied categories in order", () => {
    expect(familyPage.groups.map(g => g.id)).toEqual(["family-days-out", "kids-activities", "educational", "family-attractions", "wildlife-nature", "family-beach", "family-adventures", "family-culture"]);
  });
  it("connects every category to existing records without duplicates inside a category", () => {
    for (const g of familyPage.groups) {
      expect(g.records.length, g.id).toBeGreaterThanOrEqual(3);
      expect(new Set(g.records.map(r => r.id)).size).toBe(g.records.length);
    }
  });
  it("shows only its own records on dedicated pages", () => {
    expect(familyPage.recordsOnly).toBe(true);
  });
});
