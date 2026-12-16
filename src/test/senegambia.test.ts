import { describe, expect, it } from "vitest";
import { findBeyond } from "@/lib/beyond";
import { corridors, corridorsFor, isCorridorFilter, senegalDestinations, senegambiaNews, travelModes } from "@/lib/senegambia";
import { tourismSites } from "@/lib/tourism";
import ticker from "@/data/tourism-news.json";

describe("Nearby Escapes: Senegambia", () => {
  it("offers sea, air and road from Banjul to Dakar with the owner's travel times", () => {
    expect(travelModes.map(mode => [mode.id, mode.time])).toEqual([["sea", "About 3–4 hours"], ["air", "About 45 minutes"], ["road", "About 4–5 hours"]]);
  });
  it("keeps the four corridors and filters them by direction and trip length", () => {
    expect(corridorsFor().map(c => c.id)).toEqual(["fathala-saloum", "casamance-coast", "megaliths-loop", "dakar-goree"]);
    expect(corridorsFor("north").map(c => c.id)).toEqual(["fathala-saloum", "megaliths-loop", "dakar-goree"]);
    expect(corridorsFor("south").map(c => c.id)).toEqual(["casamance-coast"]);
    expect(corridorsFor("quick").map(c => c.id)).toEqual(["fathala-saloum"]);
    expect(corridorsFor("overland").map(c => c.id)).toEqual(["casamance-coast", "megaliths-loop", "dakar-goree"]);
    expect(isCorridorFilter("east")).toBe(false);
  });
  it("links every corridor stop to a real Nearby Escapes story or active registered place, with a credited photo", () => {
    const escapes = findBeyond("nearby-escapes");
    for (const corridor of corridors) {
      expect(corridor.places.map(place => place.id)).toEqual(corridor.escapes);
      expect(corridor.sites.map(site => site.key)).toEqual(corridor.siteKeys);
      for (const id of corridor.escapes) expect(escapes?.items.some(item => item.id === id)).toBe(true);
      for (const key of corridor.siteKeys) expect(tourismSites.some(site => site.key === key)).toBe(true);
      expect(corridor.photo?.credit).toBeTruthy();
    }
  });
  it("lists the Senegal destinations once each, including the Lompoul Desert, and leaves Little Ghana in The Gambia", () => {
    const ids = senegalDestinations.map(place => place.id);
    expect(ids).toHaveLength(20);
    expect(new Set(ids).size).toBe(20);
    expect(ids).toContain("lompoul-desert");
    expect(ids).not.toContain("little-ghana-in-the-gambia");
    expect(ids.slice(0, 3)).toEqual(["dakar", "goree-island", "lompoul-desert"]);
  });
  it("describes the Lompoul Desert in the owner's words", () => {
    expect(findBeyond("nearby-escapes")?.items.find(item => item.id === "lompoul-desert")?.paras[0]).toBe("The Lompoul Desert (Désert de Lompoul) is a compact, 18-square-kilometer expanse of orange-gold sand dunes located in northwestern Senegal, roughly halfway between Dakar and Saint-Louis.");
  });
  it("publishes the ferry and joint tourism updates with their sources and in the news ticker", () => {
    expect(senegambiaNews.map(article => article.slug)).toEqual(["banjul-dakar-sea-link", "gambia-senegal-joint-tourism"]);
    for (const article of senegambiaNews) expect(article.sources.length).toBeGreaterThanOrEqual(4);
    expect(ticker.slice(0, 2).map(item => item.to)).toEqual(["/travel-news/banjul-dakar-sea-link", "/travel-news/gambia-senegal-joint-tourism"]);
  });
});
