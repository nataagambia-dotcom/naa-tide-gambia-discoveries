import records from '@/data/birds.json';
import { findTheme } from '@/lib/themes';
import type { Reading } from '@/lib/further-reading';
export const birds = records;
export type BirdRecord = (typeof birds)[number];
export const birdGroups = [...new Set(birds.map(b => b.group))].sort();
export const birdStatuses = ['All birds', 'Native residents', 'Migratory birds', 'Rare visitors', 'Non-native birds', 'Regional reference'];
export type BirdFilters = { q?: string; group?: string; status?: string; page?: number };
export function birdSearch(raw: Record<string, unknown>): BirdFilters {
  return { ...(typeof raw['q'] === 'string' && raw['q'] ? { q: raw['q'] } : {}), ...(typeof raw['group'] === 'string' && raw['group'] ? { group: raw['group'] } : {}), ...(typeof raw['status'] === 'string' && raw['status'] ? { status: raw['status'] } : {}), ...(Number.isFinite(Number(raw['page'])) && Number(raw['page']) > 1 ? { page: Math.floor(Number(raw['page'])) } : {}) };
}
const normal = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
export function filterBirds(filters: BirdFilters) {
  const q = normal(filters.q ?? '');
  return birds.filter(b => (!q || ( /^\d+$/.test(q) ? Number(q) === b.number : normal(`${b.name} ${b.scientific} ${b.group} ${b.identification} ${b.where}`).includes(q))) && (!filters.group || b.group === filters.group) && (!filters.status || filters.status === 'All birds' || b.status === filters.status));
}
export const birdHero = findTheme('birding')?.photo;
export const birdReadings: Reading[] = [
  { citation: 'NaTAA Gambia (2026). Bird Directory: Website Edition. Supplied regional reference collection of 699 entries, adapted from Gambia Birding Experience.', medium: 'Supplied reference directory', year: 2026 },
  { citation: 'Gambia Birding Experience (n.d.). Downloadable birding checklists. Regional reference source named in the supplied directory; inclusion does not establish Gambian occurrence.', medium: 'Regional checklist', url: 'https://www.gambia-birdingexperience.com/download.html' },
  { citation: 'Avibase (n.d.). Bird checklists of the world: The Gambia. Country-specific checklist.', medium: 'National checklist', url: 'https://avibase.bsc-eoc.org/checklist.jsp?region=GM' },
  { citation: 'Bird Guides Association, The Gambia (n.d.). Complete bird species checklist of The Gambia.', medium: 'Birding association checklist', url: 'https://www.birdguidesassociationthegambia.com/complete-bird-species-checklist-of-gambia/' },
  { citation: 'Cornell Lab of Ornithology (n.d.). eBird: The Gambia. Recorded observations and birding exploration.', medium: 'Observation resource', url: 'https://ebird.org/region/GM' },
  { citation: 'BirdLife International (n.d.). DataZone. Species and conservation information.', medium: 'Conservation resource', url: 'https://datazone.birdlife.org/' },
  { citation: 'Xeno-canto (n.d.). Sharing wildlife sounds from around the world. Bird sound reference library.', medium: 'Sound archive', url: 'https://xeno-canto.org/' },
];
