import { describe, expect, it } from "vitest";
import { leftTabs } from "@/lib/navigation";

describe("Explore The Gambia navigation", () => {
  it("keeps the six sub-tabs in the requested order", () => {
    expect(leftTabs.find(tab => tab.slug === "explore")?.groups.map(group => group.title)).toEqual([
      "Sites & Attractions", "Browse by Themes", "Explore by NaTAA Classification",
      "Explore by Region", "Tourism Map", "Experience the Wonders of The Gambia",
    ]);
  });
  it("keeps explicit destinations with Wonders as the final section", () => {
    expect(leftTabs.find(tab => tab.slug === "explore")?.groups.map(group => group.to)).toEqual([
      "/tourism-sites", "/themes", "/classification", "/regions", "/map", "/wonders-of-the-gambia",
    ]);
  });
  it("keeps Top Picks and the numbered-list filter out of this menu", () => {
    const explore = leftTabs.find(tab => tab.slug === "explore");
    expect(explore?.groups.some(group => group.title === "Top Picks & Hotspots")).toBe(false);
    expect(explore?.groups.find(group => group.section === "classification")?.items).toEqual([
      "Gold Assets", "Platinum Assets", "Diamond Assets",
    ]);
  });
});