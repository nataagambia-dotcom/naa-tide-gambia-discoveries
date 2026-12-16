import { describe, expect, it } from "vitest";
import { faithCollection, festivalsCollection, skillsCollection, sportsCollection } from "@/lib/hosted-collections";
import { shownStoryGroups, storyExperiences, storyGroupOf, storyGroups, storyThemeVars } from "@/lib/story-collections";

const ids = (from: number, count: number) => Array.from({ length: count }, (_, i) => `NATAA-EXP${from + i}`);

describe("Collections F to I", () => {
  it("keeps each collection's registered experiences and IDs", () => {
    expect(storyExperiences(faithCollection).map(e => e.id)).toEqual([...ids(113, 8), "NATAA-EXP134", "NATAA-EXP135"]);
    expect(storyExperiences(festivalsCollection).map(e => e.id)).toEqual(ids(121, 5));
    expect(storyExperiences(skillsCollection).map(e => e.id)).toEqual(ids(126, 6));
    expect(storyExperiences(sportsCollection).map(e => e.id)).toEqual(["NATAA-EXP132"]);
  });
  it("splits festivals into three festivals and two celebrations", () => {
    expect(storyGroups(festivalsCollection).map(g => [g.short, g.items.length])).toEqual([["Festivals", 3], ["Celebrations", 2]]);
    expect(shownStoryGroups(festivalsCollection, { section: "g2" }).flatMap(g => g.items.map(e => e.id))).toEqual(["NATAA-EXP124", "NATAA-EXP125"]);
  });
  it("uses the owner's titles for the Islamic wedding and knowledge experiences", () => {
    expect(storyGroups(faithCollection)[6]?.items.map(e => e.title)).toEqual(["Discover the Traditions of a Gambian Islamic Wedding"]);
    expect(storyGroups(skillsCollection).slice(2, 4).flatMap(g => g.items.map(e => e.title))).toEqual(["Discover the Ancestral Farming Wisdom of The Gambia", "Keepers of Family & Community Knowledge"]);
  });
  it("states that hunting heritage offers no live hunting", () => {
    const hunting = storyExperiences(skillsCollection).find(e => e.id === "NATAA-EXP131");
    expect(hunting && skillsCollection.infoBox?.(hunting)?.paragraphs.join(" ")).toContain("No live hunting");
  });
  it("finds an experience's group from a copy of the record, as a freshly loaded page supplies", () => {
    const boreh = storyExperiences(sportsCollection)[0];
    expect(boreh && storyGroupOf(sportsCollection, { ...boreh })?.short).toBe("Boreh Wrestling");
  });
  it("turns theme values into CSS variables", () => { expect(storyThemeVars(sportsCollection)["--t-cols"]).toBe("3"); });
});
