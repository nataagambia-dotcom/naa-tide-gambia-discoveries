import { describe, expect, it } from "vitest";
import { applyMeta } from "@/lib/seo-overrides";

describe("CMS page SEO overrides", () => {
  const built = [{ title: "Visit | NaTAA Gambia" }, { name: "description", content: "Built description" }, { property: "og:title", content: "Visit" }, { name: "robots", content: "index" }];
  it("replaces only the fields an entry fills in", () => {
    const meta = applyMeta(built, { path: "/visit", title: "New title", description: "" });
    expect(meta).toContainEqual({ title: "New title" });
    expect(meta).toContainEqual({ property: "og:title", content: "New title" });
    expect(meta).toContainEqual({ name: "description", content: "Built description" });
    expect(meta.filter((m) => m.title !== undefined)).toHaveLength(1);
  });
  it("keeps unrelated tags and replaces the description when given", () => {
    const meta = applyMeta(built, { path: "/visit", title: "", description: "New description" });
    expect(meta).toContainEqual({ name: "robots", content: "index" });
    expect(meta).toContainEqual({ title: "Visit | NaTAA Gambia" });
    expect(meta.filter((m) => m.name === "description")).toEqual([{ name: "description", content: "New description" }]);
  });
});
