import { describe, expect, it } from "vitest";
import { culinaryExperiences, culinaryGroups, ingredientsHeading, shownCulinaryGroups, validateCulinarySearch } from "@/lib/culinary";
import { expsInCollection } from "@/lib/experience";

describe("Culinary collections", () => {
  it("splits the 53 food experiences into five collections in the presented order", () => {
    expect(culinaryGroups().map(g => [g.code, g.items.length])).toEqual([["B1", 13], ["B2", 23], ["B3", 5], ["B4", 7], ["B5", 5]]);
    expect(culinaryGroups()[0]?.name).toBe("A Gambian Morning — Traditional Breakfast Experience");
  });
  it("places every food experience in exactly one collection and keeps its ID", () => {
    expect(culinaryExperiences().map(e => e.id).sort()).toEqual(expsInCollection("B").map(e => e.id).sort());
    expect(culinaryExperiences()[0]?.id).toBe("NATAA-EXP042");
  });
  it("shows only the chosen collection and ignores unknown ones in shared links", () => {
    expect(shownCulinaryGroups({ section: "b5" }).map(g => g.code)).toEqual(["B5"]);
    expect(validateCulinarySearch({ section: "b9", q: "domoda" })).toEqual({ q: "domoda" });
    expect(shownCulinaryGroups({}).length).toBe(5);
  });
  it("searches by name or NaTAA ID within the collections", () => {
    expect(shownCulinaryGroups({ q: "NATAA-EXP019" }).flatMap(g => g.items.map(e => e.id))).toEqual(["NATAA-EXP019"]);
    expect(shownCulinaryGroups({ q: "wonjo", section: "b1" }).flatMap(g => g.items)).toEqual([]);
  });
  it("names the ingredients panel for drinks, grains and dishes", () => {
    expect(ingredientsHeading("B5")).toBe("Ingredients & drink-making tools");
    expect(ingredientsHeading("B3")).toBe("Materials, grains & traditional tools");
    expect(ingredientsHeading("B2")).toBe("Ingredients & kitchen utensils");
  });
});
