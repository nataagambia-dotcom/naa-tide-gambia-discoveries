import { describe, expect, it } from "vitest";
import { findSite } from "@/lib/tourism";
import { findTtd } from "@/lib/things-to-do";
import { softAdventureGroupsFor, softAdventureStyles, filterSoftAdventure, softAdventureGroup, softAdventureGroupPhoto, softAdventureGroups, softAdventureRecordPhoto, softAdventureRecords, softAdventureTopics } from "@/lib/soft-adventure";

describe("Soft Adventure collections", () => {
  it("keeps Backpacking first, then the ten supplied collections in their designed order", () => {
    expect(softAdventureGroups.map(group => group.id)).toEqual(["backpacking", "hiking", "cycling", "forest-walks", "off-road", "cultural-tours", "town-village", "camping", "glamping", "donkey-cart", "road-trips"]);
  });

  it("uses only existing guides and active registry places without duplication", () => {
    for (const group of softAdventureGroups) {
      const records = softAdventureRecords(group.id);
      expect(new Set(records.map(record => record.id)).size).toBe(records.length);
      for (const record of records) {
        if (record.kind === "site") expect(findSite(record.site.key)?.key).toBe(record.site.key);
        else expect(findTtd(record.collection.slug)?.guides).toContain(record.guide);
      }
    }
    expect(softAdventureRecords("hiking").some(record => record.id === "NATAA-ID-G019")).toBe(true);
    expect(softAdventureRecords("forest-walks").some(record => record.id === "NATAA-ID-G019")).toBe(true);
  });

  it("keeps unverified glamping and donkey-cart activities empty", () => {
    expect(softAdventureRecords("glamping")).toEqual([]);
    expect(softAdventureRecords("donkey-cart")).toEqual([]);
    expect(softAdventureRecords("camping").map(record => record.id)).toEqual(["NATAA-ID-G112", "NATAA-ID-G137"]);
    expect(softAdventureGroup("camping").note).toContain("not confirmed");
  });

  it("offers only represented topics and searches existing records", () => {
    for (const group of softAdventureGroups) {
      for (const topic of softAdventureTopics(group.id)) {
        expect(filterSoftAdventure(group.id, { topic }).length).toBeGreaterThan(0);
      }
    }
    expect(filterSoftAdventure("cycling", { q: "Countryside" }).map(record => record.title)).toEqual(["Countryside Cycling"]);
    expect(filterSoftAdventure("forest-walks", { q: "P077" }).map(record => record.id)).toEqual(["NATAA-ID-G012"]);
    expect(filterSoftAdventure("hiking", { topic: "not-a-topic" }).length).toBe(softAdventureRecords("hiking").length);
  });

  it("uses real credited photographs and leaves unavailable covers honest", () => {
    for (const group of softAdventureGroups) {
      const cover = softAdventureGroupPhoto(group.id);
      if (cover) {
        expect(cover.credit).toContain("Photo:");
        expect(cover.credit).not.toContain("AI-generated");
      }
      for (const record of softAdventureRecords(group.id)) {
        const photo = softAdventureRecordPhoto(record);
        if (photo) expect(photo.credit).not.toContain("AI-generated");
      }
    }
    expect(softAdventureGroupPhoto("glamping")).toBeUndefined();
    expect(softAdventureGroupPhoto("donkey-cart")).toBeUndefined();
  });

  it("gives every overview filter its own collections and leaves none unfiltered", () => {
    for (const style of softAdventureStyles) expect(softAdventureGroupsFor(style.id).length).toBeGreaterThan(0);
    for (const group of softAdventureGroups) expect(group.styles.length).toBeGreaterThan(0);
    expect(softAdventureGroupsFor("on-wheels").map(group => group.id)).toEqual(["cycling", "off-road", "donkey-cart", "road-trips"]);
    expect(softAdventureGroupsFor().length).toBe(softAdventureGroups.length);
  });

  it("sends Backpacking to its own page", () => {
    expect(softAdventureGroup("backpacking").page).toBe("/things-to-do/backpacking");
    expect(softAdventureRecords("backpacking")).toEqual([]);
  });
});
