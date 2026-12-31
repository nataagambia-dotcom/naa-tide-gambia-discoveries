import { towns } from "@/lib/discover";
import { regions } from "@/lib/regions";
import { mapPlaces, distanceKm } from "@/lib/tourism-map";
import { allThemes } from "@/lib/themes";
import type { TourismSite } from "@/lib/tourism";
import { expCollections, expsInCollection, traditional } from "@/lib/experience";

/** Trip-list key for a cultural immersive experience; the NaTAA experience ID stays its identity. */
export const plannerExperienceKey = (id: string) => `exp:${id}`;

/** Only selected, existing cultural immersive experiences; preserve the visitor's choice order. */
export function selectedPlannerExperiences(ids: string[]) {
  return [...new Set(ids)].flatMap((id) => {
    const experience = traditional.find((item) => item.id === id);
    return experience ? [experience] : [];
  });
}

/** The cultural immersive experiences offered in Get recommendations, grouped by their collection and narrowed by a search. */
export function plannerExperienceGroups(query = "") {
  const term = query.trim().toLocaleLowerCase();
  return expCollections.flatMap((collection) => {
    const items = expsInCollection(collection.code).filter((item) => !term || `${item.title} ${item.subtitle} ${collection.name}`.toLocaleLowerCase().includes(term));
    return items.length ? [{ code: collection.code, name: collection.name, items }] : [];
  });
}

export const durations = [
  "2 hours",
  "Half a day",
  "Full day",
  "Weekend",
  "3 days",
  "5 days",
  "7 days",
  "10 days",
];
export type FaithPreference = "" | "Muslim" | "Christian";
export type FaithInterestOption = { id: string; label: string; description: string };
export const faithInterestOptions: Record<Exclude<FaithPreference, "">, FaithInterestOption[]> = {
  Muslim: [
    { id: "islamic-heritage", label: "Mosques & Islamic heritage", description: "Mosques, Islamic learning and places of Muslim remembrance." },
    { id: "halal-food", label: "Halal food & local flavours", description: "Add a food-market stop and consult the Halal Gastronomy guide." },
    { id: "halal-culture", label: "Modest fashion & local crafts", description: "Discover tailors, textiles, markets and Gambian artisan traditions." },
    { id: "faith-reflection", label: "Coast, river & reflection", description: "Add peaceful coastal, riverside and wellness settings to your journey." },
  ],
  Christian: [
    { id: "christian-worship", label: "Churches & cathedrals", description: "Focus on churches, cathedrals, chapels and the cathedral quarter." },
    { id: "christian-heritage", label: "Christian heritage & missions", description: "Explore churches, mission history and Christian-linked settlements." },
    { id: "christian-remembrance", label: "Sacred history & remembrance", description: "Include Christian cemeteries, memorials and historic ruins." },
  ],
};
export type PlannerPreferences = {
  exploration?: "nearby" | "nationwide" | "area";
  area?: string;
  locationMode?: "location" | "random";
  status: string;
  company: string;
  duration: string;
  mood: string;
  faith: FaithPreference;
  faithInterests: string[];
  themes: string[];
  origin: [number, number];
  startPlace: string;
  transport: string;
  pace: string;
  time: string;
  date: string;
  budget: string;
  needs: string[];
  country: string;
};
/** Cruise visitors start at the Port of Banjul, so the nearest-first engine keeps suggestions close to the ship. */
export const cruiseStart = { origin: [13.4475, -16.5727] as [number, number], startPlace: "Banjul" };
export function isCruiseVisitor(p: Pick<PlannerPreferences, "company" | "status">) {
  return p.company === "Cruise Visitor" || p.status === "Cruise Visitor";
}
export type PlannedStop = {
  site: TourismSite;
  minutes: number;
  travel: number;
  arrive: number;
  leave: number;
  km: number;
  breakBefore: number;
};
export type PlannedDay = { day: number; stops: PlannedStop[]; end: number };
export function tripLength(duration: string) {
  const days: Record<string, number> = {
    Weekend: 2,
    "3 days": 3,
    "5 days": 5,
    "7 days": 7,
    "10 days": 10,
  };
  return {
    days: days[duration] ?? 1,
    minutes: duration === "2 hours" ? 120 : duration === "Half a day" ? 240 : 480,
  };
}
export function transferMinutes(km: number, transport: string) {
  return (
    Math.ceil(
      ((km * 1.3) / (transport === "Walking" ? 5 : transport === "Cycling" ? 15 : 40)) * 60,
    ) + (transport === "Public transport" ? 20 : 0)
  );
}
export function visitMinutes(site: TourismSite) {
  if (/beach|forest|national park|reserve/i.test(site.title)) return 90;
  return 60;
}
export const moodThemeSlugs: Record<string, string[]> = {
  "Adventure & Discovery": ["adventure-tourism"],
  "Relaxation & Escape": ["wellness-escape", "beaches-coast"],
  "Culture & Heritage": ["heritage-culture"],
  "Nature & Wildlife": ["nature-wildlife", "birding"],
  "Beach & Coastal Leisure": ["beaches-coast"],
  "Food & Local Flavours": ["food-gastronomy"],
  "Romantic Getaway": ["beaches-coast", "rivers-wetlands"],
  "Family Fun": ["nature-wildlife", "educational-tourism"],
  "Spiritual Discovery": ["religious-spiritual-travel"],
  "Rural & Community Experiences": ["rural-tourism", "community-tourism"],
  "Entertainment & Nightlife": ["festivals-events-tourism"],
  "Regenerative Experiences": ["responsible-tourism"],
  "Sustainable Travel": ["sustainable-tourism", "ecotourism"],
  "Cross-border Experiences": [],
  "Surprise Me": [],
};
const moodSiteThemes: Record<string, string[]> = {
  "Adventure & Discovery": ["Adventure & Outdoor"],
  "Relaxation & Escape": ["Wellness & Escape", "Wellness Escape", "Beaches & Coast"],
  "Culture & Heritage": ["Heritage & Culture"],
  "Nature & Wildlife": ["Nature & Wildlife", "Birding"],
  "Beach & Coastal Leisure": ["Beaches & Coast"],
  "Food & Local Flavours": ["Food & Gastronomy"],
  "Romantic Getaway": ["Beaches & Coast", "Rivers & Wetlands", "Wellness & Escape", "Wellness Escape"],
  "Family Fun": ["Nature & Wildlife", "Educational Tourism", "Beaches & Coast"],
  "Rural & Community Experiences": ["Rural Tourism", "Community Tourism", "Village & Community"],
  "Regenerative Experiences": ["Sustainable Tourism", "Ecotourism"],
  "Sustainable Travel": ["Sustainable Tourism", "Ecotourism"],
};
const curatedKeys = new Map(
  allThemes.map((theme) => [
    theme.slug,
    new Set(theme.categories.flatMap((category) => category.siteKeys)),
  ]),
);

