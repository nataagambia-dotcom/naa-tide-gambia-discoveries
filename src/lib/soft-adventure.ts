import { findSite, matchesSiteQuery, type TourismSite } from "@/lib/tourism";
import { siteTypes } from "@/lib/site-types";
import { findTheme } from "@/lib/themes";
import { findTtd, guideSlug, ttdCredit, type TtdCollection } from "@/lib/things-to-do";

export type SoftAdventureGroupId = "backpacking" | "hiking" | "cycling" | "forest-walks" | "off-road" | "cultural-tours" | "town-village" | "camping" | "glamping" | "donkey-cart" | "road-trips";
export type SoftAdventureFilters = { topic?: string; q?: string };
export type SoftAdventurePhoto = { url: string; alt: string; credit: string; source: string };

type GuideDefinition = { collection: string; name: string; topics: string[] };
type CoverDefinition = { siteKey: string; photoIndex?: number } | { collectionSlug: string } | { themeSlug: string };
export type SoftAdventureStyleId = "on-foot" | "on-wheels" | "culture" | "overnight";
/** Overview filters: every style lists only the collections tagged with it below. */
export const softAdventureStyles: { id: SoftAdventureStyleId; name: string }[] = [
  { id: "on-foot", name: "On Foot" },
  { id: "on-wheels", name: "On Wheels" },
  { id: "culture", name: "Culture & Community" },
  { id: "overnight", name: "Overnight & Outdoors" },
];
type SoftAdventureGroup = {
  id: SoftAdventureGroupId;
  styles: readonly SoftAdventureStyleId[];
  /** A collection with its own dedicated page instead of a record list. */
  page?: "/things-to-do/backpacking";
  name: string;
  description: string;
  cover?: CoverDefinition;
  guides?: GuideDefinition[];
  sites?: string[];
  photoIndexes?: Record<string, number>;
  note?: string;
};

