import { findBeyond, type BeyondItem, type BeyondPhoto } from "@/lib/beyond";
import { escapeDestinations, escapeGroups } from "@/lib/nearby-escapes";
import { findSite } from "@/lib/tourism";
import { travelNews } from "@/lib/travel-news";
import townHeroes from "@/data/town-heroes.json";

/** Nearby Escapes: Senegambia — begin in The Gambia, continue into Senegal. Destinations reuse the Nearby Escapes manuscript. */
export type SenegambiaPhoto = Pick<BeyondPhoto, "url" | "alt" | "credit" | "source"> & { originalUrl?: string };

const escapes = findBeyond("nearby-escapes");
const escapeItem = (id: string) => escapes?.items.find(item => item.id === id);
export const escapePhoto = (id: string): SenegambiaPhoto | undefined => escapeItem(id)?.photos[0];

const banjul = townHeroes.banjul;
export const gambiaPhoto: SenegambiaPhoto = { url: banjul.src, alt: banjul.alt, credit: `Photo: ${banjul.credit}`, source: banjul.source };
export const senegalPhoto = escapePhoto("dakar") ?? escapePhoto("goree-island");

/** Three ways to continue from Banjul to Dakar. Times are the owner's figures; the sea link awaits operator schedules. */
export const travelModes = [
  { id: "sea", title: "By sea", time: "About 3–4 hours", route: "Banjul ⇄ Dakar ferry", text: "A new direct sea link between the two capitals. Trial voyages were completed in November 2026 and reports describe a crossing of under five hours. Confirm sailing days and fares with the operator before you travel." },
  { id: "air", title: "By air", time: "About 45 minutes", route: "Banjul ⇄ Dakar flight", text: "The quickest hop between the two capitals: a short flight from Banjul International Airport. Check current schedules and fares with the airline." },
  { id: "road", title: "By road", time: "About 4–5 hours", route: "Barra · Karang · Kaolack · Dakar", text: "A fun road trip. Cross on the Banjul–Barra ferry, pass the Amdalai / Karang border and drive north with the Saloum Delta along the way. Allow extra time for the ferry and border." },
] as const;

export const rationale = [
  { tag: "Cultural Continuity", title: "One Shared Cultural Basin", text: "National borders never divided Senegambia’s living traditions. Travelers experience uninterrupted Mandinka, Wolof, Fula and Jola hospitality, centuries-old griot kora storytelling, and the cross-border Senegambian Stone Circles UNESCO megalithic corridor." },
  { tag: "Seamless Access", title: "Effortless Border Proximity", text: "Cross-border escapes begin close to the border: Fathala lies under 45 minutes beyond Barra via Karang, and Kafountine and Abéné sit a short drive south of Brikama and Giboro, making 1- to 4-day extensions effortless." },
  { tag: "Ecological Diversity", title: "Complementary Ecosystems", text: "Pair The Gambia’s lush riverine birding and historic island towns with the Sine-Saloum Delta’s tidal shell islands, Fathala’s dry savanna wildlife, or Casamance’s towering sacred silk-cotton forests and quiet palm-lined Atlantic beaches." },
] as const;

export type CorridorFilter = "north" | "south" | "quick" | "overland";
export const corridorFilters: { id: CorridorFilter; label: string }[] = [
  { id: "north", label: "North Corridor (Saloum & Dakar)" },
  { id: "south", label: "South Corridor (Casamance)" },
  { id: "quick", label: "1–2 Day Quick Escape" },
  { id: "overland", label: "3–5 Day Overland Loop" },
];
export const isCorridorFilter = (value: unknown): value is CorridorFilter => corridorFilters.some(item => item.id === value);

type CorridorRecord = {
  id: string; title: string; duration: string; tag: string; tone: "green" | "red" | "gold" | "blue"; filters: CorridorFilter[]; border: string; summary: string;
  highlights: string[]; itinerary: string[]; checklist: string[]; currency: string; budget: string;
  /** Nearby Escapes item ids, or permanent site keys for places inside The Gambia. */
  escapes: string[]; siteKeys: string[];
};

