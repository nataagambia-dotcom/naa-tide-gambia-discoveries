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

// Colours are semantic CSS tokens; the supplied theme order and identities stay intact.
const themeIcons: LucideIcon[] = [Landmark, Waves, Trees, Bird, Ship, Leaf, Footprints, UtensilsCrossed, Palette, Users, Wheat, Mountain, PartyPopper, Fish, Sailboat, Flower2, GraduationCap, Sprout, Church, Recycle, HeartHandshake, Bike, Trophy, HandHeart, Pill, Sparkles, Cross];
export function themeLook(theme: Theme) {
  return { icon: themeIcons[theme.num - 1] ?? Landmark, color: `var(--travel-theme-${theme.num})` };
}
export function findTheme(slug: string) { return allThemes.find(theme => theme.slug === slug); }
export function themeByName(name: string) { return allThemes.find(theme => theme.name.toLowerCase() === name.toLowerCase()); }
export function categorySites(category: ThemeCategory): TourismSite[] {
  return category.siteKeys.map(findSite).filter((site): site is TourismSite => Boolean(site));
}
export function themeSiteCount(theme: Theme) { return new Set(theme.categories.flatMap(c => c.siteKeys)).size; }
