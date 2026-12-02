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

export type Happening = { id: string; title: string; place: string; photo: ExpPhoto | null; monthIndex: number; monthName: string; monthShort: string; season: string; themes: string[] };

export const happenings: Happening[] = months.flatMap((m, mi) => m.items.map((it, ii) => ({
  id: `${m.short.toLowerCase()}-${ii + 1}`,
  title: it.title, place: it.place, photo: it.photo, monthIndex: mi,
  monthName: m.name, monthShort: m.short, season: m.season,
  themes: rules.filter(([, re]) => re.test(it.title)).map(([s]) => s).concat(rules.some(([, re]) => re.test(it.title)) ? [] : ["culture"]),
})));

export const themeLabel = (slug: string) => happeningThemes.find(t => t.slug === slug)?.label ?? slug;

/** Items from the given month onward, wrapping round the year. */
export function upcomingFrom(monthIndex: number) {
  return [...happenings].sort((a, b) => ((a.monthIndex - monthIndex + 12) % 12) - ((b.monthIndex - monthIndex + 12) % 12));
}

export function filterHappenings(theme: string, month: number | null) {
  return happenings.filter(h => (theme === "all" || h.themes.includes(theme)) && (month === null || h.monthIndex === month));
}
