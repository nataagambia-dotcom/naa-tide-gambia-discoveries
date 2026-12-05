import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Gem, ListOrdered } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { classificationNote, tiers, tierSites } from "@/lib/classification";

export const Route = createFileRoute("/classification/")({
  head: () => ({ meta: [
    { title: "Explore by Classification — Diamond, Platinum & Gold | NaTAA Gambia" },
    { name: "description", content: "Three ways to discover The Gambia: Diamond, Platinum and Gold NaTAA classifications." },
    { property: "og:title", content: "Explore by Classification — NaTAA Gambia" },
    { property: "og:description", content: "Three ways to discover The Gambia." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ClassificationLanding,
});

function ClassificationLanding() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">03 / Explore The Gambia</p>
      <div className="directory-title-row"><div><h1>Explore by Classification</h1><p className="directory-lede">Three ways to discover The Gambia.</p></div></div>
      <p className="directory-copy">{classificationNote}</p>
      <Link to="/classification/list" className="numbered-list-cta"><span className="numbered-list-cta-icon"><ListOrdered aria-hidden="true" /></span><span><strong>Full Numbered List</strong><small>Every place in continuous order · Search by number, NaTAA ID or name</small></span><ArrowRight aria-hidden="true" /></Link>
    </div>
    <div className="tier-panels">{tiers.map(tier => {
      const sites = tierSites(tier);
      const photos = sites.filter(s => s.photos[0]).slice(0, 3);
      return <Link key={tier.slug} to="/classification/$tier" params={{ tier: tier.slug }} className="tier-panel" data-tier={tier.slug}>
        <div className="tier-panel-head"><span className="tier-gem"><Gem aria-hidden="true" /></span><div><p className="tier-name">{tier.name}</p><h2>{tier.title}</h2></div><strong className="tier-count">{sites.length}<small>places</small></strong></div>
        <p className="tier-desc">{tier.description}</p>
        <div className="tier-strip">{photos.map(s => <figure key={s.key}><img src={s.photos[0]!.url} alt={s.photos[0]!.alt} loading="lazy" /><figcaption>{s.photos[0]!.credit}</figcaption></figure>)}</div>
        <span className="tier-go">Explore all {sites.length} {tier.name} places<ArrowRight /></span>
      </Link>;
    })}</div>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
