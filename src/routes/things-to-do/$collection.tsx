import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TripPlannerButton } from "@/components/tourism/TripPlannerButton";
import { findTtd, guideSlug, guidesForTopic, ttdCollections, ttdCredit, ttdLead } from "@/lib/things-to-do";

export const Route = createFileRoute("/things-to-do/$collection")({ staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { topic?: string | undefined } => ({ topic: typeof s["topic"] === "string" && s["topic"] ? s["topic"] : undefined }),
  loader: ({ params }) => { const c = findTtd(params.collection); if (!c) throw notFound(); return c; },
  head: ({ loaderData }) => ({ meta: loaderData
    ? [{ title: `${loaderData.title} — Things to Do | NaTAA Gambia` }, { name: "description", content: loaderData.intro }, { property: "og:title", content: `${loaderData.title} — NaTAA Gambia` }, { property: "og:description", content: loaderData.intro }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }]
    : [{ title: "Things to Do | NaTAA Gambia" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Collection not found</h1><Link to="/things-to-do">All Things to Do & See</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/things-to-do">All Things to Do & See</Link></main></div>,
  component: TtdCollectionPage,
});

function TtdCollectionPage() {
  const c = Route.useLoaderData();
  const { topic } = Route.useSearch();
  const [leadTitle, leadText] = ttdLead(c);
  const shown = guidesForTopic(c, topic);
  const others = ttdCollections.filter(o => o.section === c.section && o.slug !== c.slug);
  return <div className="min-h-screen bg-background"><SiteHeader />
    <header className="ttd-hero"><img src={c.image} alt={c.title} width={1200} height={600} /><div className="ttd-hero-text"><p>{c.section === "things-to-do" ? "Things to Do" : "Top Things to Do"}</p><h1>{c.title}</h1><span>{c.intro}</span></div></header>
    <p className="ttd-hero-credit">{ttdCredit(c)}</p>
    <main className="tourism-main">
      <Link to="/things-to-do" className="editorial-back"><ArrowLeft />All Things to Do & See</Link>
      <div className="trip-actions"><TripPlannerButton siteKey={`ttd:${c.slug}`} /><SocialShareButton label="Share this experience" card={{ title: c.title, when: "Plan your next adventure", place: "The Gambia", label: "Things to do", photoUrl: c.image, credit: ttdCredit(c) }} /></div>
      <section className="ttd-lead"><h2>{leadTitle}</h2><p>{leadText}</p></section>
      <h2 className="ttd-h2">Explore this collection</h2>
      <div className="ttd-filters">
        <Link to="." search={{}} className={!topic ? "ttd-filter active" : "ttd-filter"}>All</Link>
        {c.topics.map(t => <Link key={t} to="." search={{ topic: t }} className={topic === t ? "ttd-filter active" : "ttd-filter"}>{t}</Link>)}
      </div>
      {c.slug === "dine" && <div className="diet-filters"><span>Dietary filters</span><Link to="/halal-gastronomy" className="ttd-filter">Halal</Link><Link to="/plant-based-gastronomy" className="ttd-filter">Vegan &amp; Plant-Based</Link></div>}
      <h2 className="ttd-h2">Experiences & visitor guides</h2>
      <div className="ttd-guides">{shown.map(g => <Link key={g} to="/things-to-do/$collection/$guide" params={{ collection: c.slug, guide: guideSlug(g) }} className="ttd-guide">
        <div className="labelled-media"><img src={c.image} alt="" loading="lazy" width={400} height={260} /><CardLabels label={topic || c.title} /></div>
        <div><strong>{g}</strong><span>Read the guide <ArrowRight /></span></div>
      </Link>)}</div>
      <h2 className="ttd-h2">More to explore</h2>
      <div className="ttd-more">{others.map(o => <Link key={o.slug} to="/things-to-do/$collection" params={{ collection: o.slug }}>{o.title}</Link>)}</div>
    </main></div>;
}
