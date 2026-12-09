import records from '@/data/bird-hotspots.json';
import { findSite } from '@/lib/tourism';
import type { Reading } from '@/lib/further-reading';
export const birdHotspots = records;
export type BirdHotspot = (typeof records)[number];
export type HotspotFilters = { q?: string; region?: string; habitat?: string; page?: number };
export const hotspotRegions = [...new Set(records.map(r => r.region))];
export const hotspotHabitats = [...new Set(records.flatMap(r => r.habitats))];
export function hotspotSearch(raw: Record<string, unknown>): HotspotFilters {
  return { ...(typeof raw['q'] === 'string' && raw['q'] ? { q: raw['q'] } : {}), ...(typeof raw['region'] === 'string' && raw['region'] ? { region: raw['region'] } : {}), ...(typeof raw['habitat'] === 'string' && raw['habitat'] ? { habitat: raw['habitat'] } : {}), ...(Number.isFinite(Number(raw['page'])) && Number(raw['page']) > 1 ? { page: Math.floor(Number(raw['page'])) } : {}) };
}
export function hotspotSite(h: BirdHotspot) { return h.siteKey ? findSite(h.siteKey) : undefined; }
export function filterHotspots(f: HotspotFilters) {
  const q = (f.q ?? '').trim().toLowerCase();
  return records.filter(h => (!q || `${h.name} ${h.birds} ${h.region} ${h.habitats.join(' ')}`.toLowerCase().includes(q)) && (!f.region || h.region === f.region) && (!f.habitat || h.habitats.includes(f.habitat)));
}
export function hotspotMapLink(h: BirdHotspot, directions = false) {
  // Use the named birding location, not a related site's different arrival target.
  const destination = `${h.name}, The Gambia`;
  return directions ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
}
export const hotspotSeasons = [
  { period: 'November–February', text: 'Excellent opportunities to observe resident birds and winter migrants.' },
  { period: 'March–May', text: 'Resident birds and departing seasonal migrants.' },
  { period: 'June–October', text: 'Green-season landscapes, breeding activity and seasonal plumage.' },
  { period: 'Throughout the year', text: 'Resident species across diverse natural habitats.' },
];
export const hotspotReadings: Reading[] = [
  { citation: 'NaTAA Gambia (2026). Birdwatching locations in The Gambia. Supplied 51-location destination guide; habitat-based bird associations are not verified individual sighting records.', medium: 'Supplied destination guide', year: 2026 },
  { citation: 'Avibase (n.d.). Bird checklists of the world: The Gambia.', medium: 'National checklist', url: 'https://avibase.bsc-eoc.org/checklist.jsp?region=GM' },
  { citation: 'Cornell Lab of Ornithology (n.d.). eBird: The Gambia. Observations and birding exploration.', medium: 'Observation resource', url: 'https://ebird.org/region/GM' },
  { citation: 'Bird Guides Association, The Gambia (n.d.). Complete bird species checklist of The Gambia.', medium: 'Association checklist', url: 'https://www.birdguidesassociationthegambia.com/complete-bird-species-checklist-of-gambia/' },
  { citation: 'BirdLife International (n.d.). DataZone. Species and conservation information.', medium: 'Conservation resource', url: 'https://datazone.birdlife.org/' },
];
