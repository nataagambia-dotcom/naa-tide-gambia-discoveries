import records from "@/data/islands.json";
import { findSite, matchesSiteQuery, registryReservations } from "@/lib/tourism";
import type { Reading } from "@/lib/further-reading";

export const islandHero = { url: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Baobabs_on_James_Island_%284383600924%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", alt: "Baobabs and fort ruins on Kunta Kinteh Island in the River Gambia", credit: "Photo: Leonora (Ellie) Enking from East Preston, United Kingdom / Wikimedia Commons (CC BY-SA 2.0)", source: "https://commons.wikimedia.org/wiki/File:Baobabs_on_James_Island_(4383600924).jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0" };
const riverView = { url: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Gambia_River_in_Gambia_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", alt: "The River Gambia near Janjanbureh Island; representative view", credit: "Photo: Radosław Botev / Wikimedia Commons (CC BY 3.0 pl) · Representative River Gambia view, not this island", source: "https://commons.wikimedia.org/wiki/File:Gambia_River_in_Gambia_(2).jpg", licenseUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en" };
const mangroveView = { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Oyster_Creek_from_Denton_Bridge.JPG/1920px-Oyster_Creek_from_Denton_Bridge.JPG", alt: "Mangrove creek in the Tanbi wetlands; representative view", credit: "Photo: Atamari / Wikimedia Commons (CC BY-SA 3.0) · Representative Tanbi mangrove view, not this island", source: "https://commons.wikimedia.org/wiki/File:Oyster_Creek_from_Denton_Bridge.JPG", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" };
export const islandInterests = ["All", "History", "Nature", "Family", "Education", "Adventure", "Relaxation"];
export const islands = records.filter(island => !["lamin-island", "daranka-island"].includes(island.slug)).map(island => {
  const site = island.siteKey ? findSite(island.siteKey) : undefined;
  const reservation = registryReservations.find(item => item.name === island.name);
  return { ...island, site, reservation,
    registryId: site?.registryId ?? site?.manuscriptId ?? reservation?.registryId,
    number: site?.number ?? reservation?.number,
    classification: site?.classification ?? reservation?.classification,
  };
});
export type Island = typeof islands[number];
export const islandsAwaitingIds = islands.filter(island => !island.site);
// Chapters and timings come from the supplied manuscript, not inferred video transcripts.
export const islandDocumentarySource = {
  id: "Sf1I1x3tw-k",
  url: "https://www.youtube.com/watch?v=Sf1I1x3tw-k",
  label: "Island documentary featuring Hassoum Ceesay",
  reference: "Historical Chair · YouTube video · Reference Sf1I1x3tw-k",
};
export const islandChapters = [
  { slug: "dog-island", siteKey: "NATAA-ID-G081", name: "Dog Island", time: "2:30", seconds: 150, title: "The building of Bathurst & a place of refuge", topics: "Bathurst Banjul quarry stone churches merchants British Barra conflict 1830s naming history", explanation: "Historian Hassoum Ceesay describes stone quarried for early Bathurst’s government buildings, churches and merchants’ premises, and the island’s role as a refuge during the British–Barra conflict in the 1830s. He also recounts the story behind its name.", reason: "This segment connects an island landscape to the building of today’s Banjul and the memories of communities around the estuary.", note: "Historical accounts are attributed to the speaker; the naming story is presented as his account." },
  { slug: "pelican-island", siteKey: "NATAA-ID-G121", name: "Pelican Island", time: "5:00", seconds: 300, title: "Waterbirds & the natural heritage of the estuary", topics: "pelican birds waterbirds wildlife conservation nature estuary", explanation: "The report introduces Pelican Island as a haven for waterbirds. This is a natural-heritage segment rather than an account of a historic monument.", reason: "It explains why the collection includes wildlife sanctuaries alongside islands with built and colonial heritage.", note: "Bird sightings vary; this report does not confirm current access or guaranteed sightings." },
  { slug: "elephant-island", siteKey: "NATAA-ID-P076", name: "Elephant Island", time: "5:29", seconds: 329, title: "Riverboats & a former servicing stop", topics: "riverboat refuelling servicing transport Prince of Wales Lady Denham MV Stanhope maritime history", explanation: "Hassoum Ceesay describes a former refuelling and servicing stop for riverboats, naming the Prince of Wales, Lady Denham and MV Stanhope.", reason: "The account reveals how river islands supported transport and trade before modern road connections.", note: "The documentary places this stop near Dog Island, while mapping records identify an Elephant Island upstream. The historic stop’s precise location remains unresolved." },
];
export function filterIslandChapters(query = "", siteKey?: string) {
  const q = query.trim().toLocaleLowerCase();
  return islandChapters.filter(chapter => (!siteKey || chapter.siteKey === siteKey) &&
    (!q || `${islandDocumentarySource.label} ${islandDocumentarySource.reference} ${islandDocumentarySource.url} ${chapter.time} ${chapter.name} ${chapter.title} ${chapter.topics} ${chapter.explanation}`.toLocaleLowerCase().includes(q)));
}
export const islandChapterUrl = (seconds: number) => `${islandDocumentarySource.url}&t=${seconds}s`;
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
  return [4,5,6].includes(island.collectionOrder) ? mangroveView : riverView;
}
export const islandReadings: Reading[] = [
  { citation: "UNESCO World Heritage Centre (2003; ongoing). ‘Kunta Kinteh Island and Related Sites’. World Heritage List, property 761.", medium: "Institutional heritage record", year: 2003, url: "https://whc.unesco.org/en/list/761/" },
  { citation: "Historical Chair (n.d.). Island documentary featuring Hassoum Ceesay. YouTube video, Sf1I1x3tw-k. Dog Island: 2:30; Pelican Island: 5:00; Elephant Island: 5:29. Publication date and original channel attribution not supplied.", medium: "Video documentary · YouTube", url: "https://www.youtube.com/watch?v=Sf1I1x3tw-k" },
  { citation: "NaTAA Gambia (n.d.). ‘A Nation of Hidden Islands: Discover the extraordinary islands of The Gambia’. Revised collection manuscript. Island names and coordinate references are supplied research leads; unregistered entries and access remain subject to confirmation.", medium: "Collection manuscript · Unpublished" },
];
