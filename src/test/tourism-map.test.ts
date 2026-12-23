import { describe, expect, it } from "vitest";
import { distanceKm, filterPlaces, mapDiscoveryThemes, mapPlaces, mapThemeOptions, nearbyPlaces } from "@/lib/tourism-map";
import reassignments from "@/data/registry-reassignments.json";
import { tourismSites } from "@/lib/tourism";

describe("tourism map", () => {
  it.each(["Banjul", "Bathurst", "St. Mary’s Island", "St. Mary Island", "p006", "6"])("finds the capital entry on the map for %s", q => {
    expect(filterPlaces({ q }).some(place => place.site.key === "NATAA-ID-P006")).toBe(true);
  });
  it("retains existing map places without inventing pins for unverified island locations", () => {
    expect(mapPlaces.map(place => place.site.key).sort()).toEqual(tourismSites.filter(site => (site.number <= 207 || reassignments.some(item => item.key === site.key)) && !["NATAA-ID-P045", "NATAA-ID-P064", "NATAA-ID-G088", "NATAA-ID-G086"].includes(site.key)).map(site => site.key).sort());
    expect(tourismSites.filter(site => site.number >= 208 && site.number <= 238).every(site => site.coords === null)).toBe(true);
  });
  it("filters by classification", () => {
    expect(filterPlaces({ tier: "Diamond" }).every(p => p.site.classification === "Diamond")).toBe(true);
  });
  it("offers four discovery moods with real mapped places", () => {
    expect(mapDiscoveryThemes).toHaveLength(4);
    for (const theme of mapDiscoveryThemes) {
      expect(theme.count).toBeGreaterThan(0);
      expect(filterPlaces({ theme: theme.slug })).toHaveLength(theme.count);
    }
  });
  it("uses accurate non-empty counts in the detailed theme filter", () => {
    expect(mapThemeOptions.every(theme => theme.count > 0)).toBe(true);
    for (const theme of mapThemeOptions) expect(filterPlaces({ theme: theme.slug })).toHaveLength(theme.count);
  });
  it("combines search, region and category, and returns nothing when they disagree", () => {
    const theme = mapThemeOptions[0]!;
    const sample = filterPlaces({ theme: theme.slug })[0]!;
    const region = sample.site.region;
    const both = filterPlaces({ theme: theme.slug, region });
    expect(both.length).toBeGreaterThan(0);
    expect(both.every(place => place.site.region === region && place.themeSlugs.includes(theme.slug))).toBe(true);
    expect(filterPlaces({ q: sample.site.title, theme: theme.slug, region }).some(place => place.site.key === sample.site.key)).toBe(true);
    expect(filterPlaces({ q: "zzz-no-such-place", region })).toEqual([]);
  });
  it("lists a place under every category it belongs to", () => {
    const multi = mapPlaces.find(place => place.themeSlugs.length > 1);
    expect(multi).toBeDefined();
    for (const slug of multi!.themeSlugs) expect(filterPlaces({ theme: slug }).some(place => place.site.key === multi!.site.key)).toBe(true);
  });
  it("measures distance Banjul to Janjanbureh roughly", () => {
    const d = distanceKm([13.4549, -16.579], [13.5357, -14.7656]);
    expect(d).toBeGreaterThan(180);
    expect(d).toBeLessThan(210);
  });
  it("places Pipeline Mosque in Kanifing, not Soma", () => {
    const mosque = mapPlaces.find(place => place.site.key === "NATAA-ID-P019");
    expect(mosque?.lat).toBeCloseTo(13.45741, 5);
    expect(mosque?.lng).toBeCloseTo(-16.68517, 5);
  });
  it("places Kartong Beach at Kartong rather than the old Banjul-area pin", () => {
    const beach = mapPlaces.find(place => place.site.key === "NATAA-ID-G039");
    expect(beach?.lat).toBeCloseTo(13.0913053, 5);
    expect(beach?.lng).toBeCloseTo(-16.7596892, 5);
    expect(beach?.site.coords).toEqual([13.0913053, -16.7596892]);
  });

  it("suggests the three closest other places, nearest first, at 1.3 times the straight line", () => {
    const here = mapPlaces.find(place => place.site.key === "NATAA-ID-P001")!;
    const near = nearbyPlaces("NATAA-ID-P001");
    expect(near).toHaveLength(3);
    expect(near.some(item => item.site.key === "NATAA-ID-P001")).toBe(false);
    const kms = near.map(item => item.km ?? -1);
    expect(kms).toEqual([...kms].sort((a, b) => a - b));
    const first = mapPlaces.find(place => place.site.key === near[0]!.site.key)!;
    expect(near[0]!.km).toBeCloseTo(distanceKm([here.lat, here.lng], [first.lat, first.lng]) * 1.3, 6);
  });

  it("falls back to the same region, without a distance, for a place that has no map point", () => {
    const unmapped = tourismSites.find(site => !mapPlaces.some(place => place.site.key === site.key));
    if (!unmapped) return;
    for (const item of nearbyPlaces(unmapped.key)) { expect(item.km).toBeNull(); expect(item.site.region).toBe(unmapped.region); }
  });
});