export const softAdventureGroups = [
  {
    id: "backpacking",
    name: "Backpacking",
    description: "Cross The Gambia independently by shared minibus, ferry and pirogue.",
    styles: ["on-foot", "culture", "overnight"],
    page: "/things-to-do/backpacking",
    cover: { siteKey: "NATAA-ID-G083" },
  },
  {
    id: "hiking",
    styles: ["on-foot"],
    name: "Hiking",
    description: "Explore hiking experiences in The Gambia.",
    cover: { siteKey: "NATAA-ID-G073", photoIndex: 2 },
    guides: [{ collection: "adventure-and-outdoor-activities", name: "Guided Outdoor Adventure", topics: ["Hiking & Walks", "Outdoor Challenges", "Safety"] }],
    sites: ["NATAA-ID-G073", "NATAA-ID-G019", "NATAA-ID-G030", "NATAA-ID-G064"],
    photoIndexes: { "NATAA-ID-G073": 2, "NATAA-ID-G019": 1, "NATAA-ID-G030": 2, "NATAA-ID-G064": 2 },
  },
  {
    id: "cycling",
    styles: ["on-wheels"],
    name: "Countryside Cycling",
    description: "Explore countryside cycling experiences in The Gambia.",
    cover: { themeSlug: "bike-touring" },
    guides: [{ collection: "adventure-and-outdoor-activities", name: "Countryside Cycling", topics: ["Cycling", "Equipment & Guides", "Safety"] }],
  },
  {
    id: "forest-walks",
    styles: ["on-foot"],
    name: "Forest Trail Walks",
    description: "Explore forest trail walks in The Gambia.",
    cover: { siteKey: "NATAA-ID-G012", photoIndex: 1 },
    guides: [{ collection: "adventure-and-outdoor-activities", name: "Forest Trail Walk", topics: ["Hiking & Walks", "Equipment & Guides", "Safety"] }],
    sites: ["NATAA-ID-G012", "NATAA-ID-G019", "NATAA-ID-G064"],
    photoIndexes: { "NATAA-ID-G012": 1, "NATAA-ID-G019": 1, "NATAA-ID-G064": 2 },
  },
  {
    id: "off-road",
    styles: ["on-wheels"],
    name: "Off-Road Excursions",
    description: "Explore off-road excursions in The Gambia.",
    cover: { collectionSlug: "adventure-and-outdoor-activities" },
    guides: [{ collection: "adventure-and-outdoor-activities", name: "Off-Road Excursion", topics: ["Off-Road Activities", "Equipment & Guides", "Safety"] }],
  },
  {
    id: "cultural-tours",
    styles: ["culture"],
    name: "Cultural Tours",
    description: "Explore cultural tours in The Gambia.",
    cover: { siteKey: "NATAA-ID-P032" },
    guides: [
      { collection: "guided-tours,-routes-and-excursions", name: "Guided Banjul Highlights", topics: ["City Tours", "Heritage Excursions", "Private Guides"] },
      { collection: "guided-tours,-routes-and-excursions", name: "Heritage Day Excursion", topics: ["Heritage Excursions", "Private Guides"] },
      { collection: "guided-tours,-routes-and-excursions", name: "Community-Led Visit", topics: ["Community Visits", "Private Guides"] },
    ],
    sites: ["NATAA-ID-P032", "NATAA-ID-G064"],
    photoIndexes: { "NATAA-ID-G064": 2 },
  },
  {
    id: "town-village",
    styles: ["on-foot", "culture"],
    name: "Town Walks & Village Trails",
    description: "Explore town walks and village trails in The Gambia.",
    cover: { collectionSlug: "neighbourhood-and-town-walks" },
    guides: [
      { collection: "neighbourhood-and-town-walks", name: "Banjul City & Market Walk", topics: ["Banjul Walks", "Market Walks"] },
      { collection: "neighbourhood-and-town-walks", name: "Serrekunda Street-Life Walk", topics: ["Serrekunda & KMC"] },
      { collection: "neighbourhood-and-town-walks", name: "Bakau Community Walk", topics: ["Coastal Communities"] },
      { collection: "neighbourhood-and-town-walks", name: "Janjanbureh Historic Town Walk", topics: ["Historic Towns"] },
    ],
    sites: ["NATAA-ID-P010"],
    photoIndexes: { "NATAA-ID-P010": 1 },
  },
  {
    id: "camping",
    styles: ["overnight"],
    name: "Camping",
    description: "Explore registered river camps and enquire about camping in The Gambia.",
    cover: { siteKey: "NATAA-ID-G137" },
    sites: ["NATAA-ID-G112", "NATAA-ID-G137"],
    note: "Marakissa and Kauren are registered river camps. Camping availability is not confirmed; contact the camp before planning an overnight stay.",
  },
  {
    id: "glamping",
    styles: ["overnight"],
    name: "Glamping",
    description: "Explore glamping experiences in The Gambia.",
    note: "No verified glamping experiences are listed yet.",
  },
  {
    id: "donkey-cart",
    styles: ["on-wheels", "culture"],
    name: "Rural Donkey-Cart Riding",
    description: "Explore rural donkey-cart riding experiences in The Gambia.",
    note: "No verified donkey-cart experiences are listed yet. Any future listing must protect animal welfare through humane handling, healthy animals, suitable loads and adequate rest, water and shade.",
  },
  {
    id: "road-trips",
    styles: ["on-wheels"],
    name: "Road Trips",
    description: "Explore road trips in The Gambia.",
    cover: { collectionSlug: "road-trips-and-scenic-routes" },
    guides: [
      { collection: "road-trips-and-scenic-routes", name: "The Gambia End-to-End: Banjul to Koina", topics: ["Banjul to Koina", "Countryside Routes", "Planning & Road Safety"] },
      { collection: "road-trips-and-scenic-routes", name: "Atlantic Coast Scenic Drive", topics: ["Coastal Drives", "Planning & Road Safety"] },
      { collection: "road-trips-and-scenic-routes", name: "North Bank Heritage Road Journey", topics: ["North Bank Journeys", "Planning & Road Safety"] },
      { collection: "road-trips-and-scenic-routes", name: "River Communities & Countryside Stops", topics: ["Countryside Routes"] },
    ],
  },
] as const satisfies readonly SoftAdventureGroup[];

