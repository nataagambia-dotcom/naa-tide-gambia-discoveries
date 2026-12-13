import { describe, expect, it } from "vitest";
import { findTier, tierSites } from "@/lib/classification";
import { sourceUrl } from "@/lib/further-reading";
import { findRegion, regionSites } from "@/lib/regions";
import { findSite } from "@/lib/tourism";

const platinum = [
  ["NATAA-ID-G012", "NATAA ID-G012", 30],
  ["NATAA-ID-G105", "NATAA ID-G105", 180],
  ["NATAA-ID-G072", "NATAA ID-G072", 112],
  ["NATAA-ID-G083", "NATAA ID-G083", 130],
  ["NATAA-ID-G093", "NATAA ID-G093", 142],
  ["NATAA-ID-G042", "NATAA ID-G042", 65],
  ["NATAA-ID-G006", "NATAA ID-G006", 16],
] as const;

const diamond = [
  ["NATAA-ID-G111", "NATAA ID-G111", 28],
  ["NATAA-ID-D015", "NATAA ID-D015", 202],
  ["NATAA-ID-P030", "NATAA ID-P030", 99],
  ["NATAA-ID-P031", "NATAA ID-P031", 100],
  ["NATAA-ID-P032", "NATAA ID-P032", 101],
] as const;

describe("National heritage and conservation classifications", () => {
  it.each(platinum)("keeps %s in Platinum without changing its permanent identity", (key, registryId, number) => {
    const site = findSite(key);
    expect([site?.registryId, site?.number, site?.classification]).toEqual([registryId, number, "Platinum"]);
    expect(tierSites(findTier("platinum")!).some(item => item.key === key)).toBe(true);
  });

  it.each(diamond)("keeps %s in Diamond without changing its permanent identity", (key, registryId, number) => {
    const site = findSite(key);
    expect([site?.registryId, site?.number, site?.classification]).toEqual([registryId, number, "Diamond"]);
    expect(tierSites(findTier("diamond")!).some(item => item.key === key)).toBe(true);
  });

  it("lists Bao Bolong once, in its documented North Bank region", () => {
    const bao = findSite("NATAA-ID-G093");
    const northBank = findRegion("north-bank")!;
    const lowerRiver = findRegion("lower-river")!;
    expect(bao?.region).toBe("North Bank Region");
    expect(regionSites(northBank).filter(site => site.key === bao?.key)).toHaveLength(1);
    expect(regionSites(lowerRiver).some(site => site.key === bao?.key)).toBe(false);
  });

  it.each([
    ["Ministry of Environment, Climate Change and Natural Resources · Protected Areas in The Gambia (2021 inventory)", "https://meccnar.gov.gm/information-protected-areas-gambia"],
    ["UNESCO · Niumi Biosphere Reserve · Man and the Biosphere Programme (2024)", "https://www.unesco.org/en/mab/niumi"],
    ["UNESCO World Heritage Centre · Kunta Kinteh Island and Related Sites: Maps and component sites", "https://whc.unesco.org/en/list/761/maps/"],
    ["National Centre for Arts and Culture · Sacred Sites", "https://ncac.gm/sacred-sites/"],
    ["Ramsar Sites Information Service · Wetland designation records", "https://rsis.ramsar.org/"],
    ["Chimpanzee Rehabilitation Project · River Gambia National Park", "https://friendsofanimals.org/crp/"],
    ["Food and Agriculture Organization of the United Nations · The Gambia Country Report", "https://www.fao.org/4/ab566e/AB566E04.htm"],
  ])("links the supplied research source %s", (citation, url) => {
    expect(sourceUrl(citation)).toBe(url);
  });
});
