import { describe, expect, it } from "vitest";
import { domesticRegions, isTripFilter, journeyKeys, journeys, journeysFor, pledgeMessage } from "@/lib/domestic-tourism";
import { tourismSites } from "@/lib/tourism";

describe("Discover Your Gambia", () => {
  it("keeps every proposed journey stop tied to an active permanent place", () => {
    for (const journey of journeyKeys) {
      expect(journeys.find(item => item.id === journey.id)?.sites.map(site => site.key)).toEqual(journey.keys);
      for (const key of journey.keys) expect(tourismSites.some(site => site.key === key)).toBe(true);
    }
  });
  it("offers the eight domestic starting points, including the capital and Bakau", () => {
    expect(journeysFor().map(item => item.id)).toEqual(["tumani-tenda", "janjanbureh-wassu", "kartong", "jinack-bao-bolong", "basse-koina", "kiang-tendaba", "banjul", "bakau-kachikally"]);
  });
  it("shows only the four culture journeys when Culture & Heritage is chosen", () => {
    expect(journeysFor("culture").map(item => item.id)).toEqual(["janjanbureh-wassu", "basse-koina", "banjul", "bakau-kachikally"]);
  });
  it("shows only the five river journeys when River & Mangroves is chosen", () => {
    expect(journeysFor("river").map(item => item.id)).toEqual(["tumani-tenda", "janjanbureh-wassu", "kartong", "jinack-bao-bolong", "kiang-tendaba"]);
  });
  it("shows only nature/community journeys, not Basse or the city heritage route", () => {
    expect(journeysFor("eco").map(item => item.id)).toEqual(["tumani-tenda", "kartong", "jinack-bao-bolong", "kiang-tendaba", "bakau-kachikally"]);
  });
  it("validates known interests without interpreting a made-up filter as a real interest", () => {
    expect(isTripFilter("culture")).toBe(true);
    expect(isTripFilter("booking")).toBe(false);
  });
  it("keeps Banjul and Kanifing distinct in local participants' region choices", () => {
    expect(domesticRegions).toContain("Banjul");
    expect(domesticRegions).toContain("Kanifing Municipality");
    expect(domesticRegions).toHaveLength(7);
  });
  it("prepares a visitor's personal travel invitation without a booking or submission claim", () => {
    expect(pledgeMessage("travel", "  Awa  ", "Banjul", "  Family visit to Wassu  ")).toBe("I am pledging to holiday at home in The Gambia — Awa, Banjul.\nFamily visit to Wassu\nDiscover Your Gambia with NaTAA Gambia. Come. Experience. Belong.");
  });
  it("uses the selected participation type for hosts and partners", () => {
    expect(pledgeMessage("host", "", "", "")).toContain("I want to welcome Gambian visitors to my community.");
    expect(pledgeMessage("partner", "", "", "")).toContain("I want my group to help Gambians discover their own country.");
  });
});
