import { describe, expect, it } from "vitest";
import { filterIslands, islands, islandsAwaitingIds } from "@/lib/islands";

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
  it("shows approved classifications for the two reserved identities", () => {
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
  it("keeps only Elephant and Dankunku reserved without registering them", () => {
    expect(islandsAwaitingIds.map(island => island.name)).toEqual(["Elephant Island", "Dankunku Island"]);
    expect(islandsAwaitingIds.every(island => island.siteKey === null)).toBe(true);
    expect(islands.find(island => island.name === "Dankunku Island")?.site).toBeUndefined();
    expect(islandsAwaitingIds.map(island => [island.reservation?.registryId, island.reservation?.number])).toEqual([["NATAA ID-P076", 212], ["NATAA ID-G122", 213]]);
  });
  it.each(["Banjul", "Bathurst", "St Mary's Island", "6", "NATAA ID-P006"])("finds the same island capital with %s", q => {
    expect(filterIslands(q).map(island => island.site?.key)).toContain("NATAA-ID-P006");
  });
  it("finds Bijol by its list number and corrected ID", () => {
    expect(filterIslands("90").map(island => island.name)).toEqual(["Bijol Islands"]);
    expect(filterIslands("NATAA ID-G063").map(island => island.name)).toEqual(["Bijol Islands"]);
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
