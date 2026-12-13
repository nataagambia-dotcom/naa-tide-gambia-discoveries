import { describe, expect, it } from "vitest";
import { wonderPlaces, wonderProgress, wonderQuizScore } from "@/lib/wonders-discovery";
import { wonders } from "@/lib/wonders";

describe("Wonders registry connections", () => {
  it("connects every wonder to existing registered places without duplicates", () => {
    for (const wonder of wonders) {
      const places = wonderPlaces(wonder.id);
      expect(places.length).toBeGreaterThan(0);
      expect(new Set(places.map(site => site.key)).size).toBe(places.length);
      expect(places.every(site => !!site.registryId)).toBe(true);
    }
  });
  it("requires every collection place for a completed stamp", () => {
    const keys = wonderPlaces("roofs").map(site => site.key);
    expect(wonderProgress(keys.slice(1)).find(item => item.id === "roofs")?.complete).toBe(false);
    expect(wonderProgress(keys).find(item => item.id === "roofs")?.complete).toBe(true);
    expect(wonderProgress([]).every(item => !item.complete)).toBe(true);
  });
  it("counts new public identities and old saved identities only once", () => {
    expect(wonderProgress(["NATAA-ID-P079", "NATAA-ID-G072"]).find(item => item.id === "niumi-biosphere")?.count).toBe(1);
  });
  it("scores the six supplied answers once without rewarding missing answers", () => {
    expect(wonderQuizScore([])).toBe(0);
    expect(wonderQuizScore([0, 1, 2, 0, 1, 2])).toBe(6);
    expect(wonderQuizScore([1, 0, 0, 1, 0, 0])).toBe(0);
  });
});
