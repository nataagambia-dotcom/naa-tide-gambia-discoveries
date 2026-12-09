import { tourismSites, matchesSiteQuery } from "./tourism";
import { traditional } from "./experience";
import { ttdCollections } from "./things-to-do";
import { happenings } from "./happenings";

const pages = [
  { title: "NaTAA Gambia Challenge", to: "/challenge", keywords: "challenge passport influencer creator network ambassador programme collaboration", detail: "Your Explorer Passport and three NaTAA programmes" },
  { title: "Birding & Photography Hotspots", to: "/birding-hotspots", keywords: "birding birdwatching photography hotspots birds locations directions", detail: "Explore 51 birdwatching landscapes with directions" },
  { title: "Bird Directory — A Birder’s Paradise", to: "/birds", keywords: "birds bird birding species checklist Egyptian Plover bee eater", detail: "Explore 699 regional bird references and identification groups" },
  { title: "Where Nature Breathes", to: "/where-nature-breathes", keywords: "nature forest forests woodland canopy Abuko", detail: "Discover the forests and woodlands of The Gambia" },
  { title: "Guardians of Nature", to: "/guardians-of-nature", keywords: "nature community conservation conserved ICCA landscapes", detail: "Discover community-conserved Gambian landscapes" },
  { title: "Events in The Gambia", to: "/events", keywords: "events event calendar festival festivals happening concerts December months", detail: "Open the full Events page and monthly calendar" },
  { title: "Smiling Coast Experience", to: "/experience/smiling-coast", keywords: "smiling coast seasons year months", detail: "Twelve months of Gambian experiences" },
  { title: "Tourism Sites & Places", to: "/tourism-sites", keywords: "sites places landmarks attractions registry", detail: "Search the permanent tourism registry" },
  { title: "Things to Do", to: "/things-to-do", keywords: "activities adventure birding birdwatching beaches boat trips food", detail: "Find activities and guides" },
  { title: "Experience The Gambia", to: "/experience", keywords: "experiences traditions culture wedding", detail: "Discover authentic encounters" },
  { title: "Stories of The Gambia", to: "/stories", keywords: "history historian legends stories folktales", detail: "Read the stories behind the destination" },
  { title: "Gambia Travel News", to: "/travel-news", keywords: "news articles updates", detail: "Travel news and editorial features" },
  { title: "Tourism Map", to: "/map", keywords: "map directions location near me", detail: "Locate places across The Gambia" },
  { title: "Your Trip Planner", to: "/trip-planner", keywords: "trip itinerary saved planner", detail: "Organise your saved places and experiences" },
  { title: "Get recommendations", to: "/let-us-choose", keywords: "recommendations personalised smart planner itinerary", detail: "Let NaTAA help choose your journey" },
  { title: "Visit The Gambia", to: "/visit", keywords: "visit travel visa practical accommodation hotels", detail: "Practical travel information" },
  { title: "Wonders of The Gambia", to: "/wonders-of-the-gambia", keywords: "wonders islands hills stones baobabs", detail: "Discover remarkable natural and heritage collections" },
  { title: "Off Season", to: "/off-season", keywords: "off season green rainy dry weather", detail: "Explore the seasons of The Gambia" },
  { title: "Ecotourism", to: "/ecotourism", keywords: "eco nature wildlife reserves", detail: "Nature-led travel" },
  { title: "Sustainable Tourism", to: "/sustainable-tourism", keywords: "sustainable responsible community", detail: "Travel with care" },
  { title: "Regenerative Travel", to: "/regenerative-travel", keywords: "regenerative give back conservation", detail: "Travel that gives back" },
  { title: "Halal Travel", to: "/halal-travel", keywords: "halal muslim travel", detail: "Discover Muslim-friendly travel" },
  { title: "Contact NaTAA Gambia", to: "/contact", keywords: "contact business join enquiry", detail: "Tourism-business enquiries" },
] as const;
export type DiscoveryResult = { title: string; detail: string } & (
  { kind: "page"; to: (typeof pages)[number]["to"] } |
  { kind: "site" | "experience" | "activity"; id: string } |
  { kind: "event"; id: string; month: number; year: number }
);
const normal = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min((next[j - 1] ?? 0) + 1, (row[j] ?? 0) + 1, (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length] ?? 99;
}
function score(query: string, title: string, words: string) {
  const t = normal(title), text = normal(`${title} ${words}`);
  if (t === query) return 120;
  if (t.startsWith(query)) return 100;
  if (t.includes(query)) return 90;
  if (text.includes(query)) return 75;
  const tokens = query.split(" ");
  if (tokens.every(q => text.split(" ").some(w => w.startsWith(q)))) return 65;
  if (tokens.every(q => q.length >= 3 && text.split(" ").some(w => distance(q, w) <= (q.length > 6 ? 2 : 1)))) return 45;
  return 0;
}
export function discoverySuggestions(raw: string): DiscoveryResult[] {
  const q = normal(raw); if (!q) return [];
  const matches: { result: DiscoveryResult; score: number }[] = pages.map(p => ({ result: { kind: "page", title: p.title, detail: p.detail, to: p.to }, score: score(q, p.title, p.keywords) + (p.to === "/events" && /^(events?|evnts|evets)$/.test(q) ? 60 : 0) }));
  for (const s of tourismSites) {
    const rank = score(q, s.title, s.location);
    matches.push({ result: { kind: "site", id: s.key, title: s.title, detail: `Place · ${s.location} · ${s.registryId ?? s.manuscriptId}` }, score: Math.max(rank, matchesSiteQuery(s, raw) ? 85 : 0) });
  }
  for (const e of traditional) matches.push({ result: { kind: "experience", id: e.id.toLowerCase(), title: e.title, detail: "Authentic experience" }, score: score(q, e.title, e.subtitle) });
  for (const a of ttdCollections) matches.push({ result: { kind: "activity", id: a.slug, title: a.title, detail: "Things to do · Activity guide" }, score: score(q, a.title, a.topics.join(" ")) });
  for (const h of happenings) matches.push({ result: { kind: "event", id: h.id, month: h.monthIndex + 1, year: h.startDate ? Number(h.startDate.slice(0, 4)) : 2026, title: h.title, detail: `${h.source ? "Event" : "Seasonal experience"} · ${h.monthName} · ${h.place}` }, score: score(q, h.title, h.place) });
  return matches.filter(m => m.score > 0).sort((a, b) => b.score - a.score).slice(0, 8).map(m => m.result);
}