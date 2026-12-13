import type { TourismSite } from "@/lib/tourism";

export type Reading = {
  citation: string;
  medium: string;
  year?: number;
  url?: string;
};

const highpointArticle: Reading = {
  citation: "Gilbertson, E. and Gilbertson, M. (2025). ‘Determination of new national highpoints of five African and Asian countries—Saudi Arabia, Uzbekistan, Gambia, Guinea-Bissau, and Togo’. Progress in Physical Geography: Earth and Environment.",
  medium: "Peer-reviewed journal article",
  year: 2025,
  url: "https://doi.org/10.1177/03091333251401102",
};

const expeditionReport: Reading = {
  citation: "Gilbertson, E. (2022, updated 2026). ‘The Gambia Highpoint’. Country Highpoints.",
  medium: "Expedition report · Web article",
  year: 2022,
  url: "https://www.countryhighpoints.com/gambia-highpoint/",
};

export const highpointReadings: Reading[] = [highpointArticle, expeditionReport];

export const redRockReading: Reading = {
  citation: "Manneh, F. (2022). ‘The Saga of Red Rock: Discovering The Tallest Hill In The Gambia?’. The Alkamba Times, 28 December 2022.",
  medium: "Newspaper investigation",
  year: 2022,
  url: "https://alkambatimes.com/the-saga-of-red-rock-discovering-the-tallest-hill-in-the-gambia/",
};

export const niumiReadings: Reading[] = [
  {
    citation: "UNESCO (2024). ‘UNESCO designates 11 new biosphere reserves’. Man and the Biosphere Programme, 5 July 2024; updated 19 March 2026.",
    medium: "Institutional announcement",
    year: 2024,
    url: "https://www.unesco.org/en/articles/unesco-designates-11-new-biosphere-reserves-1",
  },
  {
    citation: "UNESCO (2024). ‘Niumi Biosphere Reserve’. Man and the Biosphere Programme.",
    medium: "Institutional profile",
    year: 2024,
    url: "https://www.unesco.org/en/mab/niumi",
  },
  {
    citation: "UNESCO (n.d.). ‘World Network of Biosphere Reserves’. Man and the Biosphere Programme.",
    medium: "Institutional directory",
    url: "https://www.unesco.org/en/mab/list",
  },
];

const hillKeys = new Set(["NATAA-ID-D016", "NATAA-ID-G114", "NATAA-ID-G115", "NATAA-ID-G116"]);

function inferMedium(text: string) {
  if (/dictionary|political history|\bbook\b/i.test(text)) return "Book";
  if (/journal|progress in physical geography|research/i.test(text)) return "Academic research";
  if (/unesco|ministry|government|ramsar/i.test(text)) return "Institutional reference";
  if (/times|newspaper|gazette/i.test(text)) return "Newspaper / media archive";
  if (/youtube|video|channel/i.test(text)) return "Video / channel";
  return "Background reference";
}

function inferUrl(text: string) {
  const embedded = text.match(/https?:\/\/\S+/)?.[0];
  if (embedded) return embedded;
  if (/UNESCO.*Kunta.*Maps/i.test(text)) return "https://whc.unesco.org/en/list/761/maps/";
  if (/UNESCO · Kunta|UNESCO World Heritage Centre · Kunta/i.test(text)) return "https://whc.unesco.org/en/list/761/";
  if (/UNESCO · Niumi Biosphere Reserve/i.test(text)) return "https://www.unesco.org/en/mab/niumi";
  if (/UNESCO · Stone/i.test(text)) return "https://whc.unesco.org/en/list/1226/";
  if (/Ministry of Environment.*Protected Areas/i.test(text)) return "https://meccnar.gov.gm/information-protected-areas-gambia";
  if (/National Centre for Arts and Culture · Sacred Sites|NCAC · Sacred Sites/i.test(text)) return "https://ncac.gm/sacred-sites/";
  if (/Ramsar Sites Information Service/i.test(text)) return "https://rsis.ramsar.org/";
  if (/Chimpanzee Rehabilitation Project · River Gambia/i.test(text)) return "https://friendsofanimals.org/crp/";
  if (/Food and Agriculture Organization.*Gambia Country Report/i.test(text)) return "https://www.fao.org/4/ab566e/AB566E04.htm";
  if (/Country Highpoints/i.test(text)) return "https://www.countryhighpoints.com/gambia-highpoint/";
  return undefined;
}

export function readingAge(year?: number) {
  if (!year) return "Background reading";
  if (year >= 2021) return "Recent research";
  if (year >= 2000) return "Established research";
  return "Historical / older work";
}

export function readingsForSite(site: TourismSite): Reading[] {
  if (site.key === "NATAA-ID-D015") return niumiReadings;
  if (site.key === "NATAA-ID-G117") return [redRockReading, ...highpointReadings];
  if (hillKeys.has(site.key)) return highpointReadings;
  return site.furtherReading.map(text => {
    const year = Number(text.match(/\b(19|20)\d{2}\b/)?.[0]) || undefined;
    const url = inferUrl(text);
    return { citation: text, medium: inferMedium(text), ...(year ? { year } : {}), ...(url ? { url } : {}) };
  });
}

export function sourceUrl(source: string) {
  return inferUrl(source);
}
