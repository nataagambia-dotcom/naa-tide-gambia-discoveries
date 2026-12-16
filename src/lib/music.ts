import type { StoryCollection } from "./story-collections";

const ids = (...numbers: string[]) => numbers.map(n => `NATAA-EXP${n}`);

/** Collection C: five performance groups; membership is explicit because the records carry no subsection. */
export const musicCollection: StoryCollection = {
  code: "C", variant: "music", flat: true, challengeLast: true,
  groups: [
    { code: "C1", short: "Traditional Musical Instruments", tab: "Traditional Musical Instruments", tone: "#8241B0", ids: ids("073", "074", "077", "079", "080", "083", "084", "086", "089", "092") },
    { code: "C2", short: "Praise Singing & Oral Traditions", tab: "Praise Singing & Oral Traditions", tone: "#A87600", ids: ids("072", "081", "088", "097") },
    { code: "C3", short: "Traditional Dance", tab: "Traditional Dance", tone: "#C93673", ids: ids("075", "078", "085", "087", "090") },
    { code: "C4", short: "Masquerades & Performing Arts", tab: "Masquerades & Performing Arts", tone: "#168353", ids: ids("076", "082", "091", "093", "094") },
    { code: "C5", short: "Hands-On Music & Dance", tab: "Hands-On Music & Dance", tone: "#1678C7", ids: ids("095", "096") },
  ],
  copy: {
    tag: "COLLECTION C · Traditional Music, Dance & Performing Arts", title: "Feel the Rhythm of The Gambia",
    intro: "From the sounds of the kora and balafon to vibrant dances, masquerades and community performances, discover the living traditions that bring Gambian culture to life.",
    tagline: "Meet Performers · Join the Rhythm · Learn & Participate", cta: "Enter the rhythm",
    story: "Music, dance and performance carry our history, celebrate our communities and bring people together across generations. Discover the artists, instruments and movements that keep these traditions alive.",
    navLabel: "Music, dance and performance groups", searchLabel: "Find an experience or NaTAA ID", searchPlaceholder: "Find an experience or NaTAA ID",
    backLabel: "All experiences", allLabel: "All music, dance & performance experiences",
    kicker: "THE STORY · DISCOVER THE MEANING", beginLabel: "Begin your cultural journey", journeyTitle: "Four chapters · One cultural journey", readLabel: "Reading mode", hideLabel: "Hide reading mode",
    choiceHeading: "How would you like to experience it?", choicePrompt: "Choose your preference.", choiceNote: "Participation depends on the tradition and host arrangements.",
    welcomeTitle: "A Welcoming Cultural Experience", welcomeText: "Meet local practitioners and discover Gambian hospitality. Please ask before recording or photographing performances.",
    bookingTitle: "Book This Experience", bookingText: "Request your preferred date and participation style. Availability and pricing are confirmed by the host.",
    notesLabel: "Additional requests",
  },
};
