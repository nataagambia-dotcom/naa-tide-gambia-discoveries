import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ttdCollections, ttdCredit, ttdSections } from "@/lib/things-to-do";

export const Route = createFileRoute("/things-to-do/")({
  head: () => ({ meta: [
    { title: "Things to Do & See | NaTAA Gambia" },
    { name: "description", content: "Find your next experience in The Gambia: beaches, birdwatching, boat trips, markets, food, music and more." },
    { property: "og:title", content: "Things to Do & See — NaTAA Gambia" },
    { property: "og:description", content: "From the Atlantic coast to the River Gambia and beyond. Come. Experience. Belong." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TtdLanding,
});

function TtdLanding() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Home</Link>
    <div className="directory-intro">
      <p className="section-number">03 / Things to Do</p>
      <div className="directory-title-row"><div><h1>Things to Do & See</h1><p className="directory-lede">Find your next experience, from the Atlantic coast to the River Gambia and beyond.</p></div><div className="collection-count"><strong>{ttdCollections.length}</strong><span>collections</span></div></div>
    </div>
    {ttdSections.map(s => <section key={s.slug} className="ttd-section">
      <h2>{s.label}</h2><p>{s.sub}</p>
      <div className="ttd-thumbs">{ttdCollections.filter(c => c.section === s.slug).map(c => <figure key={c.slug} className="ttd-thumb">
        <Link to="/things-to-do/$collection" params={{ collection: c.slug }} aria-label={`Open ${c.title}`}><img src={c.image} alt={c.title} loading="lazy" width={600} height={600} /><CardLabels label={c.title} /><strong>{c.title}</strong></Link>
        <figcaption>{ttdCredit(c)}</figcaption>
      </figure>)}</div>
    </section>)}
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
