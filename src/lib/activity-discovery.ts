import { expSlug, findExp, findRegen, photoCredit as experienceCredit, type RegenCategory, type TraditionalExp } from "@/lib/experience";
import { findSite, matchesSiteQuery, type TourismSite } from "@/lib/tourism";
import { findTtd, ttdCredit, type TtdCollection } from "@/lib/things-to-do";
import { findListing, type Listing } from "@/lib/top-picks";
import { findTheme, foodGuide, type FoodItem, type ThemePhoto } from "@/lib/themes";

export type ActivityGroupId =
  | "wellness-spa" | "romantic-escapes" | "eco-retreats"
  | "restaurants" | "local-food" | "street-foods" | "shopping" | "after-dark"
  | "golf" | "cycling" | "water-sports" | "beach-sports" | "wrestling" | "football" | "horse-riding" | "running" | "events" | "fitness"
  | "family-days-out" | "kids-activities" | "educational" | "family-attractions" | "wildlife-nature" | "family-beach" | "family-adventures" | "family-culture"
  | "ecotourism" | "community-based-tourism" | "regenerative-tourism" | "agritourism" | "responsible-travel"
  | "meetings-conferences" | "incentive-travel" | "exhibitions-trade-shows" | "corporate-retreats" | "business-travel"
  | "discover-banjul" | "shore-excursions" | "heritage-cultural-tours" | "nature-wildlife-excursions" | "shopping-dining" | "beach-escapes" | "half-day-experiences" | "full-day-experiences";
export type ActivityBasePath = "/things-to-do/relaxation" | "/things-to-do/dine" | "/things-to-do/sports" | "/things-to-do/family" | "/things-to-do/sustainable-travel" | "/things-to-do/mice" | "/things-to-do/cruise-visitors";
export type ActivityPhoto = { url: string; alt: string; credit: string; source: string; contextLabel?: string };
export type ActivitySearch = { group?: ActivityGroupId; topic?: string; q?: string; page?: number };
export type ActivityFilters = { topic?: string; q?: string };

type RecordBase = { id: string; title: string; topics: string[] };
export type ActivityRecord =
  | (RecordBase & { kind: "site"; site: TourismSite; photoIndex?: number })
  | (RecordBase & { kind: "guide"; collection: TtdCollection; guide: string })
  | (RecordBase & { kind: "listing"; listing: Listing })
  | (RecordBase & { kind: "experience"; experience: TraditionalExp })
  | (RecordBase & { kind: "regenerative"; experience: RegenCategory })
  | (RecordBase & { kind: "food"; item: FoodItem; sectionId: string });

export type ActivityGroup = {
  id: ActivityGroupId;
  name: string;
  description: string;
  records: ActivityRecord[];
  cover?: ActivityPhoto | undefined;
  note?: string;
};

export type ActivityPageDefinition = {
  basePath: ActivityBasePath;
  title: string;
  lead: string;
  bandTitle: string;
  variant: "three" | "five" | "sports" | "family" | "sustainable" | "mice" | "cruise";
  /** Dedicated pages list only their own records: no sibling tabs, filters, search or related band. */
  recordsOnly?: boolean;
  showAllTab: boolean;
  groups: readonly ActivityGroup[];
};

const groupIds: ActivityGroupId[] = [
  "wellness-spa", "romantic-escapes", "eco-retreats",
  "restaurants", "local-food", "street-foods", "shopping", "after-dark",
  "golf", "cycling", "water-sports", "beach-sports", "wrestling", "football", "horse-riding", "running", "events", "fitness",
  "family-days-out", "kids-activities", "educational", "family-attractions", "wildlife-nature", "family-beach", "family-adventures", "family-culture",
  "ecotourism", "community-based-tourism", "regenerative-tourism", "agritourism", "responsible-travel",
  "meetings-conferences", "incentive-travel", "exhibitions-trade-shows", "corporate-retreats", "business-travel",
  "discover-banjul", "shore-excursions", "heritage-cultural-tours", "nature-wildlife-excursions", "shopping-dining", "beach-escapes", "half-day-experiences", "full-day-experiences",
];

export function isActivityGroup(value: unknown): value is ActivityGroupId {
  return typeof value === "string" && groupIds.includes(value as ActivityGroupId);
}

export function validateActivitySearch(search: Record<string, unknown>): ActivitySearch {
  const group = search["group"];
  const topic = search["topic"];
  const q = search["q"];
  const rawPage = Number(search["page"]);
  return {
    ...(isActivityGroup(group) ? { group } : {}),
    ...(typeof topic === "string" && topic ? { topic } : {}),
    ...(typeof q === "string" && q ? { q } : {}),
    ...(Number.isFinite(rawPage) && rawPage > 1 ? { page: Math.floor(rawPage) } : {}),
  };
}

export function collectionPhoto(slug: string): ActivityPhoto | undefined {
  const collection = findTtd(slug);
  return collection ? { url: collection.image, alt: collection.title, credit: ttdCredit(collection), source: collection.source } : undefined;
}

