import records from "@/data/tourism-sites.json";

export type SitePhoto = { url: string; alt: string; credit: string; source: string; licenseUrl: string };
export type TourismSite = Omit<(typeof records)[number], "photos" | "coords" | "distances" | "hours" | "passIncluded"> & { photos: SitePhoto[]; coords: [number, number] | null; distances: (string | null)[]; hours: string | null; passIncluded: boolean };
export const tourismSites: TourismSite[] = records as TourismSite[];
export const regions = [...new Set(tourismSites.map(site => site.region))];
export const themes = [...new Set(tourismSites.flatMap(site => site.themes))].sort();
export type SiteFilters = { q?: string; region?: string; classification?: string; theme?: string; page?: number };
export function filterSites(filters: SiteFilters) {
  const query = (filters.q ?? "").trim().toLocaleLowerCase();
  return tourismSites.filter(site =>
    (!query || `${site.title} ${site.manuscriptId} ${site.location} ${site.themes.join(" ")}`.toLocaleLowerCase().includes(query)) &&
    (!filters.region || site.region === filters.region) &&
    (!filters.classification || site.classification === filters.classification) &&
    (!filters.theme || site.themes.includes(filters.theme)));
}
export function findSite(key: string) { return tourismSites.find(site => site.key === key); }
export const hubs = ["Kololi / Senegambia strip", "Banjul city centre", "Banjul International Airport", "Kotu", "Janjanbureh"];
export function mapsUrl(site: TourismSite, origin?: string) {
  const destination = site.mapQuery ?? `${site.title}, ${site.location}`;
  return origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${origin}, The Gambia`)}&destination=${encodeURIComponent(destination)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
}
// Supplied specifically for Kunta Kinteh Island; never reused on another record.
export const kuntaVisit = {
  length: "Half day including the crossing",
  hours: "Daily 08:00–18:00 (crossings weather permitting)",
  cost: "Site fee from D200 per person; boat crossing from D500 per boat",
  bestTime: "November to February, early morning for calm water",
  directions: "Ferry or Senegambia Bridge to the north bank, then road to Albreda (about 2 hours from Banjul), then a 15-minute pirogue crossing.",
  accessibility: "Uneven ground and a step down into the boat. Not suitable for wheelchairs; assistance available at the landing.",
  highlights: ["Ruins of the 17th-century fort and slave holding cells", "Pirogue crossing from Albreda with local boatmen", "Guides from the neighbouring villages who tell the story first-hand", "Views back across the widest reach of the river"],
  tips: ["Combine with Juffureh and the Roots museum in one trip", "Wear shoes with grip — the landing is sandy and the ruins are rough", "Bring water; there is no kiosk on the island"],
  distances: ["42 km · ~1 h 21 min", "28 km · ~54 min", "32 km · ~1 h 2 min", "40 km · ~1 h 19 min", "174 km · ~5 h 40 min"],
};