const corridorRecords: CorridorRecord[] = [
  {
    id: "fathala-saloum", title: "Fathala Wildlife & Sine-Saloum Delta Escape", duration: "1–2 Days", tag: "North Corridor", tone: "green", filters: ["north", "quick"],
    border: "Banjul–Barra Ferry & Amdalai / Karang Border",
    summary: "Just 35 minutes north of Barra, pair an early-morning open-savanna game drive in Fathala with sunset pirogue cruising through the UNESCO-listed Sine-Saloum mangrove islands.",
    highlights: ["Fathala Wildlife Reserve game drive spotting white rhinos, Derby elands, giraffes, zebras, and roan antelope.", "Toubacouta mangrove sunset pirogue excursion to Bird Island (Île aux Oiseaux).", "Cultural extension to historic Shell Island (Joal-Fadiouth) connected by wooden footbridges."],
    itinerary: ["Day 1: Catch the morning Banjul–Barra ferry and cross the Karang border (15 km north). Afternoon 4x4 safari in Fathala Wildlife Reserve; overnight in a riverside lodge in Toubacouta.", "Day 2: Morning mangrove pirogue trip through the Saloum Delta creeks and local oyster-harvesting villages; optional excursion north to Joal-Fadiouth Shell Island before returning via Karang."],
    checklist: ["Valid Passport (6+ months) & International Yellow Fever Certificate.", "Exit stamp at Amdalai (The Gambia) + Entry stamp at Karang (Senegal)—both posts sit 200m apart.", "For 1-day Fathala excursions, arrange return sept-place taxi or hotel transfer in advance."],
    currency: "Exchange GMD to West African CFA Francs (XOF) at licensed bureaux right outside the Karang border post. Fathala park fees are payable in XOF or major cards.",
    budget: "XOF 32,000 – 55,000 / day (~$52 – $90 USD including park entry & pirogue)",
    escapes: ["fathala-wildlife-reserve", "toubacouta", "saloum-delta"], siteKeys: [],
  },
  {
    id: "casamance-coast", title: "Casamance Coast: Abéné, Kafountine & Cap Skirring", duration: "2–4 Days", tag: "South Corridor", tone: "red", filters: ["south", "overland"],
    border: "Brikama & Giboro / Seleti Border",
    summary: "Cross south from Kombo into Senegal’s lush, river-laced Casamance region—celebrated for Jola cultural traditions, sacred silk-cotton trees, djembe workshops, and palm-fringed beaches.",
    highlights: ["Abéné sacred Bantaba silk-cotton trees and vibrant West African drumming & dance workshops.", "Kafountine artisan pirogue landings, bustling fish-smoking beach, and Karone Island creek tours.", "Quiet palm-lined Atlantic beaches and community eco-lodges stretching south toward Cap Skirring."],
    itinerary: ["Day 1: Shared bush taxi from Brikama south to the Giboro/Seleti border (30 mins), continuing straight into Abéné. Afternoon walk to the sacred Bantaba tree and beach.", "Day 2: Travel 15 minutes south to Kafountine for the dramatic afternoon fishing boat landing and coastal eco-camp stay.", "Day 3–4: Boat excursion through the Karone Islands or overland south via Ziguinchor to Cap Skirring’s tranquil coves before returning north."],
    checklist: ["Valid Passport & Yellow Fever Certificate required at Giboro (Gambia) and Seleti (Senegal).", "Carry small XOF denominations for local clando shared taxis between Seleti, Abéné, and Kafountine.", "Ask local hosts before photographing sacred forest shrines (Bois Sacré)."],
    currency: "Money changers at Giboro/Seleti offer fair GMD-to-XOF rates. Note that ATMs are scarce in Abéné/Kafountine; withdraw cash in Brikama or Ziguinchor.",
    budget: "XOF 18,000 – 32,000 / day (~$30 – $52 USD)",
    escapes: ["kafountine", "cap-skirring", "oussouye-jola-cultural-landscapes"], siteKeys: [],
  },
  {
    id: "megaliths-loop", title: "UNESCO Senegambian Megaliths & River Crossing Loop", duration: "3–4 Days", tag: "Inland Heritage Corridor", tone: "gold", filters: ["north", "overland"],
    border: "Wassu / Farafenni–Keur Ayib & Local Bush Tracks",
    summary: "Trace one of West Africa’s most extraordinary archaeological landscapes—linking the twin Gambian and Senegalese clusters of the UNESCO World Heritage Senegambian Stone Circles.",
    highlights: ["Cross-border archaeological trail connecting The Gambia’s Wassu & Kerbatch Stone Circles with Senegal’s Sine Ngayène & Wanar UNESCO sites.", "Overland river crossing via historic Janjanbureh (MacCarthy Island) and the Trans-Gambia Senegambia Bridge.", "Rural Saloum hinterland villages, baobab savannas, and local pottery markets."],
    itinerary: ["Day 1: Travel upriver along The Gambia’s North Bank to explore the Wassu and Kerbatch megalithic stone circles and site museums; ferry across to Janjanbureh Island.", "Day 2: Cross north via Farafenni / Keur Ayib border post into Senegal’s Kaolack region to visit the monumental Sine Ngayène double stone circle complex.", "Day 3–4: Continue to the finely carved lyre stones of Wanar before looping west through the Saloum basin back toward Banjul."],
    checklist: ["Valid Passport & Yellow Fever Card; official immigration stamping is available at Farafenni / Keur Ayib.", "Hire a local guide or chartered sept-place vehicle for rural stretches between Sine Ngayène and Wanar.", "Carry sufficient drinking water and sun protection for open savanna archaeological sites."],
    currency: "Exchange GMD to XOF in Farafenni before crossing Keur Ayib, as rural megalithic villages operate strictly on XOF cash.",
    budget: "XOF 20,000 – 35,000 / day (~$33 – $58 USD)",
    escapes: [], siteKeys: ["NATAA-ID-D002", "NATAA-ID-D003"],
  },
  {
    id: "dakar-goree", title: "Dakar & Île de Gorée Cultural Express", duration: "3–5 Days", tag: "North Urban & Heritage Corridor", tone: "blue", filters: ["north", "overland"],
    border: "Barra–Karang–Kaolack–Dakar Highway",
    summary: "Combine tranquil Gambian river towns with the cosmopolitan energy, contemporary art galleries, live Mbalax music, and historic island landmarks of Senegal’s Atlantic capital.",
    highlights: ["Île de Gorée UNESCO World Heritage island, House of Slaves (Maison des Esclaves), and car-free pastel alleyways.", "Dakar vibrant arts, Dakar Biennale galleries, Marche Kermel, and live acoustic/Mbalax music venues.", "Lake Retba (Lac Rose) salt-harvesting dunes paired with an overnight stopover in the Saloum Delta."],
    itinerary: ["Day 1: Early Banjul–Barra ferry and Karang crossing; express sept-place taxi via Kaolack to Dakar. Or take the new Banjul–Dakar sea link or a short flight.", "Day 2: Morning chaloupe ferry from Dakar port to Île de Gorée; afternoon exploration of Plateau markets and IFAN Museum.", "Day 3: Excursion to Lake Retba (Lac Rose) and coastal fishing villages, or Ngor Island art studios.", "Day 4–5: Return south with a relaxing overnight stopover in Toubacouta (Sine-Saloum) before crossing back into The Gambia."],
    checklist: ["Valid Passport & Yellow Fever Card required at Amdalai / Karang.", "Book Gorée Island ferry tickets at the Gare Maritime in Dakar; keep small XOF bills for urban taxis.", "Allow buffer time for Dakar metropolitan traffic on return departure mornings."],
    currency: "Dakar has widespread Visa/Mastercard ATMs and card acceptance; exchange remaining XOF back to GMD at Karang on your return.",
    budget: "XOF 30,000 – 50,000 / day (~$50 – $82 USD)",
    escapes: ["dakar", "goree-island", "lake-retba", "toubacouta"], siteKeys: [],
  },
];

