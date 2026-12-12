import points from "@/data/map-points.json";
import { matchesSiteQuery, tourismSites, type TourismSite } from "@/lib/tourism";
import { allThemes } from "@/lib/themes";

/** Map theme filter uses the 27 NaTAA themes (src/data/themes.json), keyed by slug. */
export const mapThemes = allThemes.map(t => ({ slug: t.slug, name: t.name, keys: new Set(t.categories.flatMap(c => c.siteKeys)) }));

type Point = { type: string; lat: number | null; lng: number | null };
const table = points as Record<string, Point>;

export type MapPlace = { site: TourismSite; type: string; lat: number; lng: number };

function placeType(raw?: string) {
  return !raw || raw.includes("requires review") ? "Other places" : raw;
}

/** Coordinates come from the user's map research file; the site record's own coords are the fallback. */
export const mapPlaces: MapPlace[] = tourismSites.flatMap(site => {
  const p = table[site.key];
  const lat = p?.lat ?? site.coords?.[0];
  const lng = p?.lng ?? site.coords?.[1];
  return lat != null && lng != null ? [{ site, type: placeType(p?.type), lat, lng }] : [];
});

export const mapTypes = [...new Set(mapPlaces.map(p => p.type))].sort((a, b) => a === "Other places" ? 1 : b === "Other places" ? -1 : a.localeCompare(b));

/** Only offer themes with mapped places, and count the same records the filter returns. */
export const mapThemeOptions = mapThemes.map(theme => ({
  slug: theme.slug,
  name: theme.name,
  count: mapPlaces.filter(place => theme.keys.has(place.site.key)).length,
})).filter(theme => theme.count > 0);

/** Four broad, non-empty starting points for visitors who do not want to use the detailed filters. */
export const mapDiscoveryThemes = ["heritage-culture", "beaches-coast", "nature-wildlife", "rivers-wetlands"].map(slug => mapThemeOptions.find(theme => theme.slug === slug)!);

export function distanceKm(a: [number, number], b: [number, number]) {
  const r = (d: number) => (d * Math.PI) / 180;
  const dLat = r(b[0] - a[0]), dLng = r(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export type MapFilters = { q?: string | undefined; tier?: string | undefined; region?: string | undefined; type?: string | undefined; theme?: string | undefined };
export function filterPlaces(f: MapFilters) {
  const q = f.q?.trim().toLowerCase();
  return mapPlaces.filter(({ site, type }) =>
    matchesSiteQuery(site, q ?? "", site.locality ?? "") &&
    (!f.tier || site.classification === f.tier) &&
    (!f.region || site.region === f.region) &&
    (!f.type || type === f.type) &&
    (!f.theme || !!mapThemes.find(t => t.slug === f.theme)?.keys.has(site.key)));
}