export function sitePhoto(key: string, photoIndex = 0): ActivityPhoto | undefined {
  const photos = findSite(key)?.photos;
  return photos?.[photoIndex] ?? photos?.[0];
}

export function themePhoto(slug: string): ThemePhoto | undefined {
  return findTheme(slug)?.photo ?? undefined;
}

export function listingPhoto(id: string): ActivityPhoto | undefined {
  const listing = findListing(id);
  if (!listing) return undefined;
  const own = listing.photos[0];
  if (own) return { ...own, alt: listing.name };
  const area = listing.areaPhotos[0];
  return area ? { ...area, alt: `${listing.town} area`, contextLabel: `Area photo · ${listing.town}` } : undefined;
}

export function experiencePhoto(id: string): ActivityPhoto | undefined {
  const experience = findExp(expSlug(id));
  const photo = experience?.photo;
  return experience && photo ? { url: photo.url, alt: experience.title, credit: experienceCredit(photo), source: photo.page } : undefined;
}

export function regenerativePhoto(slug: string): ActivityPhoto | undefined {
  const experience = findRegen(slug);
  const photo = experience?.photo;
  return experience && photo ? { url: photo.url, alt: experience.title, credit: experienceCredit(photo), source: photo.page } : undefined;
}

export function foodPhoto(id: string): ActivityPhoto | undefined {
  for (const section of foodGuide.sections) {
    const item = section.items.find(entry => entry.id === id);
    if (item?.photo) return item.photo;
  }
  return undefined;
}

export function guideRecord(collectionSlug: string, guide: string, topics?: string[]): ActivityRecord[] {
  const collection = findTtd(collectionSlug);
  if (!collection?.guides.includes(guide)) return [];
  return [{ id: `${collection.slug}:${guide}`, kind: "guide", title: guide, topics: topics ?? [collection.title], collection, guide }];
}

export function siteRecord(key: string, topics: string[], photoIndex?: number): ActivityRecord[] {
  const site = findSite(key);
  if (!site) return [];
  return [{ id: site.key, kind: "site", title: site.title, topics, site, ...(photoIndex === undefined ? {} : { photoIndex }) }];
}

export function listingRecord(id: string, topics?: string[]): ActivityRecord[] {
  const listing = findListing(id);
  if (!listing) return [];
  return [{ id: listing.id, kind: "listing", title: listing.name, topics: topics ?? [listing.category, listing.town], listing }];
}

export function experienceRecord(id: string, topics: string[]): ActivityRecord[] {
  const experience = findExp(expSlug(id));
  if (!experience) return [];
  return [{ id: experience.id, kind: "experience", title: experience.title, topics, experience }];
}

export function regenerativeRecord(slug: string, topics: string[]): ActivityRecord[] {
  const experience = findRegen(slug);
  if (!experience) return [];
  return [{ id: experience.id, kind: "regenerative", title: experience.title, topics, experience }];
}

export function foodRecord(id: string): ActivityRecord[] {
  for (const section of foodGuide.sections) {
    const item = section.items.find(entry => entry.id === id);
    if (item) return [{ id: item.id, kind: "food", title: item.title, topics: [item.category], item, sectionId: section.id }];
  }
  return [];
}

export function foodRecords(sectionIds: string[]): ActivityRecord[] {
  return foodGuide.sections.filter(section => sectionIds.includes(section.id)).flatMap(section => section.items.map(item => ({
    id: item.id,
    kind: "food" as const,
    title: item.title,
    topics: [item.category],
    item,
    sectionId: section.id,
  })));
}

export function activityRecordPhoto(record: ActivityRecord): ActivityPhoto | undefined {
  if (record.kind === "site") return record.site.photos[record.photoIndex ?? 0] ?? record.site.photos[0];
  if (record.kind === "guide") return collectionPhoto(record.collection.slug);
  if (record.kind === "listing") return listingPhoto(record.listing.id);
  if (record.kind === "experience") return experiencePhoto(record.experience.id);
  if (record.kind === "regenerative") return regenerativePhoto(record.experience.slug);
  return record.item.photo ?? undefined;
}

export function activityTopics(group: ActivityGroup): string[] {
  return [...new Set(group.records.flatMap(record => record.topics))];
}

export function filterActivityRecords(group: ActivityGroup, filters: ActivityFilters): ActivityRecord[] {
  const availableTopics = new Set(activityTopics(group));
  const topic = filters.topic && availableTopics.has(filters.topic) ? filters.topic : undefined;
  const query = filters.q?.trim() ?? "";
  return group.records.filter(record => {
    if (topic && !record.topics.includes(topic)) return false;
    if (record.kind === "site") return matchesSiteQuery(record.site, query, `${record.site.description} ${record.topics.join(" ")}`);
    const description = record.kind === "listing" ? record.listing.description
      : record.kind === "experience" || record.kind === "regenerative" ? `${record.experience.id} ${record.experience.title} ${record.experience.intro}`
        : record.kind === "food" ? record.item.description
          : record.kind === "guide" ? record.collection.title : "";
    return `${record.id} ${record.title} ${record.topics.join(" ")} ${description}`.toLocaleLowerCase().includes(query.toLocaleLowerCase());
  });
}