export const corridors = corridorRecords.map(record => {
  const sites = record.siteKeys.flatMap(key => { const site = findSite(key); return site ? [site] : []; });
  const places = record.escapes.flatMap(id => { const d = escapeDestinations[id]; return d && escapeItem(id) ? [{ id, name: d.name }] : []; });
  const sitePhoto = sites[0]?.photos[0];
  const photo: SenegambiaPhoto | undefined = escapePhoto(record.escapes[0] ?? "") ?? (sitePhoto ? { url: sitePhoto.url, alt: sitePhoto.alt, credit: sitePhoto.credit, source: sitePhoto.source } : undefined);
  return { ...record, sites, places, photo };
});
export const corridorsFor = (filter?: CorridorFilter) => filter ? corridors.filter(c => c.filters.includes(filter)) : corridors;

export const essentials = [
  { tag: "Entry", title: "Documents & Health", text: "Carry a valid Passport (6+ months validity) and your international Yellow Fever Vaccination Certificate. ECOWAS citizens travel visa-free; most international visitors enter Senegal visa-free for up to 90 days—always receive exit and entry stamps at both posts. Entry rules change, so confirm yours with official sources before you travel." },
  { tag: "Finance", title: "Currency (GMD ↔ XOF)", text: "The Gambia uses the Dalasi (GMD), while Senegal uses the West African CFA Franc (XOF). Licensed money changers operate directly at Karang, Giboro, and Farafenni borders—carry clean cash notes as rural ATMs can be intermittent." },
  { tag: "Posts", title: "Key Border Crossings", text: "North: Amdalai / Karang (to Fathala, Saloum & Dakar). South: Giboro / Seleti (to Abéné, Kafountine & Cap Skirring). Central: Farafenni / Keur Ayib (Trans-Gambia Senegambia Bridge)." },
  { tag: "Culture", title: "Cross-Border Etiquette", text: "Warm greetings (Salaam Aleekum / Kasumay in Casamance) open every interaction. Official border stamps are free—politely decline unofficial “fixers,” respect sacred forests (Bois Sacré), and support community eco-lodges." },
] as const;

