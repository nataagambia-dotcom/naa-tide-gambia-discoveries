import { matchesExperience } from "./cultural-immersive";
import { expsInCollection, type ExpPhoto, type TraditionalExp } from "./experience";

/** A group inside a story-first collection: members come from explicit IDs, or from the record's subsection code. */
export type StoryGroupDef = { code: string; short: string; tab: string; tone: string; ids?: readonly string[]; icon?: string };
export type StoryGroup = StoryGroupDef & { name: string; items: TraditionalExp[]; cover: ExpPhoto | null };
export type StoryHeading = { eyebrow: string; title: string; text: string };
export type StoryCopy = {
  tag: string; eyebrow?: string; title: string; intro: string; tagline?: string; cta?: string; story?: string;
  browse?: StoryHeading; bottom?: StoryHeading; closing?: { title: string; text: string; book: string }; navLabel: string; searchLabel: string; searchPlaceholder: string;
  backLabel: string; allLabel: string; kicker: string; invite?: string; beginLabel: string; journeyKicker?: string; journeyTitle: string;
  readLabel: string; hideLabel: string; choiceHeading: string; choicePrompt: string; choiceNote: string;
  welcomeTitle: string; welcomeText: string; bookingTitle: string; bookingText: string; notesLabel: string;
};
export type StoryCollection = {
  code: string; variant: "culinary" | "music" | "crafts" | "themed"; groups: readonly StoryGroupDef[]; copy: StoryCopy;
  /** Flat collections list one grid in record order; otherwise each group is its own section. */
  flat?: boolean; challengeLast?: boolean;
  /** Collections whose design has no photo tiles above the filters. */
  noMosaic?: boolean;
  /** Colours for the "themed" variant, applied as --t-* CSS variables. */
  theme?: Readonly<Record<string, string>>;
  infoBox?: (exp: TraditionalExp) => { heading: string; paragraphs: string[]; sportsHeritage?: string } | undefined;
};
export const storyThemeVars = (collection: StoryCollection) => Object.fromEntries(Object.entries(collection.theme ?? {}).map(([key, value]) => [`--t-${key}`, value]));
export type StorySearch = { q?: string; section?: string };

export function storyGroups(collection: StoryCollection): StoryGroup[] {
  const all = expsInCollection(collection.code);
  return collection.groups.map(def => { const items = all.filter(e => def.ids ? def.ids.includes(e.id) : e.subCode === def.code);
    return { ...def, name: (def.ids ? "" : items[0]?.sub) || def.short, items, cover: items.find(e => e.photo)?.photo ?? null }; });
}
/** Every grouped experience once: record order for flat collections, group order otherwise. */
export function storyExperiences(collection: StoryCollection): TraditionalExp[] {
  const grouped = storyGroups(collection).flatMap(g => g.items);
  return collection.flat ? expsInCollection(collection.code).filter(e => grouped.includes(e)) : grouped;
}
export const storyGroupOf = (collection: StoryCollection, exp: TraditionalExp) => storyGroups(collection).find(g => g.items.some(item => item.id === exp.id));
const groupDef = (collection: StoryCollection, section?: string) => section ? collection.groups.find(g => g.code.toLowerCase() === section.toLowerCase()) : undefined;
export const hasStoryGroup = (collection: StoryCollection, section: string) => !!groupDef(collection, section);

/** Groups to show for a chosen group and search; an unknown or missing group shows them all. */
export function shownStoryGroups(collection: StoryCollection, { q = "", section }: StorySearch): StoryGroup[] {
  const chosen = groupDef(collection, section)?.code;
  return storyGroups(collection).filter(g => !chosen || g.code === chosen).map(g => ({ ...g, items: g.items.filter(e => matchesExperience(e, q)) }));
}
