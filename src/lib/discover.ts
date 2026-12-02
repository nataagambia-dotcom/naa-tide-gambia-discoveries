import { tourismSites, type TourismSite, type SitePhoto } from "@/lib/tourism";
import { mapPlaces, distanceKm } from "@/lib/tourism-map";
import { allThemes } from "@/lib/themes";
import { beyondCollections, type BeyondItem } from "@/lib/beyond";
import { traditional, type TraditionalExp } from "@/lib/experience";

/** Towns and cities already named in the site records; each tourism site belongs to its nearest town. */
// areaRadiusKm is a deliberately approximate urban-area radius for the overview map,
// not an administrative boundary or a precise land-area measurement.
const townList: { slug: string; name: string; region: string; lat: number; lng: number; areaRadiusKm: number; match: string[] }[] = [
  { slug: "banjul", name: "Banjul", region: "Capital city", lat: 13.4549, lng: -16.579, areaRadiusKm: 3, match: ["Banjul"] },
  { slug: "barra", name: "Barra & Essau", region: "North Bank", lat: 13.4828, lng: -16.5456, areaRadiusKm: 3.5, match: ["Barra", "Essau"] },
  { slug: "niumi", name: "Niumi", region: "North Bank", lat: 13.54, lng: -16.37, areaRadiusKm: 9, match: ["Niumi", "Jinack"] },
  { slug: "bakau", name: "Bakau & Fajara", region: "Kanifing", lat: 13.4781, lng: -16.6819, areaRadiusKm: 5, match: ["Bakau", "Fajara"] },
  { slug: "serrekunda", name: "Serrekunda", region: "Kanifing", lat: 13.4383, lng: -16.6781, areaRadiusKm: 7, match: ["Serrekunda", "Serekunda", "Latrikunda"] },
  { slug: "kololi", name: "Kololi & Senegambia", region: "Kanifing", lat: 13.4497, lng: -16.7245, areaRadiusKm: 4, match: ["Kololi", "Senegambia", "Kotu"] },
  { slug: "tanji", name: "Brufut & Tanji", region: "West Coast", lat: 13.37, lng: -16.77, areaRadiusKm: 5, match: ["Tanji", "Tanje", "Brufut"] },
  { slug: "brikama", name: "Brikama", region: "West Coast", lat: 13.2711, lng: -16.6492, areaRadiusKm: 7, match: ["Brikama", "Lamin", "Marakissa"] },
  { slug: "abuko", name: "Abuko", region: "West Coast", lat: 13.393, lng: -16.648, areaRadiusKm: 3, match: ["Abuko"] },
  { slug: "kafuta", name: "Kafuta & Tumani Tenda", region: "West Coast", lat: 13.214, lng: -16.49, areaRadiusKm: 5, match: ["Kafuta", "Tumani Tenda"] },
  { slug: "kanilai", name: "Kanilai & Foni", region: "West Coast", lat: 13.177, lng: -16.07, areaRadiusKm: 7, match: ["Kanilai", "Bwiam", "Foni"] },
  { slug: "gunjur", name: "Gunjur", region: "West Coast", lat: 13.18, lng: -16.76, areaRadiusKm: 5, match: ["Gunjur"] },
  { slug: "sanyang", name: "Sanyang", region: "West Coast", lat: 13.346, lng: -16.758, areaRadiusKm: 4, match: ["Sanyang"] },
  { slug: "kartong", name: "Kartong", region: "West Coast", lat: 13.09, lng: -16.76, areaRadiusKm: 4, match: ["Kartong", "Allahein"] },
  { slug: "juffureh", name: "Juffureh & Albreda", region: "North Bank", lat: 13.3417, lng: -16.3833, areaRadiusKm: 4.5, match: ["Juffureh", "Albreda", "Kunta Kinteh"] },
  { slug: "kerewan", name: "Kerewan", region: "North Bank", lat: 13.489, lng: -16.089, areaRadiusKm: 5, match: ["Kerewan", "Berending"] },
  { slug: "tendaba", name: "Tendaba & Kiang", region: "Lower River", lat: 13.4417, lng: -15.81, areaRadiusKm: 5, match: ["Tendaba", "Kiang"] },
  { slug: "soma", name: "Soma & Mansa Konko", region: "Lower River", lat: 13.4372, lng: -15.533, areaRadiusKm: 5.5, match: ["Soma", "Mansa Konko"] },
  { slug: "farafenni", name: "Farafenni", region: "North Bank", lat: 13.5667, lng: -15.6, areaRadiusKm: 5, match: ["Farafenni"] },
  { slug: "wassu", name: "Wassu & Kuntaur", region: "Central River", lat: 13.69, lng: -14.89, areaRadiusKm: 5, match: ["Wassu", "Kuntaur", "Baboon Islands"] },
  { slug: "janjanbureh", name: "Janjanbureh", region: "Central River", lat: 13.535, lng: -14.767, areaRadiusKm: 4.5, match: ["Janjanbureh", "Georgetown"] },
  { slug: "bansang", name: "Bansang", region: "Central River", lat: 13.4333, lng: -14.65, areaRadiusKm: 4, match: ["Bansang"] },
  { slug: "basse", name: "Basse Santa Su", region: "Upper River", lat: 13.31, lng: -14.215, areaRadiusKm: 6, match: ["Basse"] },
  { slug: "fatoto", name: "Fatoto", region: "Upper River", lat: 13.399, lng: -13.891, areaRadiusKm: 3.5, match: ["Fatoto"] },
];

