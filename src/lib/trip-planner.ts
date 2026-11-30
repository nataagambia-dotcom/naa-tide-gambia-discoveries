import { useSyncExternalStore } from "react";

// Saved in the visitor's browser for now; the full Trip Planner section comes later.
const KEY = "nataa-trip-planner";
const listeners = new Set<() => void>();
let cache: string[] | null = null;
function read(): string[] {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]; } catch { cache = []; }
  return cache;
}
const empty: string[] = [];
export function toggleTrip(key: string) {
  const list = read();
  cache = list.includes(key) ? list.filter(k => k !== key) : [...list, key];
  localStorage.setItem(KEY, JSON.stringify(cache));
  listeners.forEach(l => l());
}
export function useTripPlanner() {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb); }, read, () => empty);
}
