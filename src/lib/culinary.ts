import { matchesExperience, type ModeId } from "./cultural-immersive";
import { subsections, type ExpPhoto, type TraditionalExp } from "./experience";

/** The five culinary collections inside Collection B, in their presented order. */
export const culinarySections = [
  { code: "B1", short: "Gambian Breakfast", tab: "Breakfast", tone: "#B88A00" },
  { code: "B2", short: "Gambian Dishes", tab: "Dishes & Cooking", tone: "#E66B19" },
  { code: "B3", short: "Grains & Prep", tab: "Grains & Prep", tone: "#279B40" },
  { code: "B4", short: "Street Food", tab: "Street Food", tone: "#167DD5" },
  { code: "B5", short: "Drinks & Flavours", tab: "Drinks & Flavours", tone: "#D71932" },
] as const;
export type CulinaryCode = (typeof culinarySections)[number]["code"];
export type CulinaryGroup = { code: CulinaryCode; short: string; tab: string; tone: string; name: string; items: TraditionalExp[]; cover: ExpPhoto | null };

export const isCulinary = (exp: TraditionalExp) => exp.collection === "B";
export const culinarySection = (code: string) => culinarySections.find(s => s.code === code.toUpperCase());

/** Every food experience belongs to exactly one of the five collections. */
export function culinaryGroups(): CulinaryGroup[] {
  const subs = subsections("B");
  return culinarySections.map(s => { const sub = subs.find(x => x.code === s.code); const items = sub?.items ?? [];
    return { ...s, name: sub?.name ?? s.short, items, cover: items.find(e => e.photo)?.photo ?? null }; });
}
export const culinaryExperiences = () => culinaryGroups().flatMap(g => g.items);

export type CulinarySearch = { q?: string; section?: string };
export function validateCulinarySearch(search: Record<string, unknown>): CulinarySearch {
  const q = search["q"], section = search["section"], out: CulinarySearch = {};
  if (typeof q === "string" && q) out.q = q;
  if (typeof section === "string" && culinarySection(section)) out.section = section.toLowerCase();
  return out;
}
/** Groups to show for a chosen collection and search; an unknown or missing collection shows all five. */
export function shownCulinaryGroups({ q = "", section }: CulinarySearch): CulinaryGroup[] {
  const chosen = section ? culinarySection(section)?.code : undefined;
  return culinaryGroups().filter(g => !chosen || g.code === chosen).map(g => ({ ...g, items: g.items.filter(e => matchesExperience(e, q)) }));
}

export const ingredientsHeading = (subCode: string) => subCode === "B5" ? "Ingredients & drink-making tools" : subCode === "B3" ? "Materials, grains & traditional tools" : "Ingredients & kitchen utensils";
export const culinaryModeColours: Record<ModeId, string> = { experience: "#D71932", learn: "#167DD5", hands: "#279B40" };
