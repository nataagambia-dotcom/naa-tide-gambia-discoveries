import inventory from '@/data/nature-inventories.json';
import { findSite } from '@/lib/tourism';
import type { Reading } from '@/lib/further-reading';

export type NatureKind = 'forests' | 'communities';
export type NatureEntry = (typeof inventory.forests)[number] | (typeof inventory.communities)[number];
export type NatureFilters = { q?: string; region?: string; status?: string; page?: number };
export function natureSearch(raw: Record<string, unknown>): NatureFilters {
  return {
    ...(typeof raw['q'] === 'string' && raw['q'] ? { q: raw['q'] } : {}),
    ...(typeof raw['region'] === 'string' && raw['region'] ? { region: raw['region'] } : {}),
    ...(typeof raw['status'] === 'string' && raw['status'] ? { status: raw['status'] } : {}),
    ...(Number(raw['page']) > 1 ? { page: Math.floor(Number(raw['page'])) } : {}),
  };
}
export function natureEntries(kind: NatureKind): NatureEntry[] { return inventory[kind]; }
export function natureSite(entry: NatureEntry) { return entry.siteKey ? findSite(entry.siteKey) : undefined; }
export function filterNatureEntries(kind: NatureKind, filters: NatureFilters) {
  const q = (filters.q ?? '').trim().toLowerCase();
  const compact = q.replace(/[^a-z0-9]/g, '');
  return natureEntries(kind).filter(entry => {
    const site = natureSite(entry);
    const text = `${entry.name} ${entry.location} ${entry.region} ${entry.note} ${site?.title ?? ''}`.toLowerCase();
    const id = (site?.registryId ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
    return (!q || text.includes(q) || (compact.length >= 4 && id.includes(compact))) &&
      (!filters.region || entry.region === filters.region) &&
      (!filters.status || (filters.status === 'registered' ? entry.status === 'Registered place' : filters.status === 'related' ? entry.status === 'Related registered place' : entry.status !== 'Registered place' && entry.status !== 'Related registered place'));
  });
}
const forestPhoto = findSite('NATAA-ID-G012')?.photos[0];
const communityPhoto = findSite('NATAA-ID-G066')?.photos[0];
export const natureCollections = {
  forests: {
    title: 'Where Nature Breathes', subtitle: 'Discover the forests of The Gambia',
    kicker: 'Beneath the canopy',
    lead: 'Follow the shade into another side of The Gambia. Coastal forests, riverine woodlands and open savannah reveal a country alive with birdsong, quiet trails and stories rooted in the land.',
    introTitle: 'A small country.\nA world beneath the leaves.',
    intro: 'Beyond the beaches, The Gambia’s green spaces invite a slower kind of discovery. From Abuko’s gallery forest to community woodlands inland, these landscapes shelter wildlife, support local livelihoods and hold the promise of thoughtful, nature-led journeys.',
    signoff: 'Step beneath the canopy. Reconnect with nature. Discover The Gambia.',
    image: forestPhoto, imageContext: 'Abuko Nature Reserve — collection cover',
    featured: [1, 9, 68, 72],
    pillars: [{ title: 'Listen to the forest', text: 'Discover birdsong, woodland textures and the changing light of the seasons.' }, { title: 'Walk with local knowledge', text: 'Ask about guides, permissions and trail conditions before setting out.' }, { title: 'Leave a lighter footprint', text: 'Respect wildlife, stay on authorised paths and take every piece of litter home.' }],
  },
  communities: {
    title: 'Guardians of Nature', subtitle: 'Discover The Gambia’s community-conserved landscapes',
    kicker: 'Landscapes with a living legacy',
    lead: 'Nature’s most powerful guardians are often the people who call it home. Meet the landscapes shaped by local knowledge, collective care and a deep connection between community and land.',
    introTitle: 'Protected by people.\nPassed on with pride.',
    intro: 'Across The Gambia, communities are safeguarding places that sustain livelihoods and connect generations. Mangroves, wetlands and countryside are more than scenery: they are living landscapes whose future depends on the people who know them best.',
    signoff: 'Meet the communities. Discover their landscapes. Support their legacy.',
    image: communityPhoto, imageContext: 'Bintang Bolong — representative community landscape, not a conservation-area boundary',
    featured: [1, 9, 10],
    pillars: [{ title: 'People at the heart', text: 'Value local knowledge and ask permission before entering community-managed land.' }, { title: 'Landscapes that sustain', text: 'Explore the links between conservation, heritage and everyday livelihoods.' }, { title: 'Discovery that gives back', text: 'Choose locally led experiences when available and agree on respectful, fair participation.' }],
  },
};
export const natureReadings: Record<NatureKind, Reading[]> = {
  forests: [
    { citation: 'NaTAA Gambia (2026). Where Nature Breathes: Forest Inventory. Research edition, December 2026. 66 historical rows and 13 supplementary records; current designations and access require verification.', medium: 'Supplied research inventory', year: 2026 },
    { citation: 'Department of Forestry, The Gambia (n.d.). Forestry. Ministry of Environment, Climate Change and Natural Resources.', medium: 'Institutional resource', url: 'https://meccnar.gov.gm/forestry' },
    { citation: 'FAOLEX (n.d.). Forest park declarations, The Gambia. Legal text hosted by the Food and Agriculture Organization of the United Nations.', medium: 'Legal reference', url: 'https://faolex.fao.org/docs/pdf/gam41087.pdf' },
    { citation: 'Food and Agriculture Organization of the United Nations (n.d.). Forestry reference on The Gambia. Background reading linked in the supplied inventory.', medium: 'Forestry background resource', url: 'https://www.fao.org/4/x6808e/X6808E04.htm' },
  ],
  communities: [
    { citation: 'NaTAA Gambia (2026). Guardians of Nature: ICCA Inventory. Working research edition, December 2026. 14 historical entries and four reported 2024 additions; official assessment pending.', medium: 'Supplied research inventory', year: 2026 },
    { citation: 'Ministry of Environment, Climate Change and Natural Resources, The Gambia (n.d.). Information on protected areas in The Gambia.', medium: 'Institutional resource', url: 'https://meccnar.gov.gm/information-protected-areas-gambia' },
  ],
};
