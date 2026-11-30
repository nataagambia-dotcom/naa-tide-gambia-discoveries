import { describe, expect, it } from "vitest";
import { beyondChapters, beyondCollections, beyondMenuTarget } from "@/lib/beyond";

describe("Gambia Beyond collection isolation", () => {
  it.each(["hidden-gems", "gambia-uncharted", "dark-tourism", "green-season", "nearby-escapes"])("keeps %s items in their original order and collection", slug => {
    const collection = beyondCollections.find(c => c.slug === slug);
    if (!collection) throw new Error(`Missing ${slug}`);
    const { introduction, chapters } = beyondChapters(collection);
    const blocks = [...introduction, ...chapters.flatMap(chapter => chapter.blocks)];
    const ids = blocks.flatMap(b => b.type === "item" ? [b.id] : []);
    expect(ids).toEqual(collection.blocks.flatMap(b => b.type === "item" ? [b.id] : []));
    expect(ids.length).toBe(collection.items.length);
    expect(ids.every(id => collection.items.some(item => item.id === id))).toBe(true);
  });
  it("opens Hidden Gems only from its menu", () => {
    expect(beyondMenuTarget(0, "The Hidden Gems Collection")?.slug).toBe("hidden-gems");
  });
});