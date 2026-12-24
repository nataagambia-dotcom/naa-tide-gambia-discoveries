import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { CardLabels } from "@/components/tourism/CardLabels";
import { regenerative } from "@/lib/experience";

export const Route = createFileRoute("/experience/regenerative/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Regenerative Experiences | NaTAA Gambia" },
    { name: "description", content: "Restore nature, support local livelihoods and help keep living heritage alive through regenerative experiences in The Gambia." },
    { property: "og:title", content: "Regenerative Experiences — NaTAA Gambia" },
    { property: "og:description", content: "Discover The Gambia. Be part of its positive future." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RegenerativeLanding,
});

function RegenerativeLanding() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/experience" className="editorial-back"><ArrowLeft />All Experience journeys</Link>
    <section className="exp-section exp-section-green">
      <p className="exp-eyebrow">Regenerative Experiences</p>
      <h1>Discover The Gambia. Be part of its positive future.</h1>
      <p className="exp-sub">Restore nature, support local livelihoods and help keep living heritage alive.</p>
      <div className="exp-tiles">{regenerative.map(r => <Link key={r.id} to="/experience/regenerative/$category" params={{ category: r.slug }} className="exp-tile">
        <div className="labelled-media"><ExpFigure photo={r.photo} alt={r.title} /><CardLabels label="Regenerative Tourism" /></div>
        <div><span>{r.number.padStart(2, "0")} · {r.activities.length} ways to take part</span><strong>{r.title}</strong><em>{r.tagline}</em></div>
      </Link>)}</div>
    </section>
  </main></div>;
}
