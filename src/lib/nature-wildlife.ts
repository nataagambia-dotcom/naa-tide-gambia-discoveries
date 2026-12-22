import { findSite, matchesSiteQuery, tourismSites, type TourismSite } from "@/lib/tourism";
import { siteTypes } from "@/lib/site-types";

export type NatureGroupId = "birding" | "wildlife" | "nature" | "parks" | "islands";
export type NatureWildlifeFilters = { topic?: string; q?: string };

export const natureGroups = [
  { id: "birding", name: "Birding", coverKey: "NATAA-ID-G042", description: "Discover the remarkable birdlife of The Gambia, from wetlands to woodland habitats." },
  { id: "wildlife", name: "Wildlife", coverKey: "NATAA-ID-G111", description: "Explore wildlife habitats and responsible encounters with nature." },
  { id: "nature", name: "Nature", coverKey: "NATAA-ID-G066", description: "Discover rivers, mangroves, wetlands and natural landscapes." },
  { id: "parks", name: "National Parks and Forests", coverKey: "NATAA-ID-G012", description: "Explore protected landscapes, national parks and forests." },
  { id: "islands", name: "Islands", coverKey: "NATAA-ID-P006", coverIndex: 2, description: "Discover the islands of The Gambia and their distinctive landscapes." },
] as const;

export function isNatureGroup(value: unknown): value is NatureGroupId {
  return typeof value === "string" && natureGroups.some(group => group.id === value);
}

export function natureGroup(id: NatureGroupId) {
  return natureGroups.find(group => group.id === id) ?? natureGroups[0];
}

export function natureGroupPhoto(id: NatureGroupId) {
  const group = natureGroup(id);
  const photoIndex = "coverIndex" in group ? group.coverIndex : 0;
  const photos = findSite(group.coverKey)?.photos;
  return photos?.[photoIndex] ?? photos?.[0];
}

function matchesNatureGroup(site: TourismSite, id: NatureGroupId) {
  const text = `${site.title} ${site.categoryLabel ?? ""}`;
  if (id === "birding") return site.themes.includes("Birding") || /bird/i.test(text);
  if (id === "wildlife") return /wildlife|crocodile|monkey|baboon|reptile/i.test(text) || ["NATAA-ID-G012", "NATAA-ID-G019"].includes(site.key);
  if (id === "nature") return site.themes.includes("Nature & Wildlife") || site.themes.includes("Rivers & Wetlands");
  if (id === "parks") return /national park|forest|nature reserve|wetland reserve|biosphere reserve/i.test(text);
  return siteTypes(site).includes("Island");
}

export function natureGroupSites(id: NatureGroupId) {
  return tourismSites.filter(site => matchesNatureGroup(site, id));
}

export function natureSiteTopics(site: TourismSite) {
  return [...new Set([...site.themes, ...siteTypes(site)])];
}

const relevantTopics: Record<NatureGroupId, string[]> = {
  birding: ["Birding", "Wetland", "Natural Attractions", "Nature & Wildlife", "Rivers & Wetlands", "Ecotourism"],
  wildlife: ["Crocodile Pool", "Forest Park", "National Park", "Nature & Wildlife", "Ecotourism", "Heritage & Culture", "Spiritual Journey", "Educational Tourism"],
  nature: ["Nature & Wildlife", "Rivers & Wetlands", "Ecotourism", "Birding", "Wetland", "Mangrove", "Forest Park", "National Park", "Island", "Hills"],
  parks: ["National Park", "Forest Park", "Natural Attractions", "Biosphere Reserve", "Wetland", "Nature & Wildlife", "Ecotourism"],
  islands: ["Island", "Nature & Wildlife", "Rivers & Wetlands", "Heritage & Culture", "Educational Tourism", "UNESCO"],
};

export function natureGroupTopics(id: NatureGroupId) {
  const represented = new Set(natureGroupSites(id).flatMap(natureSiteTopics));
  return relevantTopics[id].filter(topic => represented.has(topic));
}

export function filterNatureWildlife(id: NatureGroupId, filters: NatureWildlifeFilters) {
  const availableTopics = new Set(natureGroupTopics(id));
  const topic = filters.topic && availableTopics.has(filters.topic) ? filters.topic : undefined;
  return natureGroupSites(id).filter(site => {
    const topics = natureSiteTopics(site);
    return (!topic || topics.includes(topic)) && matchesSiteQuery(site, filters.q ?? "", `${site.description} ${topics.join(" ")}`);
  });
}
