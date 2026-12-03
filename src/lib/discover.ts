import { tourismSites, type TourismSite, type SitePhoto } from "@/lib/tourism";
import { mapPlaces, distanceKm } from "@/lib/tourism-map";
import { allThemes } from "@/lib/themes";
import { beyondCollections, type BeyondItem } from "@/lib/beyond";
import { traditional, type TraditionalExp } from "@/lib/experience";

type TownSeed = { slug: string; name: string; region: string; lat: number; lng: number; match: string[] };

/** Individual town positions from OpenStreetMap place records; Niumi uses its district centre. */
const townList: TownSeed[] = [
  { slug: "banjul", name: "Banjul", region: "Capital city", lat: 13.45535, lng: -16.575646, match: ["Banjul", "Bathurst"] },
  { slug: "barra", name: "Barra", region: "North Bank", lat: 13.4855782, lng: -16.5434548, match: ["Barra"] },
  { slug: "essau", name: "Essau", region: "North Bank", lat: 13.4857693, lng: -16.5261959, match: ["Essau"] },
  { slug: "niumi", name: "Niumi", region: "North Bank", lat: 13.46215, lng: -16.40427, match: ["Niumi", "Jinack"] },
  { slug: "bakau", name: "Bakau", region: "Kanifing", lat: 13.477453, lng: -16.6779085, match: ["Bakau", "Kachikally", "Cape Point"] },
  { slug: "fajara", name: "Fajara", region: "Kanifing", lat: 13.4689798, lng: -16.6914043, match: ["Fajara"] },
  { slug: "kanifing", name: "Kanifing", region: "Kanifing", lat: 13.453768, lng: -16.674821, match: ["Kanifing"] },
  { slug: "serrekunda", name: "Serrekunda", region: "Kanifing", lat: 13.438762, lng: -16.674807, match: ["Serrekunda", "Serekunda", "Latrikunda"] },
  { slug: "kololi", name: "Kololi", region: "Kanifing", lat: 13.4404292, lng: -16.7155661, match: ["Kololi", "Bijilo"] },
  { slug: "senegambia", name: "Senegambia", region: "Kanifing", lat: 13.4431377, lng: -16.719757, match: ["Senegambia"] },
  { slug: "kotu", name: "Kotu", region: "Kanifing", lat: 13.4552731, lng: -16.7034276, match: ["Kotu"] },
  { slug: "brufut", name: "Brufut", region: "West Coast", lat: 13.3813439, lng: -16.751729, match: ["Brufut"] },
  { slug: "tanji", name: "Tanji", region: "West Coast", lat: 13.35856, lng: -16.797509, match: ["Tanji", "Tanje"] },
  { slug: "brikama", name: "Brikama", region: "West Coast", lat: 13.2743914, lng: -16.6454431, match: ["Brikama"] },
  { slug: "lamin", name: "Lamin", region: "West Coast", lat: 13.3873524, lng: -16.6438923, match: ["Lamin"] },
  { slug: "marakissa", name: "Marakissa", region: "West Coast", lat: 13.2125607, lng: -16.6483129, match: ["Marakissa"] },
  { slug: "abuko", name: "Abuko", region: "West Coast", lat: 13.403813, lng: -16.660575, match: ["Abuko"] },
  { slug: "kafuta", name: "Kafuta", region: "West Coast", lat: 13.201378, lng: -16.466029, match: ["Kafuta"] },
  { slug: "tumani-tenda", name: "Tumani Tenda", region: "West Coast", lat: 13.216901, lng: -16.4729252, match: ["Tumani Tenda"] },
  { slug: "kanilai", name: "Kanilai", region: "West Coast", lat: 13.1699423, lng: -16.0097292, match: ["Kanilai"] },
  { slug: "bwiam", name: "Bwiam", region: "West Coast", lat: 13.229978, lng: -16.0824125, match: ["Bwiam"] },
  { slug: "gunjur", name: "Gunjur", region: "West Coast", lat: 13.17602, lng: -16.759896, match: ["Gunjur"] },
  { slug: "sanyang", name: "Sanyang", region: "West Coast", lat: 13.267559, lng: -16.758371, match: ["Sanyang"] },
  { slug: "kartong", name: "Kartong", region: "West Coast", lat: 13.0913053, lng: -16.7596892, match: ["Kartong", "Allahein"] },
  { slug: "juffureh", name: "Juffureh", region: "North Bank", lat: 13.3382386, lng: -16.3814975, match: ["Juffureh", "Kunta Kinteh"] },
  { slug: "albreda", name: "Albreda", region: "North Bank", lat: 13.3347346, lng: -16.3849177, match: ["Albreda"] },
  { slug: "kerewan", name: "Kerewan", region: "North Bank", lat: 13.493636, lng: -16.089092, match: ["Kerewan"] },
  { slug: "berending", name: "Berending", region: "North Bank", lat: 13.4909326, lng: -16.4613268, match: ["Berending"] },
  { slug: "tendaba", name: "Tendaba", region: "Lower River", lat: 13.438952, lng: -15.807317, match: ["Tendaba", "Kiang"] },
  { slug: "soma", name: "Soma", region: "Lower River", lat: 13.444642, lng: -15.535526, match: ["Soma"] },
  { slug: "mansa-konko", name: "Mansa Konko", region: "Lower River", lat: 13.458544, lng: -15.53404, match: ["Mansa Konko"] },
  { slug: "farafenni", name: "Farafenni", region: "North Bank", lat: 13.5721243, lng: -15.5979467, match: ["Farafenni"] },
  { slug: "wassu", name: "Wassu", region: "Central River", lat: 13.692398, lng: -14.878805, match: ["Wassu"] },
  { slug: "kuntaur", name: "Kuntaur", region: "Central River", lat: 13.670615, lng: -14.889486, match: ["Kuntaur", "Baboon Islands"] },
  { slug: "janjanbureh", name: "Janjanbureh", region: "Central River", lat: 13.539083, lng: -14.761229, match: ["Janjanbureh", "Georgetown"] },
  { slug: "bansang", name: "Bansang", region: "Central River", lat: 13.4357739, lng: -14.6587882, match: ["Bansang"] },
  { slug: "basse", name: "Basse Santa Su", region: "Upper River", lat: 13.31004, lng: -14.2150033, match: ["Basse"] },
  { slug: "fatoto", name: "Fatoto", region: "Upper River", lat: 13.399247, lng: -13.891031, match: ["Fatoto"] },
];

