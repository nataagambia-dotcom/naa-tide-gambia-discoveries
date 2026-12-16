import type { StoryCollection } from "./story-collections";

const ids = (...numbers: string[]) => numbers.map(n => `NATAA-EXP${n}`);

/** Collection D: seven craft groups; membership is explicit because the records carry no subsection. */
export const craftsCollection: StoryCollection = {
  code: "D", variant: "crafts", flat: true, challengeLast: true, noMosaic: true,
  groups: [
    { code: "D1", short: "Carving", tab: "Carving", tone: "#A64C28", icon: "🪵", ids: ids("098") },
    { code: "D2", short: "Pottery", tab: "Pottery", tone: "#B5560F", icon: "🏺", ids: ids("102") },
    { code: "D3", short: "Weaving", tab: "Weaving", tone: "#5F7332", icon: "🧺", ids: ids("101", "103") },
    { code: "D4", short: "Dyeing & Textiles", tab: "Dyeing & Textiles", tone: "#9A4F8A", icon: "🎨", ids: ids("099", "100") },
    { code: "D5", short: "Beadwork", tab: "Beadwork", tone: "#A96A14", icon: "📿", ids: ids("104") },
    { code: "D6", short: "Instruments", tab: "Instruments", tone: "#3F6A9E", icon: "♫", ids: ids("105") },
    { code: "D7", short: "Tailoring", tab: "Tailoring", tone: "#8F5E42", icon: "✂", ids: ids("133") },
  ],
  copy: {
    tag: "COLLECTION D", eyebrow: "Traditional Crafts & Artisan Experiences", title: "Made by Hand. Inspired by Heritage.", intro: "",
    story: "“Gambian craftsmanship is a living tradition, passed down through generations. From woodcarving and pottery to weaving, batik, tie-dye, beadwork and instrument making, each craft tells a story of identity, creativity and community.”",
    closing: { title: "Don’t just admire the craft.", text: "Create, learn and take part.", book: "Book a Craft Experience" },
    navLabel: "Craft groups", searchLabel: "Find a craft experience or NaTAA ID", searchPlaceholder: "Find a craft experience or NaTAA ID",
    backLabel: "All artisan experiences", allLabel: "All artisan experiences",
    kicker: "THE STORY", beginLabel: "Begin the four chapters", journeyTitle: "Four chapters of the experience", readLabel: "Reading mode", hideLabel: "Hide reading mode",
    choiceHeading: "Choose your participation", choicePrompt: "Choose your preference.", choiceNote: "Participation depends on the craft and the workshop arrangements.",
    welcomeTitle: "Meet the Maker", welcomeText: "Meet a local maker and discover the care, patience and creativity behind the craft. Taking a piece home depends on the workshop arrangements.",
    bookingTitle: "Booking request", bookingText: "Request your preferred date and participation style. Host availability must be confirmed.",
    notesLabel: "Additional requests",
  },
};
