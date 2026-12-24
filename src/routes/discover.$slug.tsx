import { useEffect } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { discoverTowns } from "@/lib/discover";
import { discoverRegions } from "@/lib/discover-regions";
import { TownProfile } from "@/components/discover/TownProfile";
import { townHero } from "@/lib/town-media";

const regionIntro = (slug: string) => { const region = discoverRegions.find(item => item.slug === slug); return region ? { lead: region.tagline, body: region.intro } : undefined; };
/** Region pages borrow the hero photo of their first listed town that has one. */
const regionHero = (slug: string) => discoverRegions.find(item => item.slug === slug)?.towns.map(town => townHero(town.slug)).find(Boolean);
const find = (slug: string) => discoverTowns.find(town => town.slug === slug) ?? discoverRegions.find(region => region.slug === slug)?.panel;

export const Route = createFileRoute("/discover/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { if (!find(params.slug)) throw notFound(); return { slug: params.slug }; },
  head: ({ loaderData }) => {
    const town = loaderData ? find(loaderData.slug) : undefined;
    if (!town) return { meta: [{ title: "Discover The Gambia | NaTAA Gambia" }, { name: "robots", content: "noindex" }] };
    const title = `${town.name} — Discover The Gambia | NaTAA Gambia`;
    const description = `Explore tourism sites, local experiences, photographs and practical discovery filters for ${town.name}, The Gambia.`;
    const image = town.photos[0]?.url;
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
    ] };
  },
  component: Page,
  errorComponent: () => <p className="p-10">Something went wrong loading this place.</p>,
  notFoundComponent: () => <div className="p-10"><p>This town was not found.</p><Link to="/">Back home</Link></div>,
});

function Page() {
  const { slug } = Route.useLoaderData();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [slug]);
  const town = find(slug)!;
  const intro = regionIntro(slug);
  const hero = regionHero(slug);
  return <main><TownProfile key={slug} town={town} {...(intro ? { intro } : {})} {...(hero ? { hero } : {})} /></main>;
}
