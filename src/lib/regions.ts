import data from "@/data/regions.json";
import { tourismSites, type TourismSite } from "@/lib/tourism";
import { siteType } from "@/lib/classification";
import { allThemes } from "@/lib/themes";

export type RegionPhoto = { url: string; alt: string; credit: string; source: string };
export type Region = { slug: string; number: string; name: string; tagline: string; intro: string; experience: string; sites: string[]; cover?: string; coverImage?: RegionPhoto };
export const regions = data.regions as Region[];
export const regionsHeadline = "Seven regions. A thousand reasons to explore.";
export const regionsLede = "From Banjul to Koina, discover coastlines, monuments, forests, river towns and the distinctive character of each part of The Gambia.";
export const riverNote = "River Gambia is a nationwide Diamond feature, not a site assigned to one administrative region.";

const byKey = new Map(tourismSites.map(s => [s.key, s]));
export const nationalSites = (data.national as string[]).map(k => byKey.get(k)).filter((s): s is TourismSite => !!s);
export const pendingRegionSites = data.pending.map(k => byKey.get(k)).filter((s): s is TourismSite => !!s);
export function findRegion(slug: string) { return regions.find(r => r.slug === slug); }
export function regionByMenuItem(item: string) { return regions.find(r => r.name.toLowerCase().startsWith(item.toLowerCase())); }
// Sites in the order of the user's Explore by Region register.
export function regionSites(r: Region) { return r.sites.map(k => byKey.get(k)).filter((s): s is TourismSite => !!s); }
export function regionCover(r: Region): RegionPhoto | undefined {
  if (r.coverImage) return r.coverImage;
  const s = (r.cover && byKey.get(r.cover)) || regionSites(r).find(x => x.photos[0]);
  return s?.photos[0];
}
// A theme appears only when at least one active record belongs to both the theme and this region.
export function regionThemeOptions(r: Region) {
  const keys = new Set(regionSites(r).map(site => site.key));
  return allThemes.flatMap(theme => {
    const matchedKeys = new Set(theme.categories.flatMap(category => category.siteKeys).filter(key => keys.has(key)));
    const places = [...matchedKeys].flatMap(key => {
      const site = byKey.get(key);
      return site ? [site] : [];
    });
    return places.length ? [{ theme, places }] : [];
  });
}
export type RegionFilters = { q?: string; tier?: string; page?: number };
export function filterRegion(r: Region, f: RegionFilters) {
  const q = (f.q ?? "").trim().toLowerCase();
  return regionSites(r).filter(s => (!f.tier || s.classification.toLowerCase() === f.tier) &&
    (!q || `${s.title} ${s.registryId ?? s.manuscriptId} ${s.location} ${siteType(s)}`.toLowerCase().includes(q)));
}
