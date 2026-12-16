import { describe, expect, it } from "vitest";
import { findBeyond } from "@/lib/beyond";
import { escapeChapters, escapeGroups, escapeMapLink } from "@/lib/nearby-escapes";

describe("Nearby Escapes destination grouping", () => {
  it("keeps Little Ghana separate from international escapes", () => {
    expect(escapeGroups.find(g => g.id === "little-ghana")?.items).toEqual(["little-ghana-in-the-gambia"]);
  });
  it("includes exactly the six close cross-border escapes", () => {
    expect(escapeGroups.find(g => g.id === "cross-border")?.items).toEqual(["fathala-wildlife-reserve", "saloum-delta", "toubacouta", "missirah", "sipo-island", "kousmar-island"]);
  });
  it("includes the three southern Senegal destinations", () => {
    expect(escapeGroups.find(g => g.id === "southern-senegal")?.items).toEqual(["kafountine", "cap-skirring", "oussouye-jola-cultural-landscapes"]);
  });
  it("puts Lake Retba before Bandia in Dakar and Surrounds", () => {
    expect(escapeGroups.find(g => g.id === "dakar")?.items).toEqual(["dakar", "african-renaissance-monument", "museum-of-black-civilisations", "goree-island", "lake-retba", "bandia-wildlife-reserve"]);
  });
  it("starts extended adventures with Saint-Louis", () => {
    expect(escapeGroups.find(g => g.id === "extended")?.items).toEqual(["saint-louis", "lompoul-desert", "dindefelo-waterfalls", "bassari-country", "niokolo-koba-national-park"]);
  });
  it("includes all 21 destinations once and isolates a chosen group", () => {
    const collection = findBeyond("nearby-escapes");
    if (!collection) throw new Error("Nearby Escapes missing");
    const allIds = escapeChapters(collection, "").flatMap(c => c.blocks.map(b => b.id));
    expect(allIds).toHaveLength(21);
    expect(new Set(allIds).size).toBe(21);
    expect(escapeChapters(collection, "southern-senegal").flatMap(c => c.blocks.map(b => b.id))).toEqual(["kafountine", "cap-skirring", "oussouye-jola-cultural-landscapes"]);
  });
  it("opens the islands themselves rather than their road-transfer gateways", () => {
    expect(escapeMapLink("goree-island")).toBe("https://www.google.com/maps/search/?api=1&query=Goree%20Island%2C%20Senegal");
    expect(escapeMapLink("sipo-island")).toBe("https://www.google.com/maps/search/?api=1&query=Sipo%20Island%2C%20Senegal");
    expect(escapeMapLink("kousmar-island")).toBe("https://www.google.com/maps/search/?api=1&query=Ile%20de%20Kousmar%2C%20Senegal");
  });
});