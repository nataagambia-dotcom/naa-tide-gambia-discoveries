import { describe, expect, it } from "vitest";
import { rightTabs } from "@/lib/navigation";
import { storyMenuTarget } from "@/lib/stories";

describe("Stories destinations", () => {
  it("keeps Echoes in the Voices and Legends group with its original destination", () => {
    const group = rightTabs.find(tab => tab.slug === "stories")?.groups.find(g => g.title === "Voices & Legends");
    expect(group?.items).toContain("Echoes of the Past");
    expect(storyMenuTarget("Echoes of the Past")).toEqual({ slug: "echoes-of-the-past" });
  });
  it("removes the duplicate river group without breaking the other story destinations", () => {
    const groups = rightTabs.find(tab => tab.slug === "stories")?.groups ?? [];
    expect(groups.length).toBe(3);
    expect(groups.flatMap(g => g.items)).not.toContain("The River That Named a Nation");
    expect(storyMenuTarget("Gambian Folktales")).toEqual({ slug: "folktales" });
    expect(storyMenuTarget("Gambia Tourism News")).toEqual({ slug: "tourism-news" });
  });
});