import data from "@/data/top-picks.json";
import { tourismSites } from "@/lib/tourism";

export type TpPhoto = { url: string; credit: string; source: string };
export type Listing = { id: string; name: string; section: string; category: string; town: string; phone: string; website: string; hours: string; description: string; source: string; hotspot: boolean; added: string; verified: boolean; directions: string; mapUrl: string; photos: TpPhoto[]; areaPhotos: TpPhoto[] };
export type Area = { slug: string; name: string; town: string; tag: string; lookFor: string; description: string; walk: string; nearby: string; highlights: { id: string; name: string }[]; photos: TpPhoto[] };
export type Partner = { id: string; name: string; person: string; town: string; subcategory: string; status: string; phone: string; whatsapp: string; instagram: string; email: string; hours: string; description: string; services: string[]; photos: TpPhoto[] };

export const listings = data.listings as Listing[];
export const areas = data.areas as Area[];
export const partners = data.partners as Partner[];

// Section order and names from the user's Top Picks research file.
export const sections = [
  { slug: "neighbourhoods", name: "Neighbourhoods & Towns" },
  { slug: "featured", name: "Featured Places & Local Hotspots" },
  { slug: "new", name: "Newly Added Services" },
  { slug: "essentials", name: "Visitor Essentials" },
  { slug: "partners", name: "NaTAA Tourism Partners" },
] as const;
export type SectionSlug = (typeof sections)[number]["slug"];
export const topPicksNote = "Initial research edition. NaTAA business IDs are provisional until the national register is deduplicated. Public-source business confirmation is not an on-site NaTAA inspection. Partnership is a separate status.";

export function sectionListings(s: SectionSlug) {
  if (s === "featured") return listings.filter(l => l.section === "Featured Places");
  if (s === "essentials") return listings.filter(l => l.section === "Visitor Essentials");
  if (s === "new") return [...listings].sort((a, b) => b.added.localeCompare(a.added));
  return [];
}
export function categories(list: Listing[]) {
  const m = new Map<string, number>();
  for (const l of list) m.set(l.category, (m.get(l.category) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
}
export const matches = (text: string, q?: string) => !q || text.toLowerCase().includes(q.trim().toLowerCase());
export function findListing(id: string) { return listings.find(l => l.id === id); }
export function findPartner(id: string) { return partners.find(p => p.id === id); }
export function findArea(slug: string) { return areas.find(a => a.slug === slug); }
export const sectionByMenuItem = (item: string) => sections.find(s => s.name === item);

// The research file's attraction IDs are not the permanent manuscript IDs, so link by name.
const norm = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]/g, "");
export function siteForHighlight(name: string) {
  const n = norm(name);
  return tourismSites.find(s => norm(s.title) === n) ?? tourismSites.find(s => norm(s.title).startsWith(n) || n.startsWith(norm(s.title)));
}
