import { findSite, type TourismSite } from "@/lib/tourism";

const places = (...keys: string[]) => keys.map(findSite).filter((site): site is TourismSite => Boolean(site));

/** UNESCO designations shown on /unesco. Places join the registry by permanent key; nothing is duplicated here.
 *  World Heritage properties and the Biosphere Reserve are different kinds of recognition and stay labelled apart. */
export const unescoDesignations = [
  { id: "stone-circles", name: "Stone Circles of Senegambia", kind: "World Heritage property", label: "World Heritage", year: "inscribed 2006",
    note: "A property shared with Senegal. Its Gambian stone-circle groups are at Wassu and Kerbatch.",
    official: "https://whc.unesco.org/en/list/1226", places: places("NATAA-ID-D002", "NATAA-ID-D003") },
  { id: "kunta-kinteh", name: "Kunta Kinteh Island and Related Sites", kind: "World Heritage property", label: "World Heritage", year: "inscribed 2003",
    note: "The island, formerly James Island, and related sites along the River Gambia.",
    official: "https://whc.unesco.org/en/list/761", places: places("NATAA-ID-D001") },
  { id: "niumi", name: "Niumi Biosphere Reserve", kind: "Biosphere Reserve", label: "Biosphere Reserve", year: "designated 2024",
    note: "The Gambia's first UNESCO Biosphere Reserve, on the north bank of the River Gambia. It is not a World Heritage property.",
    official: "https://www.unesco.org/en/articles/unesco-designates-11-new-biosphere-reserves-1", places: places("NATAA-ID-D015") },
];
