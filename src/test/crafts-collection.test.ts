import { describe, expect, it } from "vitest";
import { craftsCollection } from "@/lib/crafts";
import { shownStoryGroups, storyExperiences, storyGroups } from "@/lib/story-collections";
import { storyCollectionFor } from "@/lib/story-registry";

describe("Collection D crafts", () => {
  it("lists the nine craft experiences once, in seven groups", () => {
    expect(storyGroups(craftsCollection).map(g => g.items.length)).toEqual([1, 1, 2, 2, 1, 1, 1]);
    expect(storyExperiences(craftsCollection).map(e => e.id)).toEqual(
      ["098", "099", "100", "101", "102", "103", "104", "105", "133"].map(n => `NATAA-EXP${n}`));
  });
  it("filters by craft group and finds the tailoring experience by ID", () => {
    expect(shownStoryGroups(craftsCollection, { section: "d4" }).flatMap(g => g.items.map(e => e.id))).toEqual(["NATAA-EXP099", "NATAA-EXP100"]);
    expect(shownStoryGroups(craftsCollection, { q: "EXP133" }).flatMap(g => g.items.map(e => e.title))).toEqual(["Create Your Own Traditional Gambian Outfit"]);
  });
  it("uses the story-first pages", () => { expect(storyCollectionFor("d")).toBe(craftsCollection); });
});
