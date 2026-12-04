import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { signatureCollections, signaturePathByMenuItem, signaturePhoto } from "@/lib/signature-heritage";
import { findSite } from "@/lib/tourism";

 describe("NaTAA signature heritage collections", () => {
  it("keeps the two supplied collections and their current inventories", () => {
    expect(signatureCollections.map(collection => collection.slug)).toEqual(["stone-circles", "guardians"]);
    expect(signatureCollections.find(collection => collection.slug === "stone-circles")?.items).toHaveLength(4);
    expect(signatureCollections.find(collection => collection.slug === "guardians")?.items).toHaveLength(6);
  });

  it("gives every displayed photograph a working source and visible credit", () => {
    for (const collection of signatureCollections) {
      const keys = [collection.heroPhoto, ...collection.preItems.map(chapter => chapter.photo), ...collection.postItems.map(chapter => chapter.photo), ...collection.items.map(item => item.photo)].filter((key): key is string => Boolean(key));
      for (const key of keys) {
        const photo = signaturePhoto(key);
        expect(photo.url.startsWith("https://")).toBe(true);
        expect(photo.source.startsWith("https://commons.wikimedia.org/")).toBe(true);
        expect(photo.credit).toContain("Wikimedia Commons");
        expect(photo.alt.length).toBeGreaterThan(10);
      }
    }
  });

  it("preserves links to existing permanent place identities", () => {
    const linked = signatureCollections.flatMap(collection => collection.items).filter(item => item.siteKey);
    expect(linked).toHaveLength(4);
    for (const item of linked) expect(findSite(item.siteKey!)?.key).toBe(item.siteKey);
  });

  it("uses explicit place searches without pretending they are surveyed coordinates", () => {
    for (const collection of signatureCollections) {
      expect(collection.map.note).toContain("place-name map searches");
      expect(collection.items.filter(item => item.mapQuery).every(item => item.mapQuery!.includes("Gambia"))).toBe(true);
    }
  });

  it("resolves both menu labels to their dedicated pages", () => {
    expect(signaturePathByMenuItem("The Land of Ancient Stone Circles")).toBe("/ancient-stone-circles");
    expect(signaturePathByMenuItem("Guardians of Time — Majestic Baobabs")).toBe("/guardians-of-time");
  });

  it("matches both dedicated routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/ancient-stone-circles", "/guardians-of-time"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });
});
