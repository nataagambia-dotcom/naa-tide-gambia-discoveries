import themeData from "@/data/themes.json";
import food from "@/data/food-guide.json";
import {
  Landmark, Waves, Trees, Bird, Ship, Leaf, Footprints, UtensilsCrossed, Palette, Users, Wheat, Mountain,
  PartyPopper, Fish, Sailboat, Flower2, GraduationCap, Sprout, Church, Recycle, HeartHandshake, Bike, Trophy,
  HandHeart, Pill, Sparkles, Cross, type LucideIcon,
} from "lucide-react";
import { findSite, type TourismSite } from "@/lib/tourism";

export type ThemePhoto = { url: string; alt: string; credit: string; source: string };
export type ThemeCategory = { code: string; name: string; siteKeys: string[] };
export type Theme = { num: number; slug: string; name: string; intro: string; description: string; categories: ThemeCategory[]; photo: ThemePhoto | null };
export type FoodItem = { id: string; category: string; title: string; description: string; details: { label: string; text: string }[]; note: string; photo: ThemePhoto | null };
export type FoodSection = { id: string; title: string; intro: string; items: FoodItem[] };

export const allThemes = themeData as Theme[];
export const foodGuide = food as { sections: FoodSection[]; culture: { title: string; paragraphs: string[] }; sources: string[] };
export const foodCount = foodGuide.sections.reduce((n, s) => n + s.items.length, 0);

// One icon and one accent colour per theme, in the supplied order (1–27).
const looks: [LucideIcon, string][] = [
  [Landmark, "#b8860b"], [Waves, "#0e8fb5"], [Trees, "#2f7d32"], [Bird, "#d9822b"], [Ship, "#1f6fb2"], [Leaf, "#3e9b4f"],
  [Footprints, "#8a4b2a"], [UtensilsCrossed, "#d1452f"], [Palette, "#a23e8c"], [Users, "#c86b1e"], [Wheat, "#9c7a1c"],
  [Mountain, "#5b6b2f"], [PartyPopper, "#e0412b"], [Fish, "#137c8b"], [Sailboat, "#1d86c7"], [Flower2, "#c0587e"],
  [GraduationCap, "#3d4f9c"], [Sprout, "#5a9a2a"], [Church, "#6b4fa0"], [Recycle, "#2e8b57"], [HeartHandshake, "#b5473a"],
  [Bike, "#e07b1a"], [Trophy, "#c99a12"], [HandHeart, "#d35a6a"], [Pill, "#4f8a5b"], [Sparkles, "#3a3f8f"], [Cross, "#5f6470"],
];
export function themeLook(theme: Theme) { const [icon, color] = looks[(theme.num - 1) % looks.length] ?? [Landmark, "#b8860b"]; return { icon, color }; }
export function findTheme(slug: string) { return allThemes.find(theme => theme.slug === slug); }
export function themeByName(name: string) { return allThemes.find(theme => theme.name.toLowerCase() === name.toLowerCase()); }
export function categorySites(category: ThemeCategory): TourismSite[] {
  return category.siteKeys.map(findSite).filter((site): site is TourismSite => Boolean(site));
}
export function themeSiteCount(theme: Theme) { return new Set(theme.categories.flatMap(c => c.siteKeys)).size; }
