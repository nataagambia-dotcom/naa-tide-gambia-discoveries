import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { beyondCollections, beyondCover, beyondItemCount } from "@/lib/beyond";

export const Route = createFileRoute("/beyond/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Gambia Beyond — Hidden Gems, Uncharted Routes & Nearby Escapes | NaTAA Gambia" },
    { name: "description", content: "Go further. Discover the places, seasons and stories that lie past the usual routes." },
    { property: "og:title", content: "Gambia Beyond — NaTAA Gambia" },
    { property: "og:description", content: "Hidden Gems, Gambia Uncharted, Dark Tourism, Green Season Tourism and Nearby Escapes." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BeyondIndex,
});

function BeyondIndex() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <header className="by-hero by-hero-index"><div className="by-hero-text">
      <p>Tab 05 · Gambia Beyond</p><h1>Gambia Beyond</h1>
      <span>Go further. Discover the places, seasons and stories that lie past the usual routes.</span>
      <em>{beyondCollections.length} journeys · {beyondItemCount} places and experiences</em>
    </div></header>
    <main className="tourism-main">
      <div className="by-collections">{beyondCollections.map((c, i) => { const p = beyondCover(c); return <article key={c.slug} className={`by-col by-tone-${i}`}>
        <Link to="/beyond/$collection" params={{ collection: c.slug }} className="by-col-link">
          <div className="by-col-photo">{p && <img src={p.url} alt={p.alt || c.title} loading={i < 2 ? "eager" : "lazy"} width={800} height={600} onError={event => { if (p.originalUrl && event.currentTarget.src !== p.originalUrl) event.currentTarget.src = p.originalUrl; }} />}<CardLabels label={c.title} /></div>
          <div className="by-col-body"><h2>{c.title}</h2><em>{c.subtitle}</em><p>{c.line}</p><strong>{c.items.length} to discover <ArrowRight /></strong></div>
        </Link>
        {p && <small className="by-credit"><a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a></small>}
      </article>; })}</div>
    </main></div>;
}
