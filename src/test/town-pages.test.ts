import { describe, expect, it } from "vitest";
import { discoverTowns, townFilters, townItems } from "@/lib/discover";
import { townHero } from "@/lib/town-media";

describe("Town destination pages", () => {
  it("never offers an empty filter tab", () => {
    for (const town of discoverTowns) {
      const keys = new Set(townItems(town).map(item => item.key));
      for (const filter of townFilters(town)) {
        expect(filter.keys.size, `${town.name} · ${filter.name}`).toBeGreaterThan(0);
        for (const key of filter.keys) expect(keys.has(key), `${town.name} · ${filter.name} · ${key}`).toBe(true);
      }
    }
  });

  it("shows only an All tab when a town's places fit no category", () => {
    const essau = discoverTowns.find(town => town.slug === "essau")!;
    expect(townItems(essau)).toHaveLength(1);
    expect(townFilters(essau)).toHaveLength(0);
  });

  it("offers Gambia Beyond only when the town has Beyond stories", () => {
    for (const town of discoverTowns) expect(townFilters(town).some(filter => filter.id === "gambia-beyond")).toBe(town.beyond.length > 0);
  });

  it("gives every town on the map a credited hero photo", () => {
    for (const town of discoverTowns) {
      const hero = townHero(town.slug);
      expect(hero?.src, town.name).toBeTruthy();
      expect(hero?.credit, town.name).toBeTruthy();
    }
  });
});