const christianEvidence = /christian|church|cathedral|chapel|catholic|anglican|methodist|missionar|wesleyan/;
const muslimEvidence = /muslim|islam|mosque|islamic|qur'?an/;

/** Faith recommendations require explicit Muslim or Christian evidence in the registry record. */
export function faithForSite(site: TourismSite): FaithPreference {
  const title = site.title.toLowerCase();
  const christianTitle = christianEvidence.test(title);
  const muslimTitle = muslimEvidence.test(title);
  if (christianTitle !== muslimTitle) return christianTitle ? "Christian" : "Muslim";
  const body = `${site.description} ${site.story}`.toLowerCase();
  const christian = christianEvidence.test(body);
  const muslim = muslimEvidence.test(body);
  return christian === muslim ? "" : christian ? "Christian" : "Muslim";
}

/** Optional faith interests either narrow religious records or add clearly labelled halal-travel themes. */
export function matchesFaithInterest(site: TourismSite, faith: Exclude<FaithPreference, "">, interest: string) {
  const explicitFaith = faithForSite(site) === faith;
  if (interest === "islamic-heritage" || interest === "christian-heritage") return explicitFaith;
  if (interest === "christian-worship") {
    return explicitFaith && /church|cathedral|chapel/i.test(site.title);
  }
  if (interest === "christian-remembrance") {
    return explicitFaith && (site.themes.includes("Cemetery Tourism") || /cemetery|memorial|ruins/i.test(site.title));
  }
  if (faith === "Muslim" && interest === "halal-food") return site.themes.includes("Food & Gastronomy");
  if (faith === "Muslim" && interest === "halal-culture") return site.themes.includes("Arts & Craft");
  if (faith === "Muslim" && interest === "faith-reflection") {
    return ["Beaches & Coast", "Rivers & Wetlands", "Wellness & Escape", "Wellness Escape"]
      .some((theme) => site.themes.includes(theme));
  }
  return false;
}

