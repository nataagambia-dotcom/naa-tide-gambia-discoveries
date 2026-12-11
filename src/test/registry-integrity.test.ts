import { describe, expect, it } from "vitest";
import { findRegistryIssues, findSite, matchesSiteQuery, registryIssues, registryRecords, tourismSites } from "@/lib/tourism";

 describe("Permanent tourism registry identities", () => {
  it.each(["Banjul", "Bathurst", "St. Mary’s Island", "St Mary's Island", "St. Mary Island", "Saint Mary's Island", "Banjul Island"])("finds the same permanent capital entry for %s", query => {
    const site = findSite("NATAA-ID-P006")!;
    expect(matchesSiteQuery(site, query)).toBe(true);
    expect(site.number).toBe(6);
    expect(site.registryId).toBe("NATAA ID-P006");
    expect(matchesSiteQuery(findSite("NATAA-ID-D015")!, query)).toBe(false);
  });
  it("has no missing permanent IDs, duplicate registry IDs, duplicate keys or duplicate continuous numbers", () => {
    expect(registryIssues).toEqual([]);
  });

  it("keeps all six supplied additions in continuous order with their cross-checked permanent IDs", () => {
    expect(tourismSites).toHaveLength(236);
    expect(tourismSites.filter(site => site.number >= 202 && site.number <= 207).map(site => [site.number, site.title, site.registryId])).toEqual([
      [202, "Niumi Biosphere Reserve", "NATAA ID-D015"],
      [203, "Sare Firasu Hill", "NATAA ID-D016"],
      [204, "Sare Doulde Hill", "NATAA ID-G114"],
      [205, "Sare Bala Hill", "NATAA ID-G115"],
      [206, "Sare Bissou Hill", "NATAA ID-G116"],
      [207, "Red Rock", "NATAA ID-G117"],
    ]);
  });

  it("keeps Niumi Biosphere Reserve separate from Niumi National Park", () => {
    expect(findSite("NATAA-ID-D015")?.title).toBe("Niumi Biosphere Reserve");
    expect(findSite("NATAA-ID-G072")?.title).toBe("Niumi National Park");
    expect(findSite("NATAA-ID-P074")?.title).toBe("Kingdom of Niumi — Historic Heartland");
    expect(new Set(["NATAA-ID-D015", "NATAA-ID-G072", "NATAA-ID-P074"]).size).toBe(3);
  });

  it("finds the new entries by continuous number and flexible permanent ID", () => {
    const sare = findSite("NATAA-ID-D016")!;
    expect(matchesSiteQuery(sare, "203")).toBe(true);
    expect(matchesSiteQuery(sare, "d016")).toBe(true);
    expect(matchesSiteQuery(sare, "NATAA ID-D016")).toBe(true);
  });

  it("flags a proposed place without a permanent ID instead of silently assigning one", () => {
    const site = tourismSites[0]!;
    expect(findRegistryIssues([{ ...site, registryId: null, manuscriptId: null }])).toContain(`Permanent NaTAA ID needed: ${site.title}`);
    expect(findRegistryIssues([{ ...site, registryId: null, manuscriptId: null }])).toHaveLength(1);
  });
});

it("protects activated island numbers and IDs from reuse", async () => {
  const { registryReservations } = await import("@/lib/tourism");
  expect(registryReservations).toEqual([]);
  const elephant = findSite("NATAA-ID-P076")!;
  const conflicting = { ...tourismSites[0]!, title: "Another place", number: 212, registryId: "NATAA ID-P076", key: "NATAA-ID-P076" };
  expect(findRegistryIssues([elephant, conflicting])).toEqual(expect.arrayContaining([
    "Duplicate permanent NaTAA ID NATAA ID-P076: Elephant Island and Another place",
    "Duplicate internal key NATAA-ID-P076: Elephant Island and Another place",
    "Duplicate continuous number 212: Elephant Island and Another place",
  ]));
  expect([...registryRecords].sort((a,b) => a.number-b.number).map(site => site.number)).toEqual(Array.from({ length: 241 }, (_, index) => index + 1));
});

describe("Owner corrections of December 2026", () => {
  it("leaves the three repeated slots vacant and sends old names to the surviving place", async () => {
    const { vacantSlots } = await import("@/lib/tourism");
    expect(vacantSlots.map(s => [s.number, s.registryId])).toEqual([[126, "NATAA ID-P045"], [136, "NATAA ID-G088"], [184, "NATAA ID-P064"]]);
    expect(findSite("NATAA-ID-P045")?.title).toBe("Arch 22");
    expect(matchesSiteQuery(findSite("NATAA-ID-P001")!, "Never Again Memorial")).toBe(true);
    expect(matchesSiteQuery(findSite("NATAA-ID-P001")!, "126")).toBe(false);
  });
  it("replaces Garawol with Charnum Tenda at P068 / #189 and adds the new Gold entries", () => {
    const c = findSite("NATAA-ID-P068")!;
    expect([c.title, c.number]).toEqual(["Charnum Tenda (Chamen Tenda)", 189]);
    expect(findSite("NATAA-ID-G150")?.title).toBe("Basori — Le Joola Burial Site");
    expect(findSite("NATAA-ID-G137")?.title).toBe("Kauren River Camp");
  });
});
