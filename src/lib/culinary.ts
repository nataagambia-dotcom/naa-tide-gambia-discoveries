import type { ModeId } from "./cultural-immersive";
import type { TraditionalExp } from "./experience";
import { hasStoryGroup, shownStoryGroups, storyExperiences, storyGroups, type StoryCollection, type StorySearch } from "./story-collections";

export const ingredientsHeading = (subCode: string) => subCode === "B5" ? "Ingredients & drink-making tools" : subCode === "B3" ? "Materials, grains & traditional tools" : "Ingredients & kitchen utensils";

/** Collection B: five culinary collections keyed by subsection code, in their presented order. */
export const culinaryCollection: StoryCollection = {
  code: "B", variant: "culinary",
  groups: [
    { code: "B1", short: "Gambian Breakfast", tab: "B1 · Breakfast", tone: "#B88A00" },
    { code: "B2", short: "Gambian Dishes", tab: "B2 · Dishes & Cooking", tone: "#E66B19" },
    { code: "B3", short: "Grains & Prep", tab: "B3 · Grains & Prep", tone: "#279B40" },
    { code: "B4", short: "Street Food", tab: "B4 · Street Food", tone: "#167DD5" },
    { code: "B5", short: "Drinks & Flavours", tab: "B5 · Drinks & Flavours", tone: "#D71932" },
  ],
  copy: {
    tag: "COLLECTION B", eyebrow: "Traditional Food & Culinary Experiences", title: "Taste a Culture. Discover a Way of Life.",
    intro: "Taste The Gambia — authentic flavours, local ingredients and culinary traditions that bring our culture to life.",
    browse: { eyebrow: "FIVE CULINARY COLLECTIONS", title: "Find your next flavour", text: "Explore the tastes, people and traditions behind Gambian food." },
    bottom: { eyebrow: "FIVE CULINARY COLLECTIONS", title: "Continue your culinary journey", text: "Choose another collection and discover more flavours of The Gambia." },
    navLabel: "Culinary collections", searchLabel: "Search food experiences", searchPlaceholder: "Search food experiences by name or NaTAA ID…",
    backLabel: "Traditional Food & Culinary Experiences", allLabel: "All culinary experiences",
    kicker: "THE STORY · BEFORE YOU BEGIN", invite: "From local knowledge to shared flavours, discover the experience through four chapters.", beginLabel: "Begin Your Culinary Journey",
    journeyKicker: "FOUR CHAPTERS · ONE CULINARY JOURNEY", journeyTitle: "Discover the experience", readLabel: "Read all chapters", hideLabel: "Hide full reading",
    choiceHeading: "Make it your own", choicePrompt: "Choose your preferred way to experience Gambian food culture.", choiceNote: "Your host will confirm arrangements when you book.",
    welcomeTitle: "A Welcoming Culinary Experience", welcomeText: "Discover the warmth of Gambian hospitality through local food, shared knowledge and meaningful encounters. Ask your host before taking photographs.",
    bookingTitle: "Your Gambian culinary experience starts here", bookingText: "Request your preferred date and participation style. Availability and pricing are confirmed by the host.",
    notesLabel: "Dietary needs, allergies & special requests",
  },
  infoBox: exp => ({ heading: ingredientsHeading(exp.subCode), paragraphs: [
    "Discover the ingredients and equipment with your host. Exact ingredients, quantities and traditional tools vary by household; the detailed list is to be confirmed with a local cook.",
    "Tell your host about allergies and dietary requirements before booking."] }),
};

export const isCulinary = (exp: TraditionalExp) => exp.collection === culinaryCollection.code;
export const culinaryGroups = () => storyGroups(culinaryCollection);
export const culinaryExperiences = () => storyExperiences(culinaryCollection);
export type CulinarySearch = StorySearch;
export function validateCulinarySearch(search: Record<string, unknown>): CulinarySearch {
  const q = search["q"], section = search["section"], out: CulinarySearch = {};
  if (typeof q === "string" && q) out.q = q;
  if (typeof section === "string" && hasStoryGroup(culinaryCollection, section)) out.section = section.toLowerCase();
  return out;
}
export const shownCulinaryGroups = (search: CulinarySearch) => shownStoryGroups(culinaryCollection, search);
export const storyModeColours: Record<ModeId, string> = { experience: "#D71932", learn: "#167DD5", hands: "#279B40" };