/** Senegal destinations from Nearby Escapes, with the capital, Gorée and the dunes leading. Little Ghana stays in The Gambia. */
const lead = ["dakar", "goree-island", "lompoul-desert", "saint-louis", "fathala-wildlife-reserve", "saloum-delta", "cap-skirring", "lake-retba"];
const senegalIds = escapeGroups.filter(group => group.id !== "little-ghana").flatMap(group => group.items);
export const senegalDestinations = [...lead.filter(id => senegalIds.includes(id)), ...senegalIds.filter(id => !lead.includes(id))].flatMap(id => {
  const item: BeyondItem | undefined = escapeItem(id); const d = escapeDestinations[id];
  return item && d ? [{ id, name: d.name, summary: d.summary, time: item.time, photo: item.photos[0], lat: d.lat, lng: d.lng }] : [];
});

export const senegambiaNews = ["banjul-dakar-sea-link", "gambia-senegal-joint-tourism"].flatMap(slug => { const a = travelNews.find(item => item.slug === slug); return a ? [a] : []; });

/** Schematic map: Banjul to Dakar, with every Nearby Escapes destination placed by its own coordinates. */
export const mapPoint = (lat: number, lng: number) => ({ x: Math.round(((lng + 17.9) / 6.1) * 1000), y: Math.round(((16.5 - lat) / 4.6) * 754) });
export const banjulPoint = mapPoint(13.4549, -16.579);
export const dakarPoint = mapPoint(14.693, -17.447);
