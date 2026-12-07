import data from "@/data/stories.json";

export type StoryPhoto = { url: string; alt: string; credit: string; source: string; licenseUrl: string };
export type TabGroup = { label: string; tabs: string[] };
export type StorySub = { title: string; paras: string[]; tabGroups: TabGroup[] };
export type StorySection = { slug: string; title: string; paras: string[]; tabGroups: TabGroup[]; subs: StorySub[]; closing: string[]; photo: StoryPhoto };

export const storySections = data as StorySection[];
export const findStorySection = (slug: string) => storySections.find(s => s.slug === slug);
export const storyAnchor = (t: string) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Topic choices belong to this section only; an unmatched choice must not show every sub-collection. */
export function storyTopicCollections(section: StorySection, tab?: string) {
  if (!tab || tab === section.tabGroups[0]?.tabs[0]) return section.subs;
  if (section.slug === "tourism-news") {
    const titles: Record<string, string> = {
      "Destination Updates": "Tourism & Destination Updates",
      "Tourism & Hospitality": "Tourism & Destination Updates",
      "Tourism Development": "Tourism & Destination Updates",
      "Culture & Heritage": "Culture, Events & Conservation",
      "Festivals & Events": "Culture, Events & Conservation",
      "Interviews & Features": "Beyond the Headlines",
      "Beyond the Headlines": "Beyond the Headlines",
    };
    return section.subs.filter(sub => sub.title === titles[tab]);
  }
  return section.subs.filter(sub => sub.title === tab);
}

/** Menu item (navigation.ts) → section page, plus a sub-collection anchor (e.g. Gambian Proverbs). */
export function storyMenuTarget(item: string): { slug: string; hash?: string } | undefined {
  const norm = (s: string) => s.replace(/[’']/g, "'").toLowerCase();
  const sec = storySections.find(s => norm(s.title) === norm(item));
  if (sec) return { slug: sec.slug };
  for (const s of storySections) { const sub = s.subs.find(x => norm(x.title) === norm(item)); if (sub) return { slug: s.slug, hash: storyAnchor(sub.title) }; }
  return undefined;
}
