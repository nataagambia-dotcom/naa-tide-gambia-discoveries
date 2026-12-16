import { describe, expect, it } from "vitest";
import { rightTabs } from "@/lib/navigation";
import { storyMenuTarget, storySections, storyTopicCollections } from "@/lib/stories";

describe("Stories destinations", () => {
  it.each(storySections)("keeps $title topics within their own collection", section => {
    for (const sub of section.subs) {
      if (section.tabGroups[0]?.tabs.includes(sub.title)) expect(storyTopicCollections(section, sub.title).map(item => item.title)).toEqual([sub.title]);
    }
    expect(storyTopicCollections(section, "unrelated topic")).toEqual([]);
    expect(storyTopicCollections(section)).toEqual(section.subs);
  });
  it("finds the news sub-collections by topic instead of their tab position", () => {
    const news = storySections.find(section => section.slug === "tourism-news")!;
    expect(storyTopicCollections(news, "Beyond the Headlines").map(sub => sub.title)).toEqual(["Beyond the Headlines"]);
    expect(storyTopicCollections(news, "Festivals & Events").map(sub => sub.title)).toEqual(["Culture, Events & Conservation"]);
  });
  it("offers the five owner-approved Stories destinations without duplicating the river group", () => {
    const groups = rightTabs.find(tab => tab.slug === "stories")?.groups ?? [];
    expect(groups.length).toBe(5);
    expect(groups.map(g => g.items[0])).toEqual(["historians-chair", "legends-icons", "folktales", "archive-gallery", "tourism-news"]);
    expect(storyMenuTarget("The Historical Chair")).toEqual({ slug: "historians-chair" });
    expect(groups.flatMap(g => g.items)).not.toContain("The River That Named a Nation");
    expect(storyMenuTarget("Gambian Folktales")).toEqual({ slug: "folktales" });
    expect(storyMenuTarget("Gambia Tourism News")).toEqual({ slug: "tourism-news" });
  });
});