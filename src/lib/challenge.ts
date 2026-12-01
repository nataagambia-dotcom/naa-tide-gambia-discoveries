import { useSyncExternalStore } from "react";

/** NaTAA Gambia Challenge: what the visitor has visited / experienced.
 * Saved in the visitor's browser until their own Supabase sign-in is connected.
 * Keys: tourism site key (e.g. "NATAA-ID-P001") or "exp:<experience id>". */
const KEY = "nataa-challenge";
const listeners = new Set<() => void>();
let cache: string[] | null = null;
const empty: string[] = [];
function read(): string[] {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]; } catch { cache = []; }
  return cache;
}
export function toggleChallenge(key: string) {
  const list = read();
  cache = list.includes(key) ? list.filter(k => k !== key) : [...list, key];
  localStorage.setItem(KEY, JSON.stringify(cache));
  listeners.forEach(l => l());
}
export function useChallenge() {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb); }, read, () => empty);
}
export const expKey = (id: string) => `exp:${id}`;

export const levels = [
  { min: 0, title: "New Explorer" },
  { min: 3, title: "Curious Traveller" },
  { min: 10, title: "Gambia Adventurer" },
  { min: 25, title: "Gambia Expert" },
  { min: 50, title: "Smiling Coast Legend" },
] as const;

/** 10 XP per discovery; level from the total number of discoveries. */
export function levelFor(count: number) {
  let i = 0;
  levels.forEach((l, n) => { if (count >= l.min) i = n; });
  const next = levels[i + 1];
  return { level: i + 1, title: levels[i]!.title, xp: count * 10, next: next ? { title: next.title, needed: next.min - count } : null };
}
