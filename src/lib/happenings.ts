import eventData from "@/data/dated-events.json";
import { photoCredit } from "@/lib/experience";
import type { ShareEvent } from "@/lib/event-share-card";
import { months, type ExpPhoto } from "@/lib/experience";

export type HappeningTheme = { slug: string; label: string };
export const happeningThemes: HappeningTheme[] = [
  { slug: "festivals", label: "Festivals & Celebrations" },
  { slug: "culture", label: "History & Culture" },
  { slug: "music-arts", label: "Music, Arts & Crafts" },
  { slug: "food", label: "Food & Drink" },
  { slug: "nature", label: "Nature & Wildlife" },
  { slug: "river-coast", label: "River & Coast" },
  { slug: "wellness", label: "Wellness & Slow Travel" },
];

const rules: [string, RegExp][] = [
  ["festivals", /festival|celebration|independence|homecoming|fanal|lantern|gala|easter|new year|wrestling|bridal|summit/i],
  ["culture", /heritage|history|historic|museum|stone circle|kunta|storytelling|folklore|village|farming|documentation|boat-building/i],
  ["music-arts", /kora|music|drum|griot|weaving|batik|craft|artisan|textile|fashion|photography|concert|gallery/i],
  ["food", /culinary|food|seafood|cashew|mango|fruit|farm-to-table|dining|attaya|caf/i],
  ["nature", /bird|forest|wildlife|chimp|mangrove|botanical|landscape|eco|conservation|nature/i],
  ["river-coast", /river|beach|coast|creek|kayak|fishing|ferry|cruise|upriver|atlantic/i],
  ["wellness", /wellness|yoga|spa|retreat|quiet|escape|café|caf/i],
];

export type Happening = { id: string; title: string; place: string; photo: ExpPhoto | null; monthIndex: number; monthName: string; monthShort: string; season: string; themes: string[]; startDate?: string; endDate?: string; dateLabel?: string; source?: string; sourceLabel?: string; verification?: string; organiser?: string; checkedOn?: string; officialWebsite?: string; officialCheck?: string };

const seasonalHappenings: Happening[] = months.flatMap((m, mi) => m.items.map((it, ii) => ({
  id: `${m.short.toLowerCase()}-${ii + 1}`,
  title: it.title, place: it.place, photo: it.photo, monthIndex: mi,
  monthName: m.name, monthShort: m.short, season: m.season,
  themes: rules.filter(([, re]) => re.test(it.title)).map(([s]) => s).concat(rules.some(([, re]) => re.test(it.title)) ? [] : ["culture"]),
})));

export const themeLabel = (slug: string) => happeningThemes.find(t => t.slug === slug)?.label ?? slug;

export const datedHappenings: Happening[] = eventData.map(e => ({
  ...e, monthIndex: 11, monthName: "December", monthShort: "DEC", season: "Dry Season · Festive Season",
  photo: (e.id === "west-african-birdfair-2026"
    ? months[0]?.items.find(it => /bird/i.test(it.title))?.photo
    : /christmas|newyear|morr-wally/.test(e.id)
      ? months[11]?.items.find(it => /Music Concerts/i.test(it.title))?.photo
      : months[11]?.items.find(it => /Fanal/i.test(it.title))?.photo) ?? null,
}));
export const happenings: Happening[] = [...seasonalHappenings, ...datedHappenings];
export function happeningStatus(h: Happening, day: string): "Upcoming event" | "Happening now" | "Past event" | "Dates to confirm" | "Seasonal experience" {
  if (!h.startDate || !h.endDate) return h.source ? "Dates to confirm" : "Seasonal experience";
  if (day < h.startDate) return "Upcoming event";
  if (day > h.endDate) return "Past event";
  return "Happening now";
}
export const happeningDate = (h: Happening) => h.dateLabel ?? `${h.monthName} · Exact dates not confirmed`;
export const happeningShareCard = (h: Happening): ShareEvent => ({
  title: h.title, when: `${happeningDate(h)}${h.source ? ` · ${h.verification}` : " · Seasonal experience"}`,
  place: h.place, label: h.source ? "Gambia event" : "Seasonal experience", photoUrl: h.photo?.url,
  credit: `${photoCredit(h.photo)}${h.source ? " · Representative Gambian scene, not an event photo" : ""}`,
  attribution: `${photoCredit(h.photo)}${h.photo?.page ? ` · ${h.photo.page}` : ""}${h.source ? `\nEvent source: ${h.source}` : ""}`,
  pageUrl: `/whats-happening?month=${h.monthIndex + 1}&page=100#${h.id}`,
});
/** Dated upcoming events first; undated seasonal ideas never masquerade as happening now. */
export function upcomingFrom(monthIndex: number, day = new Date().toISOString().slice(0, 10)) {
  const dated = datedHappenings.filter(h => h.startDate && h.endDate && h.endDate >= day)
    .sort((a, b) => (a.startDate ?? "").localeCompare(b.startDate ?? ""));
  const seasonal = [...seasonalHappenings].sort((a, b) => ((a.monthIndex - monthIndex + 12) % 12) - ((b.monthIndex - monthIndex + 12) % 12));
  return [...dated, ...seasonal];
}
export function filterHappenings(theme: string, month: number | null) {
  return happenings.filter(h => (theme === "all" || h.themes.includes(theme)) && (month === null || h.monthIndex === month))
    .sort((a, b) => Number(Boolean(b.source)) - Number(Boolean(a.source)) || (a.startDate ?? "9999").localeCompare(b.startDate ?? "9999"));
}
