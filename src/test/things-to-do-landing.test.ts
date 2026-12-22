import { describe, expect, it } from "vitest";
import { leftTabs, thingsToDoCategories } from "@/lib/navigation";

describe("Things to Do landing", () => {
  it("shows exactly the Things to Do menu categories, in menu order", () => {
    const menu = leftTabs.find(tab => tab.slug === "things-to-do")!.groups;
    expect(thingsToDoCategories.map(category => category.title)).toEqual(menu.map(group => group.title));
    expect(thingsToDoCategories.length).toBeGreaterThanOrEqual(10);
    expect(thingsToDoCategories.every(category => category.to !== "/things-to-do")).toBe(true);
  });
});
