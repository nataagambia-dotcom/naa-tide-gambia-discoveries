import { describe, expect, it } from "vitest";
import { expsInCollection } from "@/lib/experience";
import { musicCollection } from "@/lib/music";
import { shownStoryGroups, storyExperiences, storyGroups } from "@/lib/story-collections";
import { storyCollectionFor, validateStorySearch } from "@/lib/story-registry";

describe("Music, dance and performing arts collection", () => {
  it("splits the 26 experiences into five groups with each experience in exactly one", () => {
    expect(storyGroups(musicCollection).map(g => g.items.length)).toEqual([10, 4, 5, 5, 2]);
    expect(storyExperiences(musicCollection).map(e => e.id)).toEqual(expsInCollection("C").map(e => e.id));
  });
  it("shows only the chosen group and searches by NaTAA ID", () => {
    expect(shownStoryGroups(musicCollection, { section: "c5" }).flatMap(g => g.items.map(e => e.id))).toEqual(["NATAA-EXP095", "NATAA-EXP096"]);
    expect(shownStoryGroups(musicCollection, { q: "NATAA-EXP076" }).flatMap(g => g.items.map(e => e.id))).toEqual(["NATAA-EXP076"]);
  });
  it("ignores a group from another collection or an unknown one in shared links", () => {
    expect(shownStoryGroups(musicCollection, { section: "b1" }).length).toBe(5);
    expect(validateStorySearch({ section: "c9", q: "kora" })).toEqual({ q: "kora" });
    expect(validateStorySearch({ section: "C2" })).toEqual({ section: "c2" });
  });
  it("uses the story-first design for every collection from B to I, and not for weddings", () => {
    expect(["A", "B", "C", "D", "E", "F", "G", "H", "I"].map(code => !!storyCollectionFor(code))).toEqual([false, true, true, true, true, true, true, true, true]);
  });
});
