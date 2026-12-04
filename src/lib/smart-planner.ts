import { mapPlaces, distanceKm } from "@/lib/tourism-map";
import { allThemes } from "@/lib/themes";
import type { TourismSite } from "@/lib/tourism";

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
export type PlannerPreferences = {
  status: string;
  company: string;
  duration: string;
  mood: string;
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
const moods: Record<string, RegExp> = {
  "Relax & recharge": /beach|wellness|coast/,
  Romance: /beach|river|wellness/,
  Adventure: /outdoor|nature|water|wildlife/,
  "Learn & discover": /heritage|educational|museum/,
  "Connect with locals": /community|village|market|arts/,
  "Faith & reflection": /spiritual|christian|mosque|church/,
  "Family fun": /nature|beach|educational/,
  "Team bonding": /outdoor|community|sports/,
};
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
  const pool = mapPlaces.filter(
    ({ site }) =>
      !site.reviewRequired &&
      !removed.includes(site.key) &&
      (!p.themes.length || selectedKeys.has(site.key)) &&
      (p.mood !== "Explore hidden gems" || site.classification === "Gold"),
  );
  const used = new Set<string>();
  let position = p.origin;
  const maxStops = p.pace === "Easy-going" ? 2 : p.pace === "Packed with discoveries" ? 5 : 3;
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
          const text = `${x.site.title} ${x.site.themes.join(" ")}`.toLowerCase();
          const moodScore = moods[p.mood]?.test(text) ? 25 : 0;
          const familyScore =
            /kids|family|school|parents/i.test(p.company) && /educational|nature|beach/.test(text)
              ? 15
              : 0;
          const variety = ((x.site.number * 17 + seed * 31) % 47) * (seed ? 1 : 0.05);
          return {
            ...x,
            km,
            travel,
            minutes,
            breakBefore,
            score: km - moodScore - familyScore - variety,
          };
        })
        .filter((x) => cursor + x.travel + x.minutes + x.breakBefore <= end)
        .sort((a, b) => a.score - b.score);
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
