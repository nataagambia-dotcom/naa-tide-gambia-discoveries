import type { StoryCollection } from "./story-collections";

const tone = "#3F6B1C";
const group = (n: number, short: string, id: string) => ({ code: `E${n}`, short, tab: short, tone, ids: [`NATAA-EXP${id}`] });

/** Collection E: one group per experience; membership is explicit because the records carry no subsection. */
export const communityCollection: StoryCollection = {
  code: "E", variant: "community", flat: true, noMosaic: true,
  groups: [
    group(1, "Village Life", "106"), group(2, "Shared Meals", "107"), group(3, "Traditional Farming", "108"), group(4, "Fishing Traditions", "109"),
    group(5, "Market Culture", "110"), group(6, "Rural Livelihoods", "111"), group(7, "Living Heritage", "112"),
  ],
  /** Quote supplied by the project owner for the traditional games experience. */
  infoBox: exp => exp.id === "NATAA-EXP112" ? { heading: "When we revive a game, we revive a culture", paragraphs: [
    "“When a sport disappears, it is like a language no longer spoken - its stories, values, and lessons risk being lost forever. When we revive a game, we revive a culture.”",
    "Khalil Ahmed Khan — President, ICTSG",
  ] } : undefined,
  copy: {
    tag: "COLLECTION E", eyebrow: "Community Life & Rural Experiences", title: "In the compound.\nAround the bowl.\nAmong the people.",
    intro: "A rural window into everyday Gambian life.",
    navLabel: "Experience filters", searchLabel: "Find an experience or NaTAA ID", searchPlaceholder: "Find an experience or NaTAA ID",
    backLabel: "Back to collection", allLabel: "All community life experiences",
    kicker: "THE STORY", beginLabel: "Step into the experience", journeyTitle: "Four chapters, guided by your hosts", readLabel: "Read all chapters", hideLabel: "Hide all chapters",
    choiceHeading: "How would you like to participate?", choicePrompt: "Choose your preference.", choiceNote: "Participation depends on your host’s consent.",
    welcomeTitle: "You are welcome here", welcomeText: "Come with curiosity, respect local customs, and ask before taking photographs or joining activities. Participation depends on your host’s consent.",
    bookingTitle: "Plan your experience", bookingText: "Availability and arrangements require host confirmation.",
    notesLabel: "Additional requests",
  },
};
