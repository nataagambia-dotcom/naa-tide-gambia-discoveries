import townHeroes from "@/data/town-heroes.json";
import { regions as guideRegions } from "@/lib/regions";
import { findSite, type TourismSite, type SitePhoto } from "@/lib/tourism";

/** Discover Your Gambia — the domestic tourism page. Journeys reference active registry places by permanent key; no prices, hosts or bookings are claimed. */
export const tripFilters = [
  { id: "river", label: "River & Mangroves" },
  { id: "culture", label: "Culture & Heritage" },
  { id: "eco", label: "Nature & Community" },
] as const;
export type TripFilter = (typeof tripFilters)[number]["id"];
export const isTripFilter = (value: unknown): value is TripFilter => tripFilters.some(item => item.id === value);

type JourneyDef = { id: string; title: string; tag: string; text: string; cats: readonly TripFilter[]; keys: readonly string[] };
const defs: readonly JourneyDef[] = [
  { id: "tumani-tenda", title: "Tumani Tenda & Kafuta", tag: "Community & Bee Farm", cats: ["eco", "river"], keys: ["NATAA-ID-G051", "NATAA-ID-G053"],
    text: "A village community area beside the creeks at Kafuta, with a community apiary where bees connect flowering plants, honey and rural enterprise." },
  { id: "janjanbureh-wassu", title: "Janjanbureh & Wassu Circles", tag: "UNESCO Heritage & Island Life", cats: ["culture", "river"], keys: ["NATAA-ID-P050", "NATAA-ID-D002", "NATAA-ID-G105"],
    text: "Walk the historic river island once called MacCarthy Island, stand among the ancient laterite pillars at Wassu, and follow the river towards the Baboon Islands." },
  { id: "kartong", title: "Kartong & Allahein River", tag: "Southern Coast & Border River", cats: ["eco", "river"], keys: ["NATAA-ID-G039", "NATAA-ID-G055", "NATAA-ID-G046"],
    text: "Sandy shores, quiet wetlands and the river where The Gambia meets Senegal — the far south of the coast, a world away from the Kombo commute." },
  { id: "jinack-bao-bolong", title: "Jinack Island & Bao Bolong", tag: "Island Tranquillity & Wetlands", cats: ["river", "eco"], keys: ["NATAA-ID-G070", "NATAA-ID-G093", "NATAA-ID-D015"],
    text: "Cross from Barra into beaches, wetlands and village life on Jinack, then discover the mangrove tributaries of Bao Bolong inside the Niumi landscape." },
  { id: "basse-koina", title: "Basse, Fatoto & Koina", tag: "The Far East Adventure", cats: ["culture"], keys: ["NATAA-ID-G109", "NATAA-ID-P065", "NATAA-ID-P066"],
    text: "Journey to the eastern tip of The Gambia: the historic market of Basse Santa Su, the river crossing at Fatoto and the border riverfront of Koina." },
  { id: "kiang-tendaba", title: "Kiang West & Tendaba", tag: "Woodland, Savanna & Birdlife", cats: ["eco", "river"], keys: ["NATAA-ID-G083", "NATAA-ID-G095"],
    text: "Woodland, savanna and riverine habitats in Kiang West National Park, with Tendaba’s riverside known for birding." },
  { id: "banjul", title: "Banjul, Our Capital", tag: "City Heritage on Your Doorstep", cats: ["culture"], keys: ["NATAA-ID-P001", "NATAA-ID-P007"],
    text: "See the capital as a visitor would: look up at Arch 22, then follow the colour and bustle into historic Albert Market." },
  { id: "bakau-kachikally", title: "Bakau & Kachikally", tag: "Sacred Pool & Living Tradition", cats: ["culture", "eco"], keys: ["NATAA-ID-G111", "NATAA-ID-P018"],
    text: "Behind the streets of Bakau lies a green sanctuary where crocodiles rest beside waters that have drawn generations, with its own ethnographic museum." },
];

export type Journey = Omit<JourneyDef, "keys"> & { sites: TourismSite[]; region: string };
export const journeys: Journey[] = defs.map(({ keys, ...rest }) => {
  const sites = keys.map(findSite).filter((site): site is TourismSite => Boolean(site));
  return { ...rest, sites, region: sites[0]?.region ?? "The Gambia" };
});
export const journeyKeys = defs.map(item => ({ id: item.id, keys: item.keys }));
export const journeysFor = (filter?: TripFilter) => filter ? journeys.filter(item => item.cats.includes(filter)) : journeys;
export const domesticRegions = guideRegions.map(region => region.slug === "greater-banjul" ? "Banjul" : region.slug === "kanifing" ? "Kanifing Municipality" : region.name);

export const reasons = [
  ["Keep Dalasis in Villages", "A weekend away can support rural women’s gardens, local boatmen, youth guides and family-run places to stay."],
  ["Protect Mangroves & Forests", "When communities earn from visitors, they have more reason to guard sacred forests, oyster mangroves and river wildlife."],
  ["Reconnect Our Youth to Roots", "Give children and students living stories — from Wassu’s ancient stone circles to Mandinka, Wolof, Fula, Jola and Serahule traditions."],
  ["Travel in Every Season", "Gambians can explore during the green season and school holidays, when international visitors are few and rural hosts are quietest."],
] as const;

export const ways = [
  ["Pledge to Holiday at Home", "Plan a family reunion, an office retreat or a school excursion upcountry this year — and tell others where you went."],
  ["Put Your Village, Farm or Craft on the Map", "Do you know a place, a women’s garden, a craft or a cultural troupe that deserves visitors? Tell NaTAA Gambia about it."],
  ["Become a Storyteller for Home", "Record the places you visit with the NaTAA Gambia Challenge and share your cards, so others follow your footsteps."],
] as const;

export const pledgeRoles = [
  { id: "travel", label: "Travel Local", hint: "Family, school or solo trips", line: "I am pledging to holiday at home in The Gambia" },
  { id: "host", label: "Host & Guide", hint: "Welcome Gambian visitors", line: "I want to welcome Gambian visitors to my community" },
  { id: "partner", label: "Partner & Act", hint: "Clean-ups, schools, groups", line: "I want my group to help Gambians discover their own country" },
] as const;
export type PledgeRole = (typeof pledgeRoles)[number]["id"];

/** The invitation a visitor shares with their own family and friends; nothing is sent to NaTAA. */
export function pledgeMessage(role: PledgeRole, name: string, home: string, plan: string) {
  const chosen = pledgeRoles.find(item => item.id === role) ?? pledgeRoles[0];
  return [`${chosen.line}${name.trim() ? ` — ${name.trim()}` : ""}${home ? `, ${home}` : ""}.`, plan.trim(), "Discover Your Gambia with NaTAA Gambia. Come. Experience. Belong."].filter(Boolean).join("\n");
}

const riverCover = townHeroes.janjanbureh;
export const domesticCover: SitePhoto = { url: riverCover.src, alt: riverCover.alt, credit: riverCover.credit, source: riverCover.source, licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
