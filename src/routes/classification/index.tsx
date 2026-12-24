import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Gem, ListOrdered, Landmark, Star } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { classificationNote, tiers, tierSites } from "@/lib/classification";
import { classificationCovers, classificationLayers } from "@/lib/classification-design";

export const Route = createFileRoute("/classification/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Explore by Classification — Diamond, Platinum & Gold | NaTAA Gambia" },
    { name: "description", content: "Three distinctive NaTAA collections celebrating The Gambia’s identity, heritage and visitor experiences." },
    { property: "og:title", content: "Explore by Classification — NaTAA Gambia" },
    { property: "og:description", content: "Three Distinctive Collections. One Extraordinary Nation." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ClassificationLanding,
});
function ClassificationLanding() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="cf-main cf-home">
    <header className="cf-header"><Link to="/"><ArrowLeft size={18} />Explore The Gambia</Link><span>NaTAA Gambia</span></header>
    <p className="cf-eyebrow">EXPLORE THE GAMBIA</p><h1>Explore by Classification</h1><h2>Three Distinctive Collections. One Extraordinary Nation.</h2>
    <p className="cf-intro">Discover The Gambia through three unique collections celebrating its national identity, historical heritage and authentic visitor experiences.</p>
    <div className="cf-grid">{tiers.map((tier, index) => {
      const Icon = tier.slug === "diamond" ? Gem : tier.slug === "platinum" ? Landmark : Star;
      return <Link key={tier.slug} to="/classification/$tier" params={{ tier: tier.slug }} className="cf-card" data-tier={tier.slug}>
        <img src={classificationCovers[tier.slug]} alt={`${tier.name} collection — supplied Gambian landscape illustration`} width={492} height={318} fetchPriority={index === 0 ? "high" : "auto"} />
        <div className="cf-info"><div className="cf-line"><span className="cf-emblem"><Icon aria-hidden="true" /></span><h2>{tier.name}</h2><span className="cf-count">{tierSites(tier).length} places</span></div><h3>{tier.title}</h3></div>
      </Link>;
    })}</div>
    <p className="cf-credit">Cover illustrations supplied in the NaTAA classification reference.</p>
    <Link to="/classification/list" className="cf-numbered"><span className="cf-listicon"><ListOrdered aria-hidden="true" /></span><div><h2>Full Numbered List</h2><p>Every place in continuous order · Search by number, NaTAA ID or name</p></div><ArrowRight aria-hidden="true" /></Link>
    <section className="cf-definitions"><h2>Understanding the NaTAA Classification</h2><p className="cf-muted">{classificationNote}</p>{tiers.map(tier => <details key={tier.slug} data-tier={tier.slug}><summary>{tier.name} Tier <span>{classificationLayers[tier.slug]}</span></summary><p>{tier.description}</p></details>)}</section>
    <Link to="/classification/framework" className="cf-numbered"><div><h2>Understanding Our Classification Framework</h2><p>Discover the methodology, classification tiers and responsible visitation principles.</p></div><ArrowRight aria-hidden="true" /></Link>
    <footer className="cf-footer">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main></div>;
}
