import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { discoverTowns } from "@/lib/discover";
import { discoverRegions } from "@/lib/discover-regions";
import { TownProfile } from "@/components/discover/TownProfile";

const find = (slug: string) => discoverTowns.find(t => t.slug === slug) ?? discoverRegions.find(r => r.slug === slug)?.panel;

export const Route = createFileRoute("/discover/$slug")({
  loader: ({ params }) => { if (!find(params.slug)) throw notFound(); return { slug: params.slug }; },
  head: ({ loaderData }) => {
    const t = loaderData ? find(loaderData.slug) : undefined;
    return { meta: t ? [{ title: `${t.name} — Discover The Gambia | NaTAA Gambia` }, { name: "description", content: `Tourism sites, photos and experiences in ${t.name}, The Gambia.` }] : [{ title: "Discover The Gambia" }, { name: "robots", content: "noindex" }] };
  },
  component: Page,
  errorComponent: () => <p className="p-10">Something went wrong loading this place.</p>,
  notFoundComponent: () => <div className="p-10"><p>This town was not found.</p><Link to="/">Back home</Link></div>,
});

function Page() {
  const { slug } = Route.useLoaderData();
  const town = find(slug)!;
  return <main className="mx-auto max-w-[1200px] px-0 sm:px-6 py-6"><TownProfile key={slug} town={town} /></main>;
}
