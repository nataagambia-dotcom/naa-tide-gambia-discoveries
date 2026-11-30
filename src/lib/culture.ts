import records from "@/data/culture-heritage.json";
import meta from "@/data/culture-meta.json";

export type HeritagePhoto = { url: string; alt: string; credit: string; source: string; license: string };

export type HeritageRecord = {
  entryId: string;
  slug: string;
  collection: string;
  title: string;
  subtitle: string;
  location: string;
  topic: string;
  topicSlugs: string[];
  description: string;
  historyAndContext: string;
  livingHeritage: string;
  visitorExperience: string;
  reference: string;
  researchStatus: string;
  sources: string[];
  photos: HeritagePhoto[];
  photoQuery: string;
  photoNote: string;
};

export type HeritageCollection = { slug: string; name: string; intro: string; subtitle: string; displayOrder: number };
export type HeritageTopic = { category_slug: string; topic_slug: string; title: string; sort_order: number; filter_group: string };

export const heritageRecords = records as unknown as HeritageRecord[];
export const collections = (meta.collections as HeritageCollection[]).slice().sort((a, b) => a.displayOrder - b.displayOrder);
export const heritageTopics = meta.topics as unknown as HeritageTopic[];

export const collectionSlugs = collections.map(collection => collection.slug);
export const topicSlugs = heritageTopics.map(topic => topic.topic_slug);
export const heritageCount = heritageRecords.length;

export function findCollection(slug: string) {
  return collections.find(collection => collection.slug === slug);
}

export function collectionByName(name: string) {
  return collections.find(collection => collection.name === name);
}

export function collectionRecords(slug: string) {
  return heritageRecords.filter(record => record.collection === slug);
}

export function collectionTopics(slug: string) {
  return heritageTopics
    .filter(topic => topic.category_slug === slug)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export function findRecord(id: string) {
  const key = id.toLowerCase();
  return heritageRecords.find(record => record.entryId.toLowerCase() === key || record.slug === key);
}

export type CollectionFilters = { topic?: string; q?: string };

export function filterCollection(slug: string, filters: CollectionFilters) {
  const query = (filters.q ?? "").trim().toLocaleLowerCase();
  return collectionRecords(slug).filter(record =>
    (!filters.topic || record.topicSlugs.includes(filters.topic)) &&
    (!query || [record.title, record.subtitle, record.description, record.historyAndContext, record.location, record.entryId]
      .join(" ")
      .toLocaleLowerCase()
      .includes(query)));
}

export function collectionPhoto(slug: string) {
  return collectionRecords(slug).find(record => record.photos.length > 0)?.photos[0];
}

export function recordNeighbours(slug: string, entryId: string) {
  const ordered = collectionRecords(slug).slice().sort((a, b) =>
    Number(a.entryId.slice(3)) - Number(b.entryId.slice(3)));
  const index = ordered.findIndex(record => record.entryId === entryId);
  return { previous: index > 0 ? ordered[index - 1] : undefined, next: index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : undefined };
}

// Collection lead paragraphs are supplied per collection; the two registers carry their own wording.
export function collectionLead(slug: string) {
  if (slug === "intangible") {
    return "Discover the 30 nationally inventoried traditions, their bearer communities, documented places and living knowledge. The national register is distinct from UNESCO inscription.";
  }
  if (slug === "symbols") {
    return "Explore the flag, anthem, national emblems, independence and the history of modern Gambian nationhood.";
  }
  return "Explore named people, places and cultural practices through documentary sources and community heritage.";
}

export function experienceHeading(slug: string) {
  return slug === "symbols" ? "Learn more and explore the history" : "Discover and explore respectfully";
}
