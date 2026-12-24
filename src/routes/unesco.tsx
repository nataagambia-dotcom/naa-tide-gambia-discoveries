import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteCard } from "@/components/tourism/SiteCard";
import { unescoDesignations } from "@/lib/unesco";

const description = "The Gambia's UNESCO designations: the Stone Circles of Senegambia at Wassu and Kerbatch, Kunta Kinteh Island and Related Sites, and Niumi Biosphere Reserve.";
const cover = unescoDesignations[0]?.places[0]?.photos[0]?.url;

export const Route = createFileRoute("/unesco")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "UNESCO Designations in The Gambia | NaTAA Gambia" }, { name: "description", content: description },
    { property: "og:title", content: "UNESCO Designations in The Gambia — NaTAA Gambia" }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ...(cover?.startsWith("https://") ? [{ property: "og:image", content: cover }, { name: "twitter:image", content: cover }] : []),
  ] }),
  component: UnescoPage,
});

function UnescoPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main une-page">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">UNESCO in The Gambia</p>
      <div className="directory-title-row"><div><h1>UNESCO Designations in The Gambia</h1><p className="directory-lede">Three places recognised by UNESCO: two World Heritage properties and one Biosphere Reserve. Choose a place to open its full profile.</p></div><div className="collection-count"><strong>{unescoDesignations.length}</strong><span>designations</span></div></div>
    </div>
    {unescoDesignations.map(item => <section className="une-block" key={item.name} aria-labelledby={`une-${item.id}`}>
      <header><p className="une-kind">{item.kind} · {item.year}</p><h2 id={`une-${item.id}`}>{item.name}</h2><p>{item.note}</p>
        <a href={item.official} target="_blank" rel="noopener noreferrer">Official UNESCO page <ExternalLink aria-hidden="true" /></a></header>
      <div className="sa-grid">{item.places.map(site => <SiteCard key={site.key} site={site} label={item.label} />)}</div>
    </section>)}
    <p className="une-more">UNESCO has also inscribed the Kankurang, a Manding initiatory rite, as intangible cultural heritage. <Link to="/culture-heritage/$collection" params={{ collection: "unesco" }}>Read more in Culture &amp; Heritage <ArrowRight aria-hidden="true" /></Link></p>
  </main></div>;
}
