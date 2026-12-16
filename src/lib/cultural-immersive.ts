import { expCollections, traditional, type TraditionalExp } from "@/lib/experience";

/** Cultural Immersive Experiences: presentation and discovery rules over the existing experience records. */
export type ModeId = "experience" | "learn" | "hands";
export const modes: readonly { id: ModeId; label: string; meaning: string; chosen: string }[] = [
  { id: "experience", label: "Just Experience", meaning: "Discover, observe and enjoy", chosen: "Your preference: discover, observe and enjoy." },
  { id: "learn", label: "Learn How", meaning: "Understand techniques and traditions", chosen: "Your preference: learn the techniques and traditions." },
  { id: "hands", label: "Get Hands-On", meaning: "Actively participate", chosen: "Your preference: actively participate." },
];
export const isMode = (value: unknown): value is ModeId => modes.some(mode => mode.id === value);
export const modeLabel = (id: ModeId) => modes.find(mode => mode.id === id)?.label ?? id;

/** Hands-on suggestions come from the supplied design; cooking records qualify when their own title or subtitle invites visitors to cook. */
const handsOnIds = new Set(["016", "017", "018", "075", "078", "095", "096", "098", "099", "100", "101", "102", "103", "104", "105", "108", "111", "112"].map(n => `NATAA-EXP${n}`));
const cooksAlong = /\b(Cook|Prepare|Make|Roast)\b/;
export function expModes(exp: TraditionalExp): ModeId[] {
  const hands = handsOnIds.has(exp.id) || (exp.collection === "B" && cooksAlong.test(`${exp.title} ${exp.subtitle}`));
  return hands ? ["experience", "learn", "hands"] : ["experience", "learn"];
}

export type CollectionMeta = { colour: string; headline: string; intro: string; palette: [string, string, string, string] };
export const collectionMeta: Record<string, CollectionMeta> = {
  A: { colour: "#ffc32a", headline: "A Celebration of Love, Identity & Tradition", intro: "Discover bridal attire, ancestral customs and the artistry of traditional adornment.", palette: ["#160e16", "#241520", "#35222d", "#eac67e"] },
  B: { colour: "#ff6548", headline: "Taste a Culture. Discover a Way of Life.", intro: "Discover flavours, ingredients, recipes and culinary knowledge passed through generations.", palette: ["#28170f", "#392218", "#503020", "#ffad75"] },
  C: { colour: "#c15cff", headline: "Feel the Rhythm of The Gambia", intro: "Discover ancestral instruments, storytelling, rhythms and performances.", palette: ["#1c102c", "#291a40", "#392353", "#c9a5ff"] },
  D: { colour: "#23d6dc", headline: "Made by Hand. Inspired by Heritage.", intro: "Meet artisans and discover the craftsmanship behind traditional creations.", palette: ["#092823", "#123b34", "#1c5047", "#65e8d2"] },
  E: { colour: "#82df45", headline: "Beyond the Journey, Discover a Way of Life", intro: "Discover rural traditions and the warmth of Gambian hospitality.", palette: ["#142719", "#203c26", "#304e32", "#a6df83"] },
  F: { colour: "#40aaff", headline: "Faith, Tradition & the Spirit of Belonging", intro: "Discover beliefs, ceremonies and values that shape family and community life.", palette: ["#101e35", "#192e49", "#233d60", "#a5d5ff"] },
  G: { colour: "#ff57b8", headline: "When a Nation Comes Alive", intro: "Discover the colours, sounds and joy of cultural gatherings.", palette: ["#301323", "#432035", "#59304b", "#ff9bc6"] },
  H: { colour: "#ffad32", headline: "Wisdom Passed Through Generations", intro: "Explore practical skills and knowledge passed through generations.", palette: ["#2a1c12", "#3b2a1c", "#503927", "#efb87c"] },
  I: { colour: "#5a9cff", headline: "Strength, Spirit & the Gambian Arena", intro: "Discover the energy and community spirit of traditional Gambian wrestling.", palette: ["#101c38", "#1b2b50", "#293e68", "#9bbaff"] },
};

export type Interest = { slug: string; label: string; hint: string; codes: string[]; handsOnly?: boolean; examples: [string, string, string] };
export const interests: readonly Interest[] = [
  { slug: "taste-food", label: "Taste Gambian Food", hint: "Enjoy local dishes and drinks", codes: ["B"], examples: ["Taste a local dish", "Learn about ingredients and recipes", "Prepare a dish with a local cook"] },
  { slug: "learn-to-cook", label: "Learn to Cook", hint: "Prepare traditional dishes", codes: ["B"], handsOnly: true, examples: ["Enjoy a traditional meal", "Learn cooking techniques", "Cook a traditional dish"] },
  { slug: "dance-music", label: "Learn to Dance & Play Music", hint: "Try rhythms, instruments and dance", codes: ["C"], examples: ["Watch a performance", "Learn rhythms or dance steps", "Join a dance or music session"] },
  { slug: "crafts-clothing", label: "Make Crafts & Traditional Clothing", hint: "Weave, sew, dye and create", codes: ["D", "H", "A"], examples: ["Admire local craftsmanship", "Learn how an item is made", "Try making a craft or garment"] },
  { slug: "celebrations", label: "Experience Celebrations", hint: "Discover weddings, festivals and customs", codes: ["A", "G", "F"], examples: ["Enjoy a celebration", "Learn its customs and meaning", "Join permitted activities"] },
  { slug: "community-life", label: "Experience Community Life", hint: "Meet people and share everyday life", codes: ["E", "H"], examples: ["Observe everyday community life", "Learn local customs", "Join a community activity"] },
  { slug: "skills-traditions", label: "Learn Local Skills & Traditions", hint: "Discover knowledge and cultural practices", codes: ["H", "F", "E"], examples: ["Discover local traditions", "Learn a traditional skill", "Practise a skill with a host"] },
  { slug: "games-sports", label: "Join Traditional Games & Sports", hint: "Play and participate", codes: ["I"], examples: ["Watch a traditional game", "Learn the rules", "Join a game"] },
];
export const findInterest = (slug?: string) => interests.find(item => item.slug === slug);

