import { describe, expect, it } from "vitest";
import { activityRecordPhoto, activityTopics, filterActivityRecords, type ActivityGroup, type ActivityGroupId, type ActivityPageDefinition } from "@/lib/activity-discovery";
import { relaxationPage } from "@/lib/relaxation";
import { dinePage } from "@/lib/dine";
import { sportsPage } from "@/lib/sports";
import { findSite } from "@/lib/tourism";
import { findTtd } from "@/lib/things-to-do";
import { findListing } from "@/lib/top-picks";
import { findExp, expSlug } from "@/lib/experience";

const pages = [relaxationPage, dinePage, sportsPage];

function group(page: ActivityPageDefinition, id: ActivityGroupId): ActivityGroup {
  const found = page.groups.find(item => item.id === id);
  if (!found) throw new Error(`Missing ${id}`);
  return found;
}

describe("Relaxation, Dine and Sports discovery", () => {
  it("keeps every supplied collection in its designed order", () => {
    expect(relaxationPage.groups.map(item => item.id)).toEqual(["wellness-spa", "romantic-escapes", "eco-retreats"]);
    expect(dinePage.groups.map(item => item.id)).toEqual(["restaurants", "local-food", "street-foods", "shopping", "after-dark"]);
    expect(sportsPage.groups.map(item => item.id)).toEqual(["golf", "cycling", "water-sports", "beach-sports", "wrestling", "football", "horse-riding", "running", "events", "fitness"]);
  });

  it("uses unique records that still exist in their original collections", () => {
    for (const page of pages) for (const item of page.groups) {
      expect(new Set(item.records.map(record => record.id)).size).toBe(item.records.length);
      for (const record of item.records) {
        if (record.kind === "site") expect(findSite(record.site.key)?.key).toBe(record.site.key);
        if (record.kind === "guide") expect(findTtd(record.collection.slug)?.guides).toContain(record.guide);
        if (record.kind === "listing") expect(findListing(record.listing.id)?.name).toBe(record.title);
        if (record.kind === "experience") expect(findExp(expSlug(record.experience.id))?.title).toBe(record.title);
      }
    }
  });

  it("keeps running honest and connects wrestling to the existing experience", () => {
    expect(group(sportsPage, "running").records).toEqual([]);
    expect(group(sportsPage, "wrestling").records.map(record => record.id)).toContain("NATAA-EXP132");
    expect(group(sportsPage, "events").records.map(record => record.id)).toContain("NATAA-EXP132");
  });

  it("opens the intended registered markets rather than unrelated place keys", () => {
    expect(group(dinePage, "shopping").records.filter(record => record.kind === "site").map(record => record.title)).toEqual([
      "Albert Market",
      "Serekunda Market",
      "Serekunda Craft & Textile Market (Serekunda)",
      "Fajara Craft Market (Fajara)",
      "Brikama Woodcarving Market",
      "Juffureh Women’s Handcraft Market",
    ]);
  });

  it("offers only represented topics and searches existing IDs and names", () => {
    for (const page of pages) for (const item of page.groups) {
      for (const topic of activityTopics(item)) expect(filterActivityRecords(item, { topic }).length).toBeGreaterThan(0);
    }
    expect(filterActivityRecords(group(dinePage, "restaurants"), { q: "Gusto" }).map(record => record.id)).toEqual(["NTB-0036"]);
    expect(filterActivityRecords(group(dinePage, "local-food"), { q: "NATAA-FOOD001" }).map(record => record.id)).toEqual(["NATAA-FOOD001"]);
    expect(filterActivityRecords(group(sportsPage, "golf"), { q: "Fajara Club" }).map(record => record.id)).toEqual(["NATAA-ID-G022"]);
    expect(filterActivityRecords(group(dinePage, "local-food"), { topic: "not-a-topic" }).length).toBe(group(dinePage, "local-food").records.length);
  });

  it("supports long local-food results without duplicating food records", () => {
    const local = group(dinePage, "local-food");
    expect(local.records.length).toBeGreaterThan(40);
    expect(filterActivityRecords(local, { q: "Afra" })).toEqual([]);
    expect(group(dinePage, "street-foods").records.map(record => record.id)).toContain("NATAA-FOOD024");
  });

  it("uses authentic credited imagery and labels reused area photographs", () => {
    for (const page of pages) for (const item of page.groups) {
      if (item.cover) {
        expect(item.cover.credit).toContain("Photo:");
        expect(item.cover.credit).not.toContain("AI-generated");
      }
      for (const record of item.records) {
        const photo = activityRecordPhoto(record);
        if (photo) expect(photo.credit).not.toContain("AI-generated");
      }
    }
    const restaurant = group(dinePage, "restaurants").records.find(record => record.id === "NTB-0036");
    if (!restaurant) throw new Error("Missing restaurant");
    expect(activityRecordPhoto(restaurant)?.contextLabel).toBe("Area photo · Kololi");
  });
});
