import { describe, expect, it } from "vitest";
import { filterIslands, islands, islandsAwaitingIds } from "@/lib/islands";

describe("Hidden Islands registry integrity", () => {
  it("keeps all 27 manuscript entries with distinct collection slugs", () => {
    expect(islands).toHaveLength(27);
    expect(new Set(islands.map(island => island.slug)).size).toBe(27);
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
  it("flags twenty unmatched islands without inventing registration", () => {
    expect(islandsAwaitingIds).toHaveLength(20);
    expect(islandsAwaitingIds.every(island => island.siteKey === null)).toBe(true);
    expect(islands.find(island => island.name === "Dankunku Island")?.site).toBeUndefined();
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