export type Town = (typeof townList)[number] & { sites: TourismSite[]; beyond: { item: BeyondItem; collection: string }[]; experiences: TraditionalExp[]; photos: SitePhoto[]; story: { photo: SitePhoto; site: TourismSite }[] };

function nearest(lat: number, lng: number, max = 40) {
  let best: string | undefined, d = max;
  for (const t of townList) { const k = distanceKm([lat, lng], [t.lat, t.lng]); if (k < d) { d = k; best = t.slug; } }
  return best;
}

const tierRank: Record<string, number> = { Diamond: 0, Platinum: 1, Gold: 2 };

export const towns: Town[] = townList.map(t => ({ ...t, sites: [] as TourismSite[], beyond: [] as Town["beyond"], experiences: [] as TraditionalExp[], photos: [] as SitePhoto[], story: [] as Town["story"] }));
const bySlug = new Map(towns.map(t => [t.slug, t]));
const mappedSites = new Map(mapPlaces.map(p => [p.site.key, p]));
for (const site of tourismSites) {
  const placeText = `${site.title} ${site.location}`.toLocaleLowerCase();
  const namedTown = towns.find(t => t.match.some(m => placeText.includes(m.toLocaleLowerCase())));
  const p = mappedSites.get(site.key);
  const s = namedTown?.slug ?? (p ? nearest(p.lat, p.lng, 60) : undefined);
  if (s) bySlug.get(s)!.sites.push(site);
}
for (const c of beyondCollections) for (const item of c.items) {
  const co = (item as BeyondItem & { coords?: [number, number] }).coords;
  const s = co ? nearest(co[0], co[1], 25) : undefined;
  if (s) bySlug.get(s)!.beyond.push({ item, collection: c.slug });
}
for (const e of traditional) {
  const text = `${e.title} ${e.subtitle} ${e.intro}`;
  for (const t of towns) if (t.match.some(m => new RegExp(`\\b${m}\\b`, "i").test(text))) t.experiences.push(e);
}
for (const t of towns) {
  t.sites.sort((a, b) => (tierRank[a.classification] ?? 3) - (tierRank[b.classification] ?? 3) || a.number - b.number);
  const seen = new Set<string>();
  for (const site of t.sites) { const ph = site.photos[0]; if (ph && !seen.has(ph.url) && t.story.length < 3) { seen.add(ph.url); t.story.push({ photo: ph, site }); } }
  t.photos = t.story.map(x => x.photo);
}
export const discoverTowns = towns.filter(t => t.sites.length > 0);

export function townThemes(t: Town) {
  const keys = new Set(t.sites.map(s => s.key));
  return allThemes.map(th => ({ slug: th.slug, name: th.name, keys: new Set(th.categories.flatMap(c => c.siteKeys).filter(k => keys.has(k))) })).filter(x => x.keys.size > 0);
}
export const discoverSiteCount = tourismSites.length;
