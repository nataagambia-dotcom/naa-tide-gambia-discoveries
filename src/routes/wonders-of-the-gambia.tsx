import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { CardLabels } from "@/components/tourism/CardLabels";
import { signatureCollections, signaturePhoto } from "@/lib/signature-heritage";

export const Route = createFileRoute("/wonders-of-the-gambia")({
  head: () => ({
    meta: [
      { title: "Wonders of The Gambia | NaTAA Gambia" },
      { name: "description", content: "Explore The Gambia’s ancient stone circles and majestic baobabs through NaTAA’s growing collections of remarkable heritage." },
      { property: "og:title", content: "Wonders of The Gambia | NaTAA Gambia" },
      { property: "og:description", content: "Ancient stones. Living giants. Discover the stories and places that make The Gambia extraordinary." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WondersPage,
});

function WondersPage() {
  return <div className="signature-page">
    <SiteHeader />
    <main>
      <header className="bg-brand-navy text-primary-foreground px-6 py-14 md:px-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="text-sm text-gold-light">Home / Explore The Gambia</Link>
          <p className="mt-8 mb-3 text-sm font-semibold text-gold-light">Ancient stones. Living giants.</p>
          <h1 className="font-display text-4xl md:text-6xl leading-tight">Wonders of The Gambia</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed">Journeys through time, written in stone and rooted in the landscape. Discover extraordinary places and the stories that connect them to generations of Gambian life.</p>
        </div>
      </header>
      <section className="signature-collection mx-auto max-w-7xl" aria-label="Explore the wonders collections">
        <div className="signature-section-heading">
          <p className="signature-eyebrow">Remarkable heritage</p>
          <h2>Two collections. Countless stories.</h2>
          <p>Follow the ancient stone circles or meet the majestic baobabs — a growing home for The Gambia’s enduring landmarks.</p>
        </div>
        <div className="signature-card-grid">
          {signatureCollections.map(collection => {
            const photo = signaturePhoto(collection.heroPhoto);
            return <article key={collection.slug} className={`signature-card signature-${collection.theme}`}>
              <div className="signature-card-media">
                <figure className="signature-photo">
                  <Link to={collection.path} aria-label={`Open ${collection.title}`}><img src={photo.url} alt={photo.alt} width={1280} height={850} loading="lazy" /></Link>
                  <figcaption>{collection.theme === "tree" && <strong>Gambian baobab · Collection image. </strong>}<a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption>
                </figure>
                <CardLabels label={collection.theme === "tree" ? "Nature & Wildlife" : "Heritage & Culture"} />
              </div>
              <div className="signature-card-body">
                <h3>{collection.title}</h3>
                <p className="mt-4">{collection.tagline}</p>
                <Button asChild variant="ghost" className="signature-text-link"><Link to={collection.path}>Explore the collection <ArrowRight aria-hidden="true" /></Link></Button>
              </div>
            </article>;
          })}
        </div>
      </section>
    </main>
  </div>;
}