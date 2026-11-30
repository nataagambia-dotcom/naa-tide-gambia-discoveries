import data from "@/data/classification.json";
import { tourismSites, type TourismSite } from "@/lib/tourism";

export type TierSlug = "gold" | "platinum" | "diamond";
export type Tier = { slug: TierSlug; name: "Gold" | "Platinum" | "Diamond"; title: string; description: string; before: string };

// Wording from the user's Explore by Classification developer guide.
export const tiers: Tier[] = [
  { slug: "diamond", name: "Diamond", title: "Distinctive National Identity", description: "Diamond highlights nationally distinctive places and landscapes that help express The Gambia’s identity and heritage.", before: "Begin with the places and landscapes that say “The Gambia” to the world." },
  { slug: "platinum", name: "Platinum", title: "Heritage & Historical Memory", description: "Platinum highlights places whose principal value is connected to history, heritage, archaeology, architecture, museums, historic settlements and cultural memory.", before: "Walk through the history, heritage and memory that shaped The Gambia." },
  { slug: "gold", name: "Gold", title: "Visitor Experiences & Attractions", description: "Gold brings together places visitors can explore and experience: natural landscapes, beaches, markets, community attractions, parks and other destination experiences.", before: "Discover the places, landscapes and everyday experiences that make a visit to The Gambia memorable." },
];
export const classificationNote = "The NaTAA classification helps visitors browse physical attractions by their principal visitor significance. It is an editorial framework, not an official rating or a UNESCO designation.";

const order = data.order as string[];
const types = data.types as Record<string, string>;
export function findTier(slug: string) { return tiers.find(t => t.slug === slug); }
export function siteType(site: TourismSite) { return types[site.key] ?? "Other attractions"; }

// Master-list order first, then records added after the master list.
export function tierSites(tier: Tier) {
  const rank = (s: TourismSite) => { const i = order.indexOf(s.key); return i < 0 ? 9999 + Number(s.number) : i; };
  return tourismSites.filter(s => s.classification === tier.name).sort((a, b) => rank(a) - rank(b));
}
export function tierTypes(tier: Tier) {
  const counts = new Map<string, number>();
  for (const s of tierSites(tier)) counts.set(siteType(s), (counts.get(siteType(s)) ?? 0) + 1);
  return [...counts].sort((a, b) => (a[0] === "Other attractions" ? 1 : b[0] === "Other attractions" ? -1 : b[1] - a[1]));
}
export type TierFilters = { q?: string; type?: string; page?: number };
export function filterTier(tier: Tier, f: TierFilters) {
  const q = (f.q ?? "").trim().toLowerCase();
  return tierSites(tier).filter(s => (!f.type || siteType(s) === f.type) &&
    (!q || `${s.title} ${s.registryId ?? s.manuscriptId} ${s.location} ${s.region}`.toLowerCase().includes(q)));
}