/** Free-text search: title, subtitle and story, plus the NaTAA ID with or without spaces or hyphens, or its bare number. */
export function matchesExperience(exp: TraditionalExp, query: string) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return true;
  if (`${exp.id} ${exp.title} ${exp.subtitle} ${exp.intro}`.toLocaleLowerCase().includes(term)) return true;
  const compact = term.replace(/[^a-z0-9]/g, "");
  if (/^\d+$/.test(compact)) return Number(compact) === Number(exp.number);
  return /\d/.test(compact) && exp.id.toLocaleLowerCase().replace(/[^a-z0-9]/g, "").includes(compact);
}

export function findExperiences({ q = "", interest, mode, collection }: { q?: string; interest?: string | undefined; mode?: ModeId | undefined; collection?: string | undefined }) {
  const chosen = findInterest(interest);
  return traditional.filter(exp => {
    if (collection && exp.collection !== collection) return false;
    const available = expModes(exp);
    if (chosen && (!chosen.codes.includes(exp.collection) || (chosen.handsOnly && !available.includes("hands")))) return false;
    if (mode && !available.includes(mode)) return false;
    return matchesExperience(exp, q);
  });
}

export type ImmersiveSearch = { q?: string; interest?: string; mode?: ModeId; page?: number };
export function validateImmersiveSearch(search: Record<string, unknown>): ImmersiveSearch {
  const q = search["q"], interest = search["interest"], mode = search["mode"], page = Number(search["page"]);
  return {
    ...(typeof q === "string" && q ? { q } : {}),
    ...(typeof interest === "string" && findInterest(interest) ? { interest } : {}),
    ...(isMode(mode) ? { mode } : {}),
    ...(Number.isFinite(page) && page > 1 ? { page: Math.floor(page) } : {}),
  };
}

export const immersiveTotals = { experiences: traditional.length, collections: expCollections.length };

/** Booking requests: a primary experience plus any number of additional ones. */
export type BookingExtra = { experienceId: string; mode: ModeId };
export type BookingDraft = { experienceId: string; mode: ModeId | ""; date: string; name: string; email: string; phone: string; language: string; adults: number; children: number; notes: string; extras: BookingExtra[] };
export const emptyBooking = (experienceId = "", mode: ModeId | "" = ""): BookingDraft => ({ experienceId, mode, date: "", name: "", email: "", phone: "", language: "", adults: 1, children: 0, notes: "", extras: [] });
const known = (id: string) => traditional.find(exp => exp.id === id);

export function bookingErrors(draft: BookingDraft): string[] {
  const errors: string[] = [];
  if (!known(draft.experienceId)) errors.push("Select an experience.");
  if (!draft.mode) errors.push("Please choose how you would like to experience this.");
  if (!draft.date) errors.push("Choose your preferred date.");
  if (!draft.name.trim()) errors.push("Enter your full name.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(draft.email.trim())) errors.push("Enter a valid email address.");
  if (!Number.isInteger(draft.adults) || draft.adults < 1) errors.push("At least one adult is required.");
  if (!Number.isInteger(draft.children) || draft.children < 0) errors.push("Children cannot be fewer than zero.");
  const ids = [draft.experienceId, ...draft.extras.map(extra => extra.experienceId)];
  if (draft.extras.some(extra => !known(extra.experienceId))) errors.push("Select an experience for each additional row, or remove it.");
  else if (new Set(ids).size !== ids.length) errors.push("Each experience can be added only once.");
  return errors;
}

export function bookingSummary(draft: BookingDraft, interest?: string): string {
  const line = (id: string, mode: ModeId | "") => `${known(id)?.title ?? "—"} (${id}) — ${mode ? modeLabel(mode) : "No preference"}`;
  const others = draft.extras.map((extra, index) => `${index + 2}. ${line(extra.experienceId, extra.mode)}`).join("\n");
  return [
    "NaTAA Gambia — Cultural Immersive Experience booking request",
    "",
    `1. ${line(draft.experienceId, draft.mode)}`,
    ...(others ? [others] : []),
    "",
    ...(interest ? [`Interest: ${interest}`] : []),
    `Preferred date: ${draft.date}`,
    `Adults: ${draft.adults} · Children: ${draft.children}`,
    `Name: ${draft.name.trim()}`,
    `Email: ${draft.email.trim()}`,
    `Phone / WhatsApp: ${draft.phone.trim() || "—"}`,
    `Preferred language: ${draft.language.trim() || "—"}`,
    `Additional requests: ${draft.notes.trim() || "—"}`,
    "",
    "This is a request, not a confirmed booking. Availability, pricing, access and permissions are confirmed by the host.",
  ].join("\n");
}