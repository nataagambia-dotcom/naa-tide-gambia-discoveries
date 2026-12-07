import records from "@/data/islands.json";
import reservations from "@/data/registry-reservations.json";
import islandCover from "@/assets/wonders/islands.webp.asset.json";
import mangroveCover from "@/assets/wonders/mangroves.webp.asset.json";
import { findSite, matchesSiteQuery } from "@/lib/tourism";
import type { Reading } from "@/lib/further-reading";

export const islandHero = { url: islandCover.url, alt: "Illustrated forested river island inspired by The Gambia", credit: "AI-generated illustration · Representative River Gambia landscape, not a verified island photograph", source: "" };
export const islandInterests = ["All", "History", "Nature", "Family", "Education", "Adventure", "Relaxation"];
export const islands = records.map(island => {
  const site = island.siteKey ? findSite(island.siteKey) : undefined;
  const reservation = reservations.find(item => item.name === island.name);
  return { ...island, site, reservation,
    registryId: site?.registryId ?? site?.manuscriptId ?? reservation?.registryId,
    number: site?.number ?? reservation?.number,
    classification: site?.classification ?? reservation?.classification,
  };
});
export type Island = typeof islands[number];
export const islandsAwaitingIds = islands.filter(island => !island.site);
export function filterIslands(q = "", interest = "All") {
  const query = q.trim().toLocaleLowerCase();
  const safeInterest = islandInterests.includes(interest) ? interest : "All";
  return islands.filter(island => (safeInterest === "All" || island.interests.includes(safeInterest)) &&
    (!query || `${island.name} ${island.intro} ${island.region}`.toLocaleLowerCase().includes(query) ||
      Boolean(island.site && matchesSiteQuery(island.site, query))));
}
export function islandPhoto(island: Island) {
  const real = island.site?.photos[0];
  if (real) return real;
  if ([4,5,6].includes(island.collectionOrder)) return { ...islandHero, url: mangroveCover.url, alt: "Illustrated tidal mangrove landscape", credit: "AI-generated illustration · Representative mangroves, not a photograph of this island" };
  return { ...islandHero, credit: "AI-generated illustration · Representative river island, not a photograph of this island" };
}
export const islandReadings: Reading[] = [
  { citation: "UNESCO World Heritage Centre (2003; ongoing). ‘Kunta Kinteh Island and Related Sites’. World Heritage List, property 761.", medium: "Institutional heritage record", year: 2003, url: "https://whc.unesco.org/en/list/761/" },
  { citation: "Historical Chair (n.d.). Island documentary featuring Hassoum Ceesay. YouTube video, Sf1I1x3tw-k. Dog Island: 2:30; Pelican Island: 5:00; Elephant Island: 5:29. Publication date and original channel attribution not supplied.", medium: "Video documentary · YouTube", url: "https://www.youtube.com/watch?v=Sf1I1x3tw-k" },
  { citation: "NaTAA Gambia (n.d.). ‘A Nation of Hidden Islands: Discover the extraordinary islands of The Gambia’. Revised collection manuscript. Island names and coordinate references are supplied research leads; unregistered entries and access remain subject to confirmation.", medium: "Collection manuscript · Unpublished" },
];
