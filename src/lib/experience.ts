import data from "@/data/experience.json";

export type ExpPhoto = { url: string; page: string; file: string; artist?: string; license?: string; label?: string };
export type TraditionalExp = { id: string; number: string; collection: string; sub: string; subCode: string; title: string; subtitle: string; intro: string; chapters: { title: string; text: string }[]; access: string; photo: ExpPhoto | null; gallery: ExpPhoto[] };
export type RegenActivity = { title: string; text: string; hosts: string; participation: string; availability: string; photo: ExpPhoto | null };
export type RegenCategory = { id: string; number: string; title: string; tagline: string; intro: string; participation: string; booking: string; slug: string; photo: ExpPhoto | null; activities: RegenActivity[] };
export type Month = { num: string; short: string; name: string; headline: string; theme: string; season: string; summary: string; items: { title: string; place: string; photo: ExpPhoto | null }[] };

export const expCollections = data.collections as { code: string; name: string; count: number }[];
export const traditional = data.traditional as TraditionalExp[];
export const regenerative = data.regenerative as RegenCategory[];
export const months = data.months as Month[];
export const regIntro = data.regIntro;
export const regFeature = data.feature;

export const expSlug = (id: string) => id.toLowerCase();
export const findExp = (slug: string) => traditional.find(e => expSlug(e.id) === slug.toLowerCase());
export const findCollection = (code: string) => expCollections.find(c => c.code.toLowerCase() === code.toLowerCase());
export const expsInCollection = (code: string) => traditional.filter(e => e.collection === code);
export const findRegen = (slug: string) => regenerative.find(r => r.slug === slug);

/** Collection B is split into its culinary subsections, ordered by subsection code. */
export function subsections(code: string) {
  const map = new Map<string, TraditionalExp[]>();
  for (const e of expsInCollection(code)) { const k = e.sub || ""; map.set(k, [...(map.get(k) ?? []), e]); }
  return [...map.entries()].map(([name, items]) => ({ name, code: items[0]?.subCode ?? "", items })).sort((x, y) => x.code.localeCompare(y.code));
}

/** First photo in a collection, used as its cover. */
const coverIds: Record<string, string> = { C: "NATAA-EXP072", F: "NATAA-EXP114", H: "NATAA-EXP116" };
export const collectionCover = (code: string) => (traditional.find(e => e.id === coverIds[code]) ?? expsInCollection(code).find(e => e.photo))?.photo ?? null;

export const photoCredit = (p: ExpPhoto | null) => !p ? "" :
  `Photo: ${p.artist && p.artist !== "Unknown" ? p.artist : "Wikimedia Commons contributor"}${p.license ? ` · ${p.license}` : ""} · Wikimedia Commons`;