export function matchesPlannerMood(
  site: TourismSite,
  mood: string,
  faith: FaithPreference = "",
  faithInterests: string[] = [],
) {
  if (mood === "Spiritual Discovery") {
    if (!faith) return false;
    return faithInterests.length
      ? faithInterests.some((interest) => matchesFaithInterest(site, faith, interest))
      : faithForSite(site) === faith;
  }
  if (mood === "Surprise Me") return true;
  if (mood === "Cross-border Experiences") {
    const text = `${site.title} ${site.categoryLabel ?? ""} ${site.description}`;
    return /cross.border|borderland|border village|frontier|boundary pillar|senegal/i.test(text);
  }
  const curated = (moodThemeSlugs[mood] ?? []).some((slug) => curatedKeys.get(slug)?.has(site.key));
  const tagged = (moodSiteThemes[mood] ?? []).some((theme) => site.themes.includes(theme));
  return curated || tagged;
}
/** Existing guide membership is kept separate from the visitor's starting location. */
export const plannerAreas = [
  { id: "coastal", label: "Coastal Area" },
  { id: "greater-banjul-area", label: "Greater Banjul (Banjul & Kanifing)" },
  { id: "brikama", label: "Brikama" },
  ...regions.map(region => ({ id: region.slug, label: region.name })),
];
const coastalTowns = new Set(["banjul", "bakau", "fajara", "kotu", "kololi", "senegambia", "brufut", "tanji", "sanyang", "gunjur", "kartong"]);
export function matchesPlannerArea(site: TourismSite, area: string) {
  if (area === "greater-banjul-area") return regions.filter(r => ["greater-banjul", "kanifing"].includes(r.slug)).some(r => r.sites.includes(site.key));
  if (area === "brikama") return towns.find(t => t.slug === "brikama")?.sites.some(s => s.key === site.key) ?? false;
  if (area === "coastal") return towns.some(t => coastalTowns.has(t.slug) && t.sites.some(s => s.key === site.key));
  return regions.find(r => r.slug === area)?.sites.includes(site.key) ?? false;
}
export type PlannerLocation = { id: string; label: string; origin: [number, number] };
const normaliseLocation = (value: string) => value.trim().toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
export const plannerLocations: PlannerLocation[] = [
  ...towns.map(t => ({ id: `town:${t.slug}`, label: t.name, origin: [t.lat, t.lng] as [number, number] })),
  ...mapPlaces.flatMap(place => {
    const locality = place.site.locality?.trim();
    if (!locality || towns.some(t => [t.name, ...t.match].some(n => normaliseLocation(n) === normaliseLocation(locality)))) return [];
    return [{ id: `site:${place.site.key}`, label: `${locality} — ${place.site.region} (${place.site.title})`, origin: [place.lat, place.lng] as [number, number] }];
  }),
];
export function resolvePlannerLocation(value: string, choices: PlannerLocation[] = plannerLocations): PlannerLocation[] {
  const term = normaliseLocation(value);
  if (!term) return [];
  const town = towns.find(t => [t.name, ...t.match].some(n => normaliseLocation(n) === term));
  if (town) return choices.filter(l => l.id === `town:${town.slug}`);
  const exact = choices.filter(l => normaliseLocation(l.label) === term);
  if (exact.length) return exact;
  return choices.filter(l => l.id.startsWith("site:") && normaliseLocation(l.label.split(" — ")[0] ?? "") === term);
}
function seededRank(key: string, seed: number) {
  let hash = (seed + 1) | 0;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  hash ^= hash >>> 16;
  return hash >>> 0;
}
/** Select nationwide candidates first; only then arrange the actual visiting sequence. */
export function selectPlannerPlaces(pool: typeof mapPlaces, p: PlannerPreferences, seed = 0) {
  if (p.locationMode !== "random" && p.exploration !== "nationwide") return pool;
  const groups = new Map<string, typeof mapPlaces>();
  for (const place of pool) {
    const group = groups.get(place.site.region) ?? [];
    group.push(place);
    groups.set(place.site.region, group);
  }
  const length = tripLength(p.duration);
  const target = Math.max(groups.size, length.days * (p.pace === "Easy-going" ? 4 : p.pace === "Packed with discoveries" ? 8 : 6));
  const quota = Math.max(1, Math.ceil(target / (groups.size || 1)));
  return [...groups.values()].flatMap(group => [...group].sort((a, b) => p.locationMode === "random"
    ? seededRank(a.site.key, seed) - seededRank(b.site.key, seed) || a.site.key.localeCompare(b.site.key)
    : distanceKm(p.origin, [a.lat, a.lng]) - distanceKm(p.origin, [b.lat, b.lng]) || a.site.key.localeCompare(b.site.key)).slice(0, quota));
}

