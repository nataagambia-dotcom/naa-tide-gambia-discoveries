import { describe, expect, it } from "vitest";
import { filterNatureWildlife, natureGroupPhoto, natureGroups, natureGroupSites, natureGroupTopics } from "@/lib/nature-wildlife";

describe("Nature & Wildlife collections", () => {
  it("keeps the five supplied collections in their designed order", () => {
    expect(natureGroups.map(group => group.id)).toEqual(["birding", "wildlife", "nature", "parks", "islands"]);
  });

  it("uses active registry places once per collection while allowing genuine overlap", () => {
    for (const group of natureGroups) {
      const sites = natureGroupSites(group.id);
      expect(sites.length).toBeGreaterThan(0);
      expect(new Set(sites.map(site => site.key)).size).toBe(sites.length);
    }
    expect(natureGroupSites("islands").some(site => site.key === "NATAA-ID-G063")).toBe(true);
    expect(natureGroupSites("nature").some(site => site.key === "NATAA-ID-G063")).toBe(true);
    expect(natureGroupSites("islands").some(site => ["NATAA-ID-G119", "NATAA-ID-G120"].includes(site.key))).toBe(false);
  });

  it("matches explicit birding places rather than every nature site", () => {
    const keys = natureGroupSites("birding").map(site => site.key);
    expect(keys).toContain("NATAA-ID-G030");
    expect(keys).toContain("NATAA-ID-G042");
    expect(keys).not.toContain("NATAA-ID-G016");
  });

  it("keeps parks, forests and wildlife attached to their stable registry keys", () => {
    const parkKeys = natureGroupSites("parks").map(site => site.key);
    expect(parkKeys).toEqual(expect.arrayContaining(["NATAA-ID-G012", "NATAA-ID-G019", "NATAA-ID-G083", "NATAA-ID-D015"]));
    expect(parkKeys).not.toContain("NATAA-ID-G111");
    expect(natureGroupSites("wildlife").map(site => site.key)).toEqual(expect.arrayContaining(["NATAA-ID-G012", "NATAA-ID-G019", "NATAA-ID-G105", "NATAA-ID-G111"]));
  });

  it("offers only topics represented in each collection and filters by existing records", () => {
    for (const group of natureGroups) {
      for (const topic of natureGroupTopics(group.id)) {
        expect(filterNatureWildlife(group.id, { topic }).length).toBeGreaterThan(0);
      }
    }
    expect(filterNatureWildlife("birding", { topic: "Birding" }).every(site => site.themes.includes("Birding") || site.categoryLabel === "Birding")).toBe(true);
    expect(filterNatureWildlife("parks", { q: "P077" }).map(site => site.key)).toEqual(["NATAA-ID-G012"]);
    expect(filterNatureWildlife("nature", { topic: "not-a-topic" }).length).toBe(natureGroupSites("nature").length);
  });

  it("uses real credited registry photographs for all five covers", () => {
    for (const group of natureGroups) {
      const photo = natureGroupPhoto(group.id);
      expect(photo?.url).toMatch(/^https:\/\//);
      expect(photo?.credit).toContain("Photo:");
      expect(photo?.credit).not.toContain("AI-generated");
    }
  });
});
