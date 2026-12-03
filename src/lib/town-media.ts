import heroes from "@/data/town-heroes.json";
import intros from "@/data/town-intros.json";

/** Hero photograph for a town page and map badge; "illustration" marks AI-made images, credited as such. */
export type TownHero = { src: string; alt: string; credit: string; source?: string; kind: string };
export type TownIntro = { lead: string; body: string };

const heroMap = heroes as Record<string, TownHero>;
const introMap = intros as Record<string, TownIntro>;

export const townHero = (slug: string): TownHero | undefined => heroMap[slug];
export const townIntro = (slug: string): TownIntro | undefined => introMap[slug];
