import { describe, expect, it } from "vitest";
import { leftTabs } from "@/lib/navigation";

describe("Explore The Gambia navigation", () => {
  it("keeps the seven sub-tabs in the requested order", () => {
    expect(leftTabs.find(tab => tab.slug === "explore")?.groups.map(group => group.title)).toEqual([
      "Tourism Sites & Places", "Browse by Themes", "Explore by NaTAA Classification",
      "Explore by Region", "Tourism Map", "Wonders of The Gambia", "Top Picks & Hotspots",
    ]);
  });
  it("keeps explicit destinations when Wonders is inserted before Top Picks", () => {
    expect(leftTabs.find(tab => tab.slug === "explore")?.groups.map(group => group.to)).toEqual([
      "/tourism-sites", "/themes", "/classification", "/regions", "/map", "/wonders-of-the-gambia", "/top-picks",
    ]);
  });
});