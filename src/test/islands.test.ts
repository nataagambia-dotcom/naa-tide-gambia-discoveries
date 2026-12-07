import { describe, expect, it } from "vitest";
import { filterIslands, islands, islandsAwaitingIds } from "@/lib/islands";
import { filterTier, findTier } from "@/lib/classification";
import themeRecords from "@/data/themes.json";

describe("Hidden Islands registry integrity", () => {
  it("keeps all 27 manuscript entries with distinct collection slugs", () => {
    expect(islands).toHaveLength(27);
    expect(new Set(islands.map(island => island.slug)).size).toBe(27);
  });
  it("resolves every displayed identity from the master registry or approved reservations", () => {
    for (const island of islands) {
      expect(island.registryId).toBe(island.site ? island.site.registryId ?? island.site.manuscriptId : island.reservation?.registryId);
      expect(island.registryId).toMatch(/^NATAA[ -]ID-[DPG]\d{3}$/);
      expect(island.number).toBe(island.site?.number ?? island.reservation?.number);
      expect(island.classification).toBe(island.site?.classification ?? island.reservation?.classification);
      expect(["Diamond", "Platinum", "Gold"]).toContain(island.classification);
    }
  });
  it("shows approved classifications for Elephant and Dankunku", () => {
    expect(islands.find(island => island.name === "Elephant Island")?.classification).toBe("Platinum");
    expect(islands.find(island => island.name === "Dankunku Island")?.classification).toBe("Gold");
  });
  it.each([
    ["Banjul", "P006", 6], ["Bijol", "G063", 90], ["Jinack", "G070", 109],
    ["Dog Island", "G081", 128], ["Kunta Kinteh", "D001", 105],
    ["Baboon", "G105", 180], ["Janjanbureh", "P050", 148],
  ])("resolves %s against the master instead of submitted IDs", (name, id, number) => {
    const island = islands.find(item => item.name.includes(String(name)));
    expect(island?.site?.key).toBe(`NATAA-ID-${id}`);
    expect(Number(island?.site?.number)).toBe(number);
  });
  it("activates both approved identities while preserving uncertainty notes and separate records", () => {
    expect(islandsAwaitingIds).toEqual([]);
    const elephant = islands.find(island => island.name === "Elephant Island")!;
    const dankunku = islands.find(island => island.name === "Dankunku Island")!;
    expect([elephant.site?.key, elephant.site?.number, elephant.site?.classification]).toEqual(["NATAA-ID-P076", 212, "Platinum"]);
    expect([dankunku.site?.key, dankunku.site?.number, dankunku.site?.classification]).toEqual(["NATAA-ID-G122", 213, "Gold"]);
    expect(elephant.site?.coords).toBeNull();
    expect(dankunku.site?.coords).toBeNull();
    expect(elephant.site?.description).toContain("location and mapped namesake remain unresolved");
    expect(dankunku.site?.description).toContain("not Dankunku Wetlands");
    expect(elephant.identityReviewNote).toBeTruthy();
    expect(dankunku.identityReviewNote).toBeTruthy();
  });
  it.each(["Banjul", "Bathurst", "St Mary's Island", "6", "NATAA ID-P006"])("finds the same island capital with %s", q => {
    expect(filterIslands(q).map(island => island.site?.key)).toContain("NATAA-ID-P006");
  });
  it("finds Bijol by its list number and corrected ID", () => {
    expect(filterIslands("90").map(island => island.name)).toEqual(["Bijol Islands"]);
    expect(filterIslands("NATAA ID-G063").map(island => island.name)).toEqual(["Bijol Islands"]);
  });
  it.each([["212", "Elephant Island"], ["P076", "Elephant Island"], ["213", "Dankunku Island"], ["G122", "Dankunku Island"]])("finds activated island %s", (query, name) => {
    expect(filterIslands(query).map(island => island.name)).toEqual([name]);
  });
  it("includes activated islands in their classification and island theme discovery", () => {
    expect(filterTier(findTier("platinum")!, { q: "P076" }).map(site => site.key)).toEqual(["NATAA-ID-P076"]);
    expect(filterTier(findTier("gold")!, { q: "G122" }).map(site => site.key)).toEqual(["NATAA-ID-G122"]);
    const islandKeys = themeRecords.find(theme => theme.slug === "rivers-wetlands")!.categories.find(category => category.name === "Islands")!.siteKeys;
    expect(islandKeys).toContain("NATAA-ID-P076");
    expect(islandKeys).toContain("NATAA-ID-G122");
  });
  it("filters interests and accepts an unknown filter as All", () => {
    expect(filterIslands("", "History").every(island => island.interests.includes("History"))).toBe(true);
    expect(filterIslands("", "unknown")).toHaveLength(27);
  });
});
describe("Owner-approved new island registrations", () => {
  it.each([
    ["Chitabong Island", "G118", 208], ["Daranka Island", "G119", 209],
    ["Lamin Island", "G120", 210], ["Pelican Island", "G121", 211],
    ["Little Pappa Island", "G123", 214], ["N’Jubdu Island", "G124", 215],
    ["Pappa Island", "G125", 216], ["Ba Faraba Island", "G126", 217],
    ["Pasul Island", "G127", 218], ["Pasari Island", "G128", 219],
    ["Deer Islands", "G129", 220], ["Bird Island", "G130", 221],
    ["Brikama Island", "G131", 222], ["Mimang Island", "G132", 223],
    ["Kayai Islands", "G133", 224], ["Kajakat Island", "G134", 225],
    ["Pangon Island", "G135", 226], ["Sansankoto Island", "G136", 227],
  ])("registers %s with its approved ID and number", (name, id, number) => {
    const island = islands.find(item => item.name === name);
    expect(island?.site?.key).toBe(`NATAA-ID-${id}`);
    expect(island?.site?.number).toBe(number);
    expect(island?.site?.classification).toBe("Gold");
    expect(island?.site?.photos).toHaveLength(3);
    expect(filterIslands(String(number)).map(item => item.name)).toEqual([name]);
  });
});
