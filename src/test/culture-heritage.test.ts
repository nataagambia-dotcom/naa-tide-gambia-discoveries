import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import {
  collectionByName, collectionRecords, collections, filterCollection, filterCollections,
  findRecord, groupPeoplesRecords, heritageCount, heritageRecords,
} from "@/lib/culture";
import { allTabs } from "@/lib/navigation";

// Culture & Heritage content comes from the client's approved research edition:
// 134 records (CH-0001 to CH-0134) grouped into the eleven supplied collections.
describe("Culture & Heritage collection", () => {
  it("keeps all 134 heritage records in eleven collections", () => {
    expect(heritageCount).toBe(134);
    expect(heritageRecords).toHaveLength(134);
    expect(collections).toHaveLength(11);
    expect(collections.map(collection => collection.slug)).toEqual([
      "peoples", "intangible", "practices", "music", "craft", "food",
      "monuments", "unesco", "sacred", "roots", "symbols",
    ]);
  });

  it("gives every record a unique permanent CH identity inside a known collection", () => {
    const ids = heritageRecords.map(record => record.entryId);
    expect(new Set(ids).size).toBe(134);
    expect(heritageRecords.every(record => /^CH-\d{4}$/.test(record.entryId))).toBe(true);
    const slugs = collections.map(collection => collection.slug);
    expect(heritageRecords.every(record => slugs.includes(record.collection))).toBe(true);
  });

  it("serves a record by its permanent NaTAA ID", () => {
    expect(findRecord("CH-0053")?.title).toBe("Mandinka");
    expect(findRecord("CH-0053")?.collection).toBe("peoples");
    expect(findRecord("CH-0001")?.title).toBe("The Hunting Devil");
    expect(findRecord("ch-0001")?.entryId).toBe("CH-0001");
    expect(findRecord("CH-9999")).toBeUndefined();
  });

  it("filters a collection by its supplied topic pathway", () => {
    const all = collectionRecords("peoples");
    expect(all).toHaveLength(15);
    const ethnic = filterCollection("peoples", { topic: "ethnic-groups-communities" });
    expect(ethnic.length).toBeGreaterThan(0);
    expect(ethnic.length).toBeLessThan(all.length);
    expect(ethnic.every(record => record.topicSlugs.includes("ethnic-groups-communities"))).toBe(true);
  });

  it("filters the eleven gateways without changing their real membership", () => {
    expect(filterCollections({ group: "arts" }).map(collection => collection.slug)).toEqual(["music", "craft", "food"]);
    expect(filterCollections({ q: "emblems" }).map(collection => collection.slug)).toEqual(["symbols"]);
    expect(filterCollections({})).toHaveLength(11);
  });

  it.each(collections.map(collection => [collection.slug]))("shows only the selected collection for %s", slug => {
    expect(filterCollections({ group: slug }).map(collection => collection.slug)).toEqual([slug]);
  });

  it("combines the selected collection with search without broadening results", () => {
    expect(filterCollections({ group: "peoples", q: "emblems" })).toEqual([]);
    expect(filterCollections({ group: "symbols", q: "emblems" }).map(collection => collection.slug)).toEqual(["symbols"]);
  });

  it("uses supplied topic metadata for Peoples and Languages without dropping ungrouped records", () => {
    const all = collectionRecords("peoples");
    const groups = groupPeoplesRecords(all);
    expect(groups.peoples.length + groups.languages.length + groups.ungrouped.length).toBe(all.length);
    expect(new Set([...groups.peoples, ...groups.languages, ...groups.ungrouped]).size).toBe(all.length);
    expect(groups.languages.every(record => record.topicSlugs.includes("languages-local-expressions"))).toBe(true);
    expect(groups.ungrouped.map(record => record.entryId)).toContain("CH-0067");
  });

  it("opens the focused regenerative destination from the Experience menu", () => {
    const experience = allTabs.find(tab => tab.slug === "experience");
    expect(experience?.groups.find(group => group.title === "Regenerative Experiences")?.to).toBe("/experience/regenerative");
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/experience/regenerative").at(-1)?.routeId).toBe("/experience/regenerative/");
  });

  it("keeps every Culture dropdown item pointed at a real collection", () => {
    const culture = allTabs.find(tab => tab.slug === "culture-heritage");
    expect(culture).toBeDefined();
    const items = culture!.groups.flatMap(group => group.items);
    expect(items.filter(item => collectionByName(item) !== undefined)).toHaveLength(11);
    expect(items.every(item => collectionByName(item) !== undefined || item === "The Land of Ancient Stone Circles")).toBe(true);
  });

  it("credits every photograph it shows", () => {
    const photos = heritageRecords.flatMap(record => record.photos);
    expect(photos.length).toBeGreaterThan(0);
    expect(photos.every(photo => photo.credit.includes("Wikimedia Commons") && photo.source.startsWith("https://"))).toBe(true);
  });

  it("renders the heritage pages instead of the not-found fallback", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/culture-heritage", "/culture-heritage/peoples", "/heritage/CH-0053"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe("__root__");
    }
  });
});
