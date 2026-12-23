import points from "@/data/map-points.json";
import { matchesSiteQuery, tourismSites, type TourismSite } from "@/lib/tourism";
import { allThemes } from "@/lib/themes";

/** Map theme filter uses the 27 NaTAA themes (src/data/themes.json), keyed by slug. */
export const mapThemes = allThemes.map(t => ({ slug: t.slug, name: t.name, keys: new Set(t.categories.flatMap(c => c.siteKeys)) }));

type Point = { type: string; lat: number | null; lng: number | null };
const table = points as Record<string, Point>;

/** `themeSlugs` holds every theme a place belongs to; the first one gives its pin colour, icon and label. */
export type MapPlace = { site: TourismSite; type: string; lat: number; lng: number; themeSlugs: string[]; themeName: string; themeNum: number; thumb: string | null };

/** The country view never depends on which places are currently shown. */
export const gambiaBounds: [[number, number], [number, number]] = [[13.05, -16.85], [13.85, -13.75]];

function placeType(raw?: string) {
  return !raw || raw.includes("requires review") ? "Other places" : raw;
}

/** Coordinates come from the user's map research file; the site record's own coords are the fallback. */
export const mapPlaces: MapPlace[] = tourismSites.flatMap(site => {
  const p = table[site.key];
  const lat = p?.lat ?? site.coords?.[0];
  const lng = p?.lng ?? site.coords?.[1];
  if (lat == null || lng == null) return [];
  const themes = allThemes.filter(theme => theme.categories.some(category => category.siteKeys.includes(site.key)));
  const first = themes[0];
  return [{ site, type: placeType(p?.type), lat, lng, themeSlugs: themes.map(theme => theme.slug), themeName: first?.name ?? "Tourism site", themeNum: first?.num ?? 0, thumb: site.photos[0]?.url ?? null }];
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
  return mapPlaces.filter(({ site, type, themeName }) =>
    matchesSiteQuery(site, q ?? "", `${site.locality ?? ""} ${site.region ?? ""} ${themeName}`) &&
    (!f.tier || site.classification === f.tier) &&
    (!f.region || site.region === f.region) &&
    (!f.type || type === f.type) &&
    (!f.theme || !!mapThemes.find(t => t.slug === f.theme)?.keys.has(site.key)));
}

/** Legend and category menu share the themes that have mapped places, in the supplied theme order. */
export const mapLegend = allThemes.filter(theme => mapPlaces.some(place => place.themeSlugs.includes(theme.slug))).map(theme => ({ slug: theme.slug, name: theme.name, num: theme.num }));

export function placeWhere(place: MapPlace) {
  return [place.site.locality, place.site.region].filter(Boolean).join(", ");
}

/** Closest registered places for a place page: research-first points, road km ≈ straight line × 1.3. Places without a point fall back to their own region (km null). */
export function nearbyPlaces(key: string, count = 3): { site: TourismSite; km: number | null }[] {
  const here = mapPlaces.find(place => place.site.key === key);
  if (here) return mapPlaces.filter(place => place.site.key !== key)
    .map(place => ({ site: place.site, km: distanceKm([here.lat, here.lng], [place.lat, place.lng]) * 1.3 }))
    .sort((a, b) => a.km - b.km).slice(0, count);
  const site = tourismSites.find(item => item.key === key);
  if (!site) return [];
  return tourismSites.filter(item => item.key !== key && item.region === site.region)
    .sort((a, b) => Math.abs(a.number - site.number) - Math.abs(b.number - site.number)).slice(0, count).map(item => ({ site: item, km: null }));
}
