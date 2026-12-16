import type { StoryCollection, StoryCopy, StoryGroupDef } from "./story-collections";

/** Groups for a collection whose records carry no subsection: [label, ...experience numbers]. */
export const hostedGroups = (letter: string, tone: string, entries: readonly (readonly [string, ...string[]])[]): StoryGroupDef[] =>
  entries.map(([short, ...numbers], index) => ({ code: `${letter}${index + 1}`, short, tab: short, tone, ids: numbers.map(n => `NATAA-EXP${n}`) }));

/** Shared wording of the hosted-visit designs (Collections E–I); each collection overrides what its file words differently. */
export const hostedCopy = (own: Pick<StoryCopy, "tag" | "title" | "intro" | "allLabel"> & Partial<StoryCopy>): StoryCopy => ({
  navLabel: "Experience filters", searchLabel: "Find an experience or NaTAA ID", searchPlaceholder: "Find an experience or NaTAA ID",
  backLabel: "Back to collection", kicker: "THE STORY", beginLabel: "Step into the experience", journeyTitle: "Four chapters, guided by your hosts",
  readLabel: "Read all chapters", hideLabel: "Hide all chapters",
  choiceHeading: "How would you like to participate?", choicePrompt: "Choose your preference.", choiceNote: "Participation depends on your host’s consent.",
  welcomeTitle: "You are welcome here", welcomeText: "Come with curiosity, respect local customs, and ask before taking photographs or joining activities. Participation depends on your host’s consent.",
  bookingTitle: "Plan your experience", bookingText: "Availability and arrangements require host confirmation.", notesLabel: "Additional requests",
  ...own,
});

const hosted = { variant: "themed", flat: true, noMosaic: true } as const;
const sportsHeritageLabel = "Traditional Sports & Indigenous Games";

/** Collection F: the ten faith and family experiences. */
export const faithCollection: StoryCollection = {
  ...hosted, code: "F",
  groups: hostedGroups("F", "#246B9E", [["Ramadan", "113"], ["Koriteh", "114"], ["Tobaski", "115"], ["Islamic Art", "116"], ["Naming Ceremonies", "117"], ["Rites of Passage", "118"], ["Islamic Wedding", "119"], ["Christmas Fanal", "120"], ["Christian Wedding", "134"], ["Good Friday", "135"]]),
  theme: { bg: "#081d30", glow: "#174e77", hero: "#081d30", eyebrow: "#a7d8ff", orb: "#64b5ed", count: "#f5dfa0", pill: "#143a58", "pill-line": "#356789", on: "#2d80b9", "on-ink": "#fff",
    card: "#102e48", "card-line": "#356789", "card-soft": "#a7d8ff", muted: "#b9d1e5", soft: "#a7d8ff", cols: "5", kicker: "#246b9e", deep: "#081d30", button: "#143a58", link: "#1d5a88", tint: "#e3eff8", "tint-line": "#246b9e" },
  copy: hostedCopy({ tag: "COLLECTION F", title: "Religious & Cultural Experiences", intro: "Discover the faith, traditions and shared values that bring Gambian communities together.", allLabel: "All religious & cultural experiences" }),
};

/** Collection G: three festivals and two celebrations. */
export const festivalsCollection: StoryCollection = {
  ...hosted, code: "G",
  groups: hostedGroups("G", "#98366F", [["Festivals", "121", "122", "123"], ["Celebrations", "124", "125"]]),
  theme: { bg: "#11192c", glow: "#48243f", hero: "#48243f", eyebrow: "#f3b8df", orb: "#d36aad", count: "#f5dfa0", pill: "#48243f", "pill-line": "#78436b", on: "#b34289", "on-ink": "#fff",
    card: "#fff", "card-line": "transparent", "card-ink": "#11192c", "card-soft": "#98366f", "card-muted": "#5d5560", muted: "#d9c3d2", soft: "#f3b8df", cols: "3", kicker: "#98366f", deep: "#48243f", button: "#48243f", link: "#8a2f63", tint: "#f7e8f1", "tint-line": "#98366f" },
  copy: hostedCopy({ tag: "COLLECTION G", title: "Festivals & Cultural Celebrations", intro: "Feel the rhythm. Celebrate the heritage. Belong to the moment.", allLabel: "All festivals & celebrations" }),
};

