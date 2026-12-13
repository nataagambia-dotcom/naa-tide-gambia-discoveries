import records from "@/data/tourism-sites.json";
import reservationRecords from "@/data/registry-reservations.json";
import retirementRecords from "@/data/registry-retirements.json";
import reassignments from "@/data/registry-reassignments.json";

type RegistryReservation = { name: string; number: number; registryId: string; key: string; classification: string; reason: string };
const reservations: RegistryReservation[] = reservationRecords;

export type SitePhoto = { url: string; alt: string; credit: string; source: string; licenseUrl: string };
export type SiteStorySection = { title: string; paragraphs: string[]; subsections?: { title: string; paragraphs: string[] }[] };
export type TourismSite = Omit<(typeof records)[number], "photos" | "coords" | "distances" | "hours" | "passIncluded" | "storySections"> & { photos: SitePhoto[]; coords: [number, number] | null; distances: (string | null)[]; hours: string | null; passIncluded: boolean; categoryLabel?: string; visitLength?: string; bestTime?: string; entryCost?: string; storySections?: SiteStorySection[] };
// Keep retired records in the permanent ledger, but never count them as active attractions.
export const registryRecords: TourismSite[] = records as TourismSite[];
export const retiredSites = registryRecords.filter(site => retirementRecords.some(item => item.key === site.key));
export const tourismSites = registryRecords.filter(site => !retirementRecords.some(item => item.key === site.key));
/** Retired slots the owner left vacant for recycling: their ID and continuous number stay blank until reassigned. */
export const vacantKeys = new Set(retirementRecords.filter(item => "vacant" in item && item.vacant).map(item => item.key));
export const vacantSlots = [...registryRecords.filter(site => vacantKeys.has(site.key)).map(site => ({ number: site.number, registryId: site.registryId, classification: site.classification })), ...reassignments.map(({ number, registryId, classification }) => ({ number, registryId, classification }))].sort((a, b) => a.number - b.number);
export function canonicalSiteKey(key: string) {
  const stableKey = reassignments.find(item => item.newRegistryId.replace("NATAA ID-", "NATAA-ID-") === key)?.key ?? key;
  return retirementRecords.find(item => item.key === stableKey)?.replacementKey ?? stableKey;
}
export const regions = [...new Set(tourismSites.map(site => site.region))];
export const themes = [...new Set(tourismSites.flatMap(site => site.themes))].sort();
export type SiteFilters = { q?: string; region?: string; classification?: string; theme?: string; page?: number };
const idNorm = (v: string) => v.toLocaleLowerCase().replace(/[^a-z0-9]/g, "");
/** Matches a search against a place: a bare number finds its continuous list number; IDs match printed, manuscript or key form, with or without spaces/hyphens. */
export function matchesSiteQuery(site: TourismSite, raw: string | number, extra = "") {
  const q = String(raw ?? "").trim().toLocaleLowerCase();
  if (!q) return true;
  const n = q.replace(/^(no\.?|#)\s*/, "");
  const oldEntries = retiredSites.filter(item => canonicalSiteKey(item.key) === site.key);
  if (oldEntries.length) {
    // Vacant slots keep their numbers and IDs free for a future place, so only their old names still lead here.
    const merged = oldEntries.filter(item => !vacantKeys.has(item.key));
    if (/^\d+$/.test(n) && merged.some(item => Number(n) === item.number)) return true;
    const alias = idNorm(q);
    const extras = site.key === "NATAA-ID-G062" ? ["Lamin Daranka Channel", "Elephant Tree", "silk cotton"] : [];
    if (alias.length >= 4 && [...oldEntries.map(item => item.title), ...merged.flatMap(item => [item.registryId ?? item.manuscriptId ?? "", item.key]), ...extras].some(value => idNorm(value).includes(alias))) return true;
  }
  if (/^\d+$/.test(n)) return Number(n) === Number(site.number);
  const qid = idNorm(q);
  const reassigned = reassignments.some(item => item.key === site.key);
  if (qid && site.searchAliases?.some(alias => idNorm(alias).includes(qid))) return true;
  if (qid.length >= 4 && (reassigned ? [site.registryId] : [site.registryId, site.manuscriptId, site.key]).some(id => id && idNorm(id).includes(qid))) return true;
  if (site.key === "NATAA-ID-P001" && qid.length >= 4 && idNorm("Never Again Memorial").includes(qid)) return true;
  if (site.key === "NATAA-ID-P020" && qid && ["Westfield Junction", "Westfield Roundabout"].some(alias => idNorm(alias).includes(qid))) return true;
  if (site.key === "NATAA-ID-P006" && qid && ["Banjul", "Banjul Island", "Bathurst", "Bathurst Town Centre and colonial era buildings", "St Mary's Island", "St Mary Island", "Saint Mary's Island"].some(alias => idNorm(alias).includes(qid))) return true;
  return `${site.title} ${site.location} ${site.region} ${extra}`.toLocaleLowerCase().includes(q);
}
export function filterSites(filters: SiteFilters) {
  const query = (filters.q ?? "").trim().toLocaleLowerCase();
  return tourismSites.filter(site =>
    matchesSiteQuery(site, query, site.themes.join(" ")) &&
    (!filters.region || site.region === filters.region) &&
    (!filters.classification || site.classification === filters.classification) &&
    (!filters.theme || site.themes.includes(filters.theme)));
}
export function findSite(key: string) { return tourismSites.find(site => site.key === canonicalSiteKey(key)); }

export type RegistryIdentity = Omit<Pick<TourismSite, "title" | "number" | "key" | "registryId" | "manuscriptId">, "registryId" | "manuscriptId"> & { registryId?: string | null; manuscriptId?: string | null };
/** Permanent public IDs, internal keys and continuous numbers must remain unique; missing IDs are explicitly flagged. */
export function findRegistryIssues(sites: RegistryIdentity[]) {
  const issues: string[] = [];
  const checkUnique = (label: string, valueFor: (site: RegistryIdentity) => string | number | null | undefined) => {
    const seen = new Map<string | number, string>();
    for (const site of sites) {
      const value = valueFor(site);
      if (value == null || value === "") continue;
      const previous = seen.get(value);
      if (previous) issues.push(`Duplicate ${label} ${value}: ${previous} and ${site.title}`);
      else seen.set(value, site.title);
    }
  };
  for (const site of sites) if (!site.registryId && !site.manuscriptId) issues.push(`Permanent NaTAA ID needed: ${site.title}`);
  checkUnique("permanent NaTAA ID", site => site.registryId);
  checkUnique("internal key", site => site.key);
  checkUnique("continuous number", site => site.number);
  return issues;
}
export const registryReservations = reservations;
export const registryIssues = findRegistryIssues([...registryRecords, ...reservations.map(item => ({ ...item, title: item.name })), ...reassignments.map(item => ({ title: item.previousName, key: `reserved:${item.registryId}`, registryId: item.registryId, number: item.number }))]);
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