export function buildItinerary(
  p: PlannerPreferences,
  seed = 0,
  removed: string[] = [],
  overrides: Record<string, number> = {},
): PlannedDay[] {
  const length = tripLength(p.duration);
  const [hour = 9, minute = 0] = p.time.split(":").map(Number);
  const begin = hour * 60 + minute;
  const selectedKeys = new Set(
    allThemes
      .filter((t) => p.themes.includes(t.slug))
      .flatMap((t) => t.categories.flatMap((c) => c.siteKeys)),
  );
  const selectedMoods = p.mood.split("|").filter(Boolean);
  const matchesInterests = (site: TourismSite) =>
    selectedMoods.length
      ? selectedMoods.some((mood) => matchesPlannerMood(site, mood, p.faith, p.faithInterests))
      : !p.themes.length || selectedKeys.has(site.key);
  const eligible = mapPlaces.filter(
    ({ site }) => !removed.includes(site.key) && matchesInterests(site) &&
      (p.locationMode === "random" || p.exploration !== "area" || matchesPlannerArea(site, p.area ?? "")),
  );
  const pool = selectPlannerPlaces(eligible, p, seed);
  const used = new Set<string>();
  const suggestedStart = p.locationMode === "random" ? [...pool].sort((a, b) => a.lng - b.lng || a.site.key.localeCompare(b.site.key))[0] : undefined;
  let position: [number, number] = suggestedStart ? [suggestedStart.lat, suggestedStart.lng] : p.origin;
  const maxStops = p.pace === "Easy-going" ? 4 : p.pace === "Packed with discoveries" ? 8 : 6;
  return Array.from({ length: length.days }, (_, d) => {
    let cursor = begin;
    const end = Math.min(begin + length.minutes, 24 * 60);
    const stops: PlannedStop[] = [];
    while (stops.length < maxStops) {
      const candidates = pool
        .filter((x) => !used.has(x.site.key))
        .map((x) => {
          const km = distanceKm(position, [x.lat, x.lng]);
          const travel = transferMinutes(km, p.transport);
          const minutes = Math.max(
            15,
            Math.min(240, overrides[x.site.key] ?? visitMinutes(x.site)),
          );
          const breakBefore = stops.length === 2 ? 45 : 0;
          return {
            ...x,
            km,
            travel,
            minutes,
            breakBefore,
          };
        })
        .filter((x) => cursor + x.travel + x.minutes + x.breakBefore <= end)
        .sort((a, b) => a.km - b.km || a.site.key.localeCompare(b.site.key));
      const next = candidates[0];
      if (!next) break;
      const arrive = cursor + next.travel + next.breakBefore;
      stops.push({
        site: next.site,
        km: next.km * 1.3,
        travel: next.travel,
        minutes: next.minutes,
        breakBefore: next.breakBefore,
        arrive,
        leave: arrive + next.minutes,
      });
      used.add(next.site.key);
      cursor = arrive + next.minutes;
      position = [next.lat, next.lng];
    }
    return { day: d + 1, stops, end: cursor };
  });
}
export function clock(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}
