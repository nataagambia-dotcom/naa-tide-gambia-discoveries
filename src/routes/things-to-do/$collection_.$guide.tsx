import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { findTtd, guideSlug, ttdCredit, ttdLead } from "@/lib/things-to-do";

export const Route = createFileRoute("/things-to-do/$collection_/$guide")({ staticData: { sitemap: false },
  loader: ({ params }) => {
    const c = findTtd(params.collection); const name = c?.guides.find(g => guideSlug(g) === params.guide);
    if (!c || !name) throw notFound();
    return { c, name };
  },
  head: ({ loaderData }) => ({ meta: loaderData
    ? [{ title: `${loaderData.name} — ${loaderData.c.title} | NaTAA Gambia` }, { name: "description", content: `${loaderData.name}: part of the ${loaderData.c.title} collection.` }, { property: "og:title", content: `${loaderData.name} — NaTAA Gambia` }, { property: "og:description", content: `${loaderData.name}: part of the ${loaderData.c.title} collection.` }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }]
    : [{ title: "Things to Do | NaTAA Gambia" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Guide not found</h1><Link to="/things-to-do">All Things to Do & See</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/things-to-do">All Things to Do & See</Link></main></div>,
  component: GuidePage,
});

function GuidePage() {
  const { c, name } = Route.useLoaderData();
  const [, leadText] = ttdLead(c);
  return <div className="min-h-screen bg-background"><SiteHeader />
    <header className="ttd-hero"><img src={c.image} alt={c.title} width={1200} height={600} /><div className="ttd-hero-text"><p>Experience guide · {c.title}</p><h1>{name}</h1></div></header>
    <p className="ttd-hero-credit">{ttdCredit(c)}</p>
    <main className="tourism-main">
      <Link to="/things-to-do/$collection" params={{ collection: c.slug }} className="editorial-back"><ArrowLeft />{c.title}</Link>
      <SocialShareButton label="Share this experience" card={{ title: name, when: c.title, place: "The Gambia", label: "Experience guide", photoUrl: c.image, credit: ttdCredit(c) }} />
      <section className="ttd-lead"><h2>Discover the experience</h2><p>{leadText}</p><p>{name} is part of the {c.title} collection.</p></section>
      <div className="ttd-info">
        <div><h3>What to expect</h3><p>Not confirmed yet — details for this experience are being researched.</p></div>
        <div><h3>Plan your visit</h3><p>Confirm access, season, transport, duration, cost, guides, accessibility and safety before travelling.</p></div>
        <div><h3>Related places & further reading</h3><p>Related NaTAA places, maps and sources will be added here.</p></div>
      </div>
    </main></div>;
}
