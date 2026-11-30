import data from "@/data/things-to-do.json";

export type TtdCollection = { title: string; section: "things-to-do" | "top-things-to-do"; intro: string; image: string; source: string; topics: string[]; guides: string[]; slug: string };
export const ttdCollections = data as TtdCollection[];
export const ttdSections = [
  { slug: "things-to-do", label: "01 · Things to Do", sub: "Choose the activities that inspire you." },
  { slug: "top-things-to-do", label: "02 · Top Things to Do", sub: "Curated moments, journeys and experiences worth discovering." },
] as const;

export const guideSlug = (name: string) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const findTtd = (slug: string) => ttdCollections.find(c => c.slug === slug);
export const ttdByTitle = (title: string) => ttdCollections.find(c => c.title.toLowerCase() === title.toLowerCase());
export const ttdCredit = (c: TtdCollection) => c.source
  ? `Photo: Wikimedia Commons (${decodeURIComponent(c.source.split("File:")[1] ?? "").replace(/_/g, " ")}) · illustrative`
  : "Photo: NaTAA visual guide · illustrative";

/** Topic filter: guides whose name shares the topic's first word; all guides when none match. */
export function guidesForTopic(c: TtdCollection, topic?: string) {
  if (!topic) return c.guides;
  const word = topic.toLowerCase().split(" ")[0] ?? "";
  const hits = c.guides.filter(g => g.toLowerCase().includes(word));
  return hits.length ? hits : c.guides;
}

const leads: Record<string, [string, string]> = {
  "Road Trips & Scenic Routes": ["A journey worth taking", "Trace the changing character of The Gambia from the Atlantic coast towards the eastern frontier. Plan each stage around local transport conditions, crossings, places of interest and time for unhurried stops."],
  "Neighbourhood & Town Walks": ["Walk into everyday life", "Explore streets and neighbourhoods through their markets, local architecture, community history and places where daily life unfolds. Walk respectfully and ask before photographing people."],
  "Cruises & Boat Trips": ["Discover The Gambia by water", "River journeys offer a different perspective on mangroves, villages, birdlife and the wide river landscape. Choose a suitable boat operator and check safety equipment, tide and weather conditions."],
  "Dine": ["Taste The Gambia", "Discover local dishes and drinks alongside restaurant, bar and dining options."],
  "MICE and Business": ["Meet. Connect. Experience.", "Explore meetings, incentives, conferences and exhibitions, with venue planning, delegate services, accessibility and opportunities to experience the destination outside event hours."],
  "Sustainable Travel": ["Travel with purpose", "Choose lower-impact activities, support local enterprises and respect nature and community traditions."],
  "Backpacking": ["Travel independently", "Discover routes, budget planning, public transport, practical safety and flexible itineraries that connect coastal towns with communities farther inland."],
};
export const ttdLead = (c: TtdCollection): [string, string] => leads[c.title] ?? ["Discover the experience", "Learn what makes this activity appealing in The Gambia, what to expect and how to plan responsibly."];
