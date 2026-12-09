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
  it("keeps Echoes in the Voices and Legends group with its original destination", () => {
    const group = rightTabs.find(tab => tab.slug === "stories")?.groups.find(g => g.title === "Voices & Legends");
    expect(group?.items).toContain("Echoes of the Past");
    expect(storyMenuTarget("Echoes of the Past")).toEqual({ slug: "echoes-of-the-past" });
  });
  it("removes the duplicate river group without breaking the other story destinations", () => {
    const groups = rightTabs.find(tab => tab.slug === "stories")?.groups ?? [];
    expect(groups.length).toBe(4);
    expect(groups.find(g => g.title === "Hall of Gambian Legends & Icons")?.items).toEqual(["Hall of Gambian Legends & Icons"]);
    expect(storyMenuTarget("The Historical Chair")).toEqual({ slug: "historians-chair" });
    expect(groups.flatMap(g => g.items)).not.toContain("The River That Named a Nation");
    expect(storyMenuTarget("Gambian Folktales")).toEqual({ slug: "folktales" });
    expect(storyMenuTarget("Gambia Tourism News")).toEqual({ slug: "tourism-news" });
  });
});