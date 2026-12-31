import catalogue from "@/data/gambia-localities.json";
import { towns } from "./discover";
import { mapPlaces, distanceKm } from "./tourism-map";

export type PlannerLocation = { id: string; label: string; origin: [number, number]; aliases?: string[]; kind?: string };
const normalise = (s: string) => s.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const townNames = new Set(towns.flatMap(t => [t.name, ...t.match].map(normalise)));
export const plannerLocations: PlannerLocation[] = [
  ...towns.map(t => ({ id: `town:${t.slug}`, label: t.name, aliases: t.match, origin: [t.lat, t.lng] as [number, number] })),
  ...catalogue.records.filter(r => !townNames.has(normalise(r.name))).map(r => ({
    id: `geo:${r.id}`, label: `${r.name} — ${r.region}${r.kind === "district" ? " (district · approximate centre)" : r.district ? ` (${r.district})` : ""}`,
    aliases: [r.name, ...r.aliases], kind: r.kind, origin: [r.lat, r.lng] as [number, number],
  })),
  ...mapPlaces.flatMap(p => {
    const name = p.site.locality?.trim();
    if (!name || townNames.has(normalise(name)) || catalogue.records.some(r => [r.name, ...r.aliases].some(a => normalise(a) === normalise(name)) && distanceKm([r.lat,r.lng],[p.lat,p.lng]) < 3)) return [];
    return [{ id: `site:${p.site.key}`, label: `${name} — ${p.site.region} (${p.site.title})`, origin: [p.lat,p.lng] as [number,number] }];
  }),
];
const names = (l: PlannerLocation) => [l.label.split(" — ")[0] ?? l.label, ...(l.aliases ?? [])].map(normalise);
export function resolvePlannerLocation(value: string, choices = plannerLocations): PlannerLocation[] {
  const term = normalise(value);
  if (!term) return [];
  const exact = choices.filter(l => normalise(l.label) === term);
  if (exact.length) return exact;
  const matches = choices.filter(l => names(l).includes(term));
  const town = matches.find(l => l.id.startsWith("town:"));
  return town ? [town] : matches;
}
export function searchPlannerLocations(value: string): PlannerLocation[] {
  const term = normalise(value);
  if (!term) return [];
  return plannerLocations.filter(l => [normalise(l.label), ...names(l)].some(n => n.includes(term)))
    .sort((a,b) => Number(names(b).includes(term))-Number(names(a).includes(term)) || a.label.localeCompare(b.label)).slice(0,12);
}
export function locationStepState(choice: { scopeChosen: boolean; scope: "nearby" | "nationwide" | "area"; hasOrigin: boolean; random: boolean; statusChosen: boolean; cruise: boolean }) {
  if (choice.random || choice.hasOrigin || choice.cruise) return "ready";
  if (choice.scopeChosen) return choice.scope === "nearby" ? "needs-origin" : "ready";
  return choice.statusChosen ? "ready" : "empty";
}
export function gpsErrorMessage(code: number) {
  return code === 1 ? "Location permission was denied. Allow location access in your browser or enter your city, town or village."
    : code === 3 ? "Finding your location timed out. Try again or enter your city, town or village."
    : "Your location is unavailable. Try again or enter your city, town or village.";
}
export function requestCurrentLocation(onSuccess: (origin: [number,number]) => void, onStatus: (message: string) => void) {
  if (!navigator.geolocation) { onStatus("Location is not available on this device. Enter your city, town or village instead."); return; }
  onStatus("Finding your location…");
  navigator.geolocation.getCurrentPosition(p => {
    onSuccess([p.coords.latitude,p.coords.longitude]); onStatus("Your current location is ready.");
  }, e => onStatus(gpsErrorMessage(e.code)), { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
}