export type Town = TownSeed & {
  sites: TourismSite[];
  beyond: { item: BeyondItem; collection: string }[];
  experiences: TraditionalExp[];
  photos: SitePhoto[];
  story: { photo: SitePhoto; site: TourismSite }[];
};

/** Resolve names that otherwise collide with another town or describe a multi-town area. */
const siteTownOverrides: Record<string, string | null> = {
  "NATAA-ID-D014": null, // River Gambia is nationwide, not a Banjul attraction.
  "NATAA-ID-D004": "janjanbureh", // Lamin Koto, Central River Region — not Lamin, West Coast.
  "NATAA-ID-G039": "kartong",
  "NATAA-ID-G078": "farafenni", // Senegambia Bridge, not the Senegambia resort area.
  "NATAA-ID-P019": "kanifing",
  "NATAA-ID-P033": "albreda", // Slave Trade and Senegambia Museum is at Albreda.
  "NATAA-ID-P074": "niumi", // The kingdom spans Essau, Berending and the wider Niumi district.
};

/** Places that genuinely span several towns, also listed in these extra town profiles. */
const siteAlsoIn: Record<string, string[]> = {
  "NATAA-ID-P074": ["essau", "berending"], // Kingdom of Niumi — locality "Essau & Berending, Niumi".
};

function nearest(lat: number, lng: number, max = 35) {
  let best: string | undefined;
  let distance = max;
  for (const town of townList) {
    const next = distanceKm([lat, lng], [town.lat, town.lng]);
    if (next < distance) { distance = next; best = town.slug; }
  }
  return best;
}