export type SoftAdventureRecord =
  | { id: string; kind: "site"; title: string; topics: string[]; site: TourismSite; photoIndex?: number }
  | { id: string; kind: "guide"; title: string; topics: string[]; collection: TtdCollection; guide: string };

export function isSoftAdventureGroup(value: unknown): value is SoftAdventureGroupId {
  return typeof value === "string" && softAdventureGroups.some(group => group.id === value);
}

export function isSoftAdventureStyle(value: unknown): value is SoftAdventureStyleId {
  return softAdventureStyles.some(style => style.id === value);
}

export function softAdventureGroupsFor(style?: SoftAdventureStyleId): SoftAdventureGroup[] {
  return softAdventureGroups.filter(group => !style || (group.styles as readonly SoftAdventureStyleId[]).includes(style));
}

export function softAdventureGroup(id: SoftAdventureGroupId): SoftAdventureGroup {
  return softAdventureGroups.find(group => group.id === id) ?? softAdventureGroups[0];
}

function collectionPhoto(collection: TtdCollection): SoftAdventurePhoto {
  return { url: collection.image, alt: collection.title, credit: ttdCredit(collection), source: collection.source };
}

export function softAdventureGroupPhoto(id: SoftAdventureGroupId): SoftAdventurePhoto | undefined {
  const cover = softAdventureGroup(id).cover;
  if (!cover) return undefined;
  if ("siteKey" in cover) { const photos = findSite(cover.siteKey)?.photos; return photos?.[cover.photoIndex ?? 0] ?? photos?.[0]; }
  if ("collectionSlug" in cover) {
    const collection = findTtd(cover.collectionSlug);
    return collection ? collectionPhoto(collection) : undefined;
  }
  return findTheme(cover.themeSlug)?.photo ?? undefined;
}

function siteTopics(site: TourismSite) {
  return [...new Set([...site.themes, ...siteTypes(site)])];
}

export function softAdventureRecords(id: SoftAdventureGroupId): SoftAdventureRecord[] {
  const group = softAdventureGroup(id);
  const guides = (group.guides ?? []).flatMap((item): SoftAdventureRecord[] => {
    const collection = findTtd(item.collection);
    if (!collection?.guides.includes(item.name)) return [];
    return [{ id: `${collection.slug}:${guideSlug(item.name)}`, kind: "guide", title: item.name, topics: item.topics, collection, guide: item.name }];
  });
  const sites = (group.sites ?? []).flatMap((key): SoftAdventureRecord[] => {
    const site = findSite(key);
    if (!site) return [];
    const photoIndex = group.photoIndexes?.[key];
    return [{ id: site.key, kind: "site", title: site.title, topics: siteTopics(site), site, ...(photoIndex === undefined ? {} : { photoIndex }) }];
  });
  return [...guides, ...sites];
}

export function softAdventureRecordPhoto(record: SoftAdventureRecord): SoftAdventurePhoto | undefined {
  return record.kind === "site" ? record.site.photos[record.photoIndex ?? 0] ?? record.site.photos[0] : collectionPhoto(record.collection);
}

export function softAdventureTopics(id: SoftAdventureGroupId) {
  return [...new Set(softAdventureRecords(id).flatMap(record => record.topics))];
}

export function filterSoftAdventure(id: SoftAdventureGroupId, filters: SoftAdventureFilters) {
  const availableTopics = new Set(softAdventureTopics(id));
  const topic = filters.topic && availableTopics.has(filters.topic) ? filters.topic : undefined;
  const query = filters.q?.trim() ?? "";
  return softAdventureRecords(id).filter(record => {
    if (topic && !record.topics.includes(topic)) return false;
    if (record.kind === "site") return matchesSiteQuery(record.site, query, `${record.site.description} ${record.topics.join(" ")}`);
    return `${record.title} ${record.collection.title} ${record.topics.join(" ")}`.toLocaleLowerCase().includes(query.toLocaleLowerCase());
  });
}
