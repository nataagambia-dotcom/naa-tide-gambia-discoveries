import type { AnyRouter } from "@tanstack/react-router";
import entries from "@/cms-content/site-seo.json";

// Page titles and descriptions managed in the CMS ("Site SEO"). An entry applies to the exact page address it names
// and replaces only the fields it fills in; pages without an entry keep the head they were built with.
type SeoEntry = { path: string; title: string; description: string };
type Meta = { title?: string; name?: string; property?: string; content?: string };
type Head = { meta?: (Meta | undefined)[] } & Record<string, unknown>;
type HeadContext = { matches: { routeId: string; pathname: string }[] };
type RouteLike = { id: string; options: { head?: (ctx: HeadContext) => Head | Promise<Head> | undefined; seoWrapped?: true } };

const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);
const overrides = new Map((entries as SeoEntry[]).map((entry) => [clean(entry.path), entry]));

export function applyMeta(meta: (Meta | undefined)[], entry: SeoEntry): Meta[] {
  const drop = new Set<string>();
  if (entry.title) ["title", "og:title", "twitter:title"].forEach((k) => drop.add(k));
  if (entry.description) ["description", "og:description", "twitter:description"].forEach((k) => drop.add(k));
  const kept = meta.filter((m): m is Meta => !!m && !(m.title !== undefined && drop.has("title")) && !drop.has(m.name ?? m.property ?? ""));
  if (entry.title) kept.push({ title: entry.title }, { property: "og:title", content: entry.title }, { name: "twitter:title", content: entry.title });
  if (entry.description) kept.push({ name: "description", content: entry.description }, { property: "og:description", content: entry.description }, { name: "twitter:description", content: entry.description });
  return kept;
}

export function applySeoOverrides(router: AnyRouter): void {
  if (!overrides.size) return;
  for (const route of Object.values(router.routesById) as unknown as RouteLike[]) {
    if (route.options.seoWrapped) continue; // routes are shared between requests: wrap each once
    const original = route.options.head;
    route.options.seoWrapped = true;
    route.options.head = async (ctx) => {
      const base = (await original?.(ctx)) ?? {};
      const leaf = ctx.matches.at(-1);
      const entry = leaf && leaf.routeId === route.id ? overrides.get(clean(leaf.pathname)) : undefined;
      return entry ? { ...base, meta: applyMeta(base.meta ?? [], entry) } : base;
    };
  }
}