const farmingTopics = [
  "Reading Nature’s Calendar: traditional weather and rainfall prediction, indigenous agricultural calendars, and reading natural and environmental indicators.",
  "Seeds of Generations: indigenous seed selection and preservation, and traditional grain storage systems.",
  "Working in Harmony with Nature: traditional soil fertility management and indigenous pest control methods.",
  "The Wisdom Behind the Harvest: agricultural beliefs, customs and taboos, and the transmission of farming knowledge across generations.",
];

/** Collection H: one filter per knowledge experience. */
export const skillsCollection: StoryCollection = {
  ...hosted, code: "H",
  groups: hostedGroups("H", "#805027", [["Plant Knowledge", "126"], ["Food Preservation", "127"], ["Farming Knowledge", "128"], ["Family & Community Knowledge", "129"], ["Household Skills", "130"], ["Hunting Heritage", "131"]]),
  theme: { bg: "#11192c", glow: "#35271e", hero: "#35271e", eyebrow: "#f5dfa0", orb: "#B88A38", count: "#B88A38", pill: "#35271e", "pill-line": "#9a7439", on: "#B88A38", "on-ink": "#101c29",
    card: "#fff", "card-line": "transparent", "card-ink": "#11192c", "card-soft": "#805027", "card-muted": "#5f574c", muted: "#d8cbb5", soft: "#f5dfa0", cols: "3", kicker: "#805027", deep: "#35271e", button: "#35271e", link: "#805027", tint: "#f3e8d2", "tint-line": "#B88A38" },
  infoBox: exp => exp.id === "NATAA-EXP128" ? { heading: "What you will discover", paragraphs: [
    "Unlike the hands-on farming experience in Collection E, this experience focuses on ancestral agricultural knowledge. Specific practices require verification with local custodians.", ...farmingTopics] }
    : exp.id === "NATAA-EXP131" ? { heading: "Heritage, not hunting", paragraphs: ["No live hunting or wildlife disturbance is offered. This experience is guided cultural interpretation only."] } : undefined,
  copy: hostedCopy({ tag: "COLLECTION H", title: "Traditional Skills & Knowledge Experiences", intro: "Knowledge passed down. Traditions kept alive.", allLabel: "All skills & knowledge experiences" }),
};

/** Collection I: Boreh wrestling, on the light blue design. */
export const sportsCollection: StoryCollection = {
  ...hosted, code: "I",
  groups: hostedGroups("I", "#33679F", [["Boreh Wrestling", "132"]]),
  theme: { bg: "#f8f9fb", glow: "transparent", ink: "#10243a", hero: "#0c2032", eyebrow: "#f5dfa0", orb: "#4078be", count: "#8abaff", pill: "#fff", "pill-line": "#bac8d8", "pill-ink": "#10243a", on: "#33679f", "on-ink": "#fff",
    card: "#fff", "card-line": "#e1e8f0", "card-ink": "#10243a", "card-soft": "#33679f", "card-muted": "#566577", muted: "#566577", soft: "#12376b", cols: "3", kicker: "#33679f", deep: "#10243a", button: "#12376b", link: "#12376b", tint: "#e4f0e5", "tint-line": "#4078be" },
  infoBox: () => ({ heading: "Part of a wider sporting heritage", paragraphs: ["Wrestling is one of several traditional sports and games NaTAA is documenting with knowledge holders."], sportsHeritage: sportsHeritageLabel }),
  copy: hostedCopy({ tag: "TRADITIONAL & CULTURAL · COLLECTION I", title: "Traditional Sports & Community Recreation", intro: "Strength. Skill. Pride. A tradition that brings communities together.", allLabel: "Back to collection",
    journeyTitle: "Four chapters of the experience", readLabel: "Reading mode", hideLabel: "Slideshow mode",
    welcomeTitle: "You are welcome in the circle", welcomeText: "Respect the wrestlers, local customs and organisers. Ask permission before photographing people or ceremonial preparations. Access and activities are by arrangement.",
    bookingTitle: "Interested in this experience?", bookingText: "Enquiry only — availability not confirmed.", notesLabel: "Additional information" }),
};
export { sportsHeritageLabel };
