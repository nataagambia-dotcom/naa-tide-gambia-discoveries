const q = import.meta.glob("@/assets/planner/c*.jpg.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;
const at = (i: number) => Object.entries(q).find(([k]) => k.endsWith(`/c${i}.jpg.asset.json`))?.[1].url ?? "";
export const quickPhotos = [0, 1, 2, 3, 4].map(at);
export const companionPhotos = Array.from({ length: 15 }, (_, i) => at(i + 5));
