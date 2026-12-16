import { communityCollection } from "./community-life";
import { faithCollection, festivalsCollection, skillsCollection, sportsCollection } from "./hosted-collections";
import { craftsCollection } from "./crafts";
import { culinaryCollection } from "./culinary";
import { musicCollection } from "./music";
import { hasStoryGroup, type StorySearch } from "./story-collections";

/** Collections presented in the story-first design; every other collection keeps the standard immersive pages. */
export const storyCollections = [culinaryCollection, musicCollection, craftsCollection, communityCollection, faithCollection, festivalsCollection, skillsCollection, sportsCollection];
export const storyCollectionFor = (code: string) => storyCollections.find(c => c.code === code.toUpperCase());

/** Shared-link search for any collection page: unknown groups are dropped. */
export function validateStorySearch(search: Record<string, unknown>): StorySearch {
  const q = search["q"], section = search["section"], out: StorySearch = {};
  if (typeof q === "string" && q) out.q = q;
  if (typeof section === "string" && storyCollections.some(c => hasStoryGroup(c, section))) out.section = section.toLowerCase();
  return out;
}
