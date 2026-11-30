import data from "@/data/beyond.json";

export type BeyondPhoto = { url: string; alt: string; credit: string; source: string; licenseUrl: string; context?: string; originalUrl?: string };
export type BeyondItem = {
  id: string; label: string; title: string; meta?: string; hook?: string; paras: string[]; bullets?: string[];
  coords?: number[]; time?: string; howTo?: string; directions?: string; siteKey?: string; photos: BeyondPhoto[];
};
export type BeyondBlock =
  | { type: "p"; text: string }
  | { type: "note"; text: string }
  | { type: "heading"; title: string }
  | { type: "section"; title: string; paras: string[] }
  | { type: "item"; id: string };
export type BeyondCollection = { slug: string; title: string; subtitle: string; line: string; tagline: string[]; blocks: BeyondBlock[]; items: BeyondItem[] };

export const beyondCollections = data as BeyondCollection[];
export const findBeyond = (slug: string) => beyondCollections.find(c => c.slug === slug);
const coverItem: Record<string, string> = { "hidden-gems": "lamin-lodge-mangrove-creek", "dark-tourism": "kunta-kinteh-island", "nearby-escapes": "saloum-delta" };
export const beyondCover = (c: BeyondCollection) => (c.items.find(i => i.id === coverItem[c.slug] && i.photos.length) ?? c.items.find(i => i.photos.length))?.photos[0];
export const beyondItemCount = beyondCollections.reduce((n, c) => n + c.items.length, 0);

export const anchorId = (title: string) => title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60);

/** Preserve the manuscript order while making its chapters explicit. */
export function beyondChapters(c: BeyondCollection) {
  const introduction: BeyondBlock[] = [];
  const chapters: { id: string; title: string; paras: string[]; blocks: BeyondBlock[] }[] = [];
  for (const block of c.blocks) {
    if (block.type === "heading" || block.type === "section") {
      chapters.push({ id: anchorId(block.title), title: block.title, paras: block.type === "section" ? block.paras : [], blocks: [] });
    } else {
      const chapter = chapters.at(-1);
      if (chapter) chapter.blocks.push(block);
      else introduction.push(block);
    }
  }
  return { introduction, chapters };
}

/** Menu item (from navigation.ts) → collection page and the anchor on it. */
export function beyondMenuTarget(groupIndex: number, item: string): { slug: string; hash?: string } | undefined {
  const c = beyondCollections[groupIndex];
  if (!c) return undefined;
  const word = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, "").split(" ").filter(w => w.length > 3);
  const want = word(item);
  for (const b of c.blocks) {
    const title = b.type === "section" || b.type === "heading" ? b.title : b.type === "item" ? c.items.find(i => i.id === b.id)?.title ?? "" : "";
    if (!title) continue;
    const have = word(title);
    if (want.length && want.every(w => have.includes(w))) return { slug: c.slug, hash: b.type === "item" ? b.id : anchorId(title) };
  }
  return { slug: c.slug };
}
