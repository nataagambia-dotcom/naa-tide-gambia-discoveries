import { regions, regionSites } from "@/lib/regions";
import { discoverTowns, type Town } from "@/lib/discover";

const townGroups: Record<string, string[]> = {
  "greater-banjul": ["banjul", "bakau", "serrekunda", "kololi"],
  "west-coast": ["tanji", "brikama", "abuko", "kafuta", "kanilai", "gunjur", "sanyang", "kartong"],
  "north-bank": ["barra", "niumi", "juffureh", "kerewan", "farafenni"],
  "lower-river": ["tendaba", "soma"],
  "central-river": ["wassu", "janjanbureh", "bansang"],
  "upper-river": ["basse", "fatoto"],
};

export const discoverRegions = regions.map(region => {
  const towns = discoverTowns.filter(t => townGroups[region.slug]?.includes(t.slug));
  const sites = regionSites(region);
  const story: Town["story"] = [];
  const seen = new Set<string>();
  for (const site of sites) {
    const photo = site.photos[0];
    if (photo && !seen.has(photo.url) && story.length < 3) {
      seen.add(photo.url);
      story.push({ photo, site });
    }
  }
  const panel: Town = {
    slug: region.slug, name: region.name, region: region.tagline,
    lat: 0, lng: 0, areaRadiusKm: 0, match: [], sites, story, photos: story.map(s => s.photo),
    experiences: [...new Map(towns.flatMap(t => t.experiences).map(e => [e.id, e])).values()],
    beyond: [...new Map(towns.flatMap(t => t.beyond).map(e => [e.item.id, e])).values()],
  };
  return { ...region, towns, panel };
});

export function townRegion(slug: string) {
  return discoverRegions.find(r => r.towns.some(t => t.slug === slug))?.slug;
}