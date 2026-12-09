import { happenings, type Happening } from "./happenings";

export type CalendarSelection = { month?: number | undefined; year?: number | undefined; theme?: string | undefined; day?: number | undefined };
export const calendarSearch = (s: Record<string, unknown>): CalendarSelection => ({
  month: Number(s["month"]) >= 1 && Number(s["month"]) <= 12 ? Number(s["month"]) : undefined,
  year: Number(s["year"]) >= 2020 && Number(s["year"]) <= 2100 ? Math.floor(Number(s["year"])) : undefined,
  theme: typeof s["theme"] === "string" ? s["theme"] : undefined,
  day: Number(s["day"]) >= 1 && Number(s["day"]) <= 31 ? Math.floor(Number(s["day"])) : undefined,
});
export const calendarISO = (year: number, month: number, day: number) => `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
export function occursOn(h: Happening, date: string) {
  return Boolean(h.startDate && h.endDate && h.startDate <= date && h.endDate >= date);
}
export function calendarTotals(items: Happening[]) {
  const events = items.filter(h => h.source);
  return { events: events.length, dated: events.filter(h => h.startDate && h.endDate).length, pending: events.filter(h => !h.startDate || !h.endDate).length, seasonal: items.filter(h => !h.source).length };
}
export function calendarItems(month: number, year: number, theme = "all") {
  const first = calendarISO(year, month, 1);
  const last = calendarISO(year, month, new Date(Date.UTC(year, month, 0)).getUTCDate());
  return happenings.filter(h => (theme === "all" || h.themes.includes(theme)) && (h.startDate && h.endDate
    ? h.startDate <= last && h.endDate >= first
    : h.monthIndex === month - 1)).sort((a, b) => Number(Boolean(b.source)) - Number(Boolean(a.source)) || (a.startDate ?? "9999").localeCompare(b.startDate ?? "9999"));
}