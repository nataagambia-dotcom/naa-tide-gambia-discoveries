import { describe, expect, it } from "vitest";
import { communityCollection } from "@/lib/community-life";
import { shownStoryGroups, storyExperiences, storyGroups } from "@/lib/story-collections";
import { storyCollectionFor } from "@/lib/story-registry";

describe("Collection E community life", () => {
  it("lists the seven existing experiences, one per filter", () => {
    expect(storyGroups(communityCollection).map(g => g.items.length)).toEqual([1, 1, 1, 1, 1, 1, 1]);
    expect(storyExperiences(communityCollection).map(e => e.id)).toEqual(["106", "107", "108", "109", "110", "111", "112"].map(n => `NATAA-EXP${n}`));
  });
  it("filters to one experience and shows the owner's quote only on traditional games", () => {
    expect(shownStoryGroups(communityCollection, { section: "e4" }).flatMap(g => g.items.map(e => e.id))).toEqual(["NATAA-EXP109"]);
    const boxes = storyExperiences(communityCollection).filter(e => communityCollection.infoBox?.(e)).map(e => e.id);
    expect(boxes).toEqual(["NATAA-EXP112"]);
  });
  it("shows Rural Women as the sixth experience, as the owner chose", () => {
    expect(storyGroups(communityCollection)[5]?.items.map(e => e.title)).toEqual(["Experience a Day in the Life of Gambian Rural Women"]);
  });
  it("uses the story-first pages", () => { expect(storyCollectionFor("e")).toBe(communityCollection); });
});