function includesPlace(text: string, place: string) {
  const escaped = place.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

const tierRank: Record<string, number> = { Diamond: 0, Platinum: 1, Gold: 2 };
export const towns: Town[] = townList.map(town => ({ ...town, sites: [], beyond: [], experiences: [], photos: [], story: [] }));
const bySlug = new Map(towns.map(town => [town.slug, town]));
const mappedSites = new Map(mapPlaces.map(place => [place.site.key, place]));

for (const site of tourismSites) {
  const override = siteTownOverrides[site.key];
  if (override === null) continue;
  const namedText = `${site.title} ${site.locality ?? ""}`;
  const namedTown = towns.find(town => town.match.some(name => includesPlace(namedText, name)));
  const locationTown = namedTown ?? towns.find(town => town.match.some(name => includesPlace(site.location, name)));
  const point = mappedSites.get(site.key);
  const slug = override ?? locationTown?.slug ?? (point ? nearest(point.lat, point.lng) : undefined);
  if (slug) bySlug.get(slug)?.sites.push(site);
  for (const extra of siteAlsoIn[site.key] ?? []) if (extra !== slug) bySlug.get(extra)?.sites.push(site);
}
for (const collection of beyondCollections) for (const item of collection.items) {
  const coords = (item as BeyondItem & { coords?: [number, number] }).coords;
  // Without coordinates, fall back to a town named in the story title (e.g. "Kanilai — …").
  const slug = coords ? nearest(coords[0], coords[1], 25) : towns.find(town => town.match.some(name => includesPlace(item.title, name)))?.slug;
  if (slug) bySlug.get(slug)?.beyond.push({ item, collection: collection.slug });
}
for (const experience of traditional) {
  const text = `${experience.title} ${experience.subtitle} ${experience.intro}`;
  for (const town of towns) if (town.match.some(name => includesPlace(text, name))) town.experiences.push(experience);
}
for (const town of towns) {
  town.sites.sort((a, b) => (tierRank[a.classification] ?? 3) - (tierRank[b.classification] ?? 3) || a.number - b.number);
  const seen = new Set<string>();
  for (const site of town.sites) {
    const photo = site.photos[0];
    if (photo && !seen.has(photo.url) && town.story.length < 3) {
      seen.add(photo.url);
      town.story.push({ photo, site });
    }
  }
  town.photos = town.story.map(item => item.photo);
}

export const discoverTowns = towns.filter(town => town.sites.length + town.experiences.length + town.beyond.length > 0);

export function townThemes(town: Town) {
  const keys = new Set(town.sites.map(site => site.key));
  return allThemes.map(theme => ({
    slug: theme.slug,
    name: theme.name,
    keys: new Set(theme.categories.flatMap(category => category.siteKeys).filter(key => keys.has(key))),
  })).filter(theme => theme.keys.size > 0);
}

export const discoverSiteCount = tourismSites.length;

export type TownItem =
  | { kind: "site"; key: string; site: TourismSite }
  | { kind: "experience"; key: string; experience: TraditionalExp }
  | { kind: "beyond"; key: string; entry: Town["beyond"][number] };

/** Everything a town page lists under "More Adventures Await": places, then experiences, then Beyond stories. */
export function townItems(town: Town): TownItem[] {
  return [
    ...town.sites.map(site => ({ kind: "site" as const, key: site.key, site })),
    ...town.experiences.map(experience => ({ kind: "experience" as const, key: experience.id, experience })),
    ...town.beyond.map(entry => ({ kind: "beyond" as const, key: entry.item.id, entry })),
  ];
}

/** Filter tabs for a town page, built only from what the town actually has; a tab is never empty. */
export function townFilters(town: Town) {
  const filters = townThemes(town).map(theme => ({ id: theme.slug, name: theme.name, keys: theme.keys }));
  if (town.experiences.length) filters.push({ id: "living-culture", name: "Living Culture", keys: new Set(town.experiences.map(item => item.id)) });
  if (town.beyond.length) filters.push({ id: "gambia-beyond", name: "Gambia Beyond", keys: new Set(town.beyond.map(entry => entry.item.id)) });
  return filters.filter(filter => filter.keys.size > 0);
}
