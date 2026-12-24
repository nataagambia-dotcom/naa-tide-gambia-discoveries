import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { collectionCover, expCollections, months, regenerative, traditional } from "@/lib/experience";

export const Route = createFileRoute("/experience/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Experience The Gambia | NaTAA Gambia" },
    { name: "description", content: "Three journeys into The Gambia: traditional and cultural experiences, regenerative tourism and the Smiling Coast." },
    { property: "og:title", content: "Experience The Gambia — NaTAA Gambia" },
    { property: "og:description", content: "Three distinct journeys into the country's living traditions, regenerative possibilities and the warmth of the Smiling Coast." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ExperienceLanding,
});

function ExperienceLanding() {
  const coastCover = months[0]?.items[0]?.photo ?? null;
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Home</Link>
    <div className="directory-intro">
      <p className="section-number">04 / Experience The Gambia</p>
      <div className="directory-title-row"><div><h1>Experience The Gambia</h1><p className="directory-lede">Three distinct journeys into the country's living traditions, regenerative possibilities and the warmth of the Smiling Coast.</p></div><div className="collection-count"><strong>{traditional.length}</strong><span>experiences</span></div></div>
    </div>

    <section className="exp-section" id="traditional">
      <p className="exp-eyebrow">01 · Traditional & Cultural Experiences</p>
      <h2>Experience living Gambian culture</h2>
      <p className="exp-sub">{traditional.length} experiences across nine collections. Choose a collection, then an experience for its story, four chapters and photos.</p>
      <div className="exp-tiles">{expCollections.map(c => <Link key={c.code} to="/experience/traditional/$collection" params={{ collection: c.code.toLowerCase() }} className="exp-tile">
        <div className="labelled-media"><ExpFigure photo={collectionCover(c.code)} alt={c.name} /><CardLabels label={c.name} /></div>
        <div><span>Collection {c.code} · {c.count} experiences</span><strong>{c.name}</strong></div>
      </Link>)}</div>
    </section>

    <section className="exp-section exp-section-green" id="regenerative">
      <p className="exp-eyebrow">02 · Regenerative Tourism Experiences</p>
      <h2>Discover The Gambia. Be part of its positive future.</h2>
      <p className="exp-sub">Restore nature, support local livelihoods and help keep living heritage alive.</p>
      <div className="exp-tiles">{regenerative.map(r => <Link key={r.id} to="/experience/regenerative/$category" params={{ category: r.slug }} className="exp-tile">
        <div className="labelled-media"><ExpFigure photo={r.photo} alt={r.title} /><CardLabels label="Regenerative Tourism" /></div>
        <div><span>{r.number.padStart(2, "0")} · {r.activities.length} ways to take part</span><strong>{r.title}</strong><em>{r.tagline}</em></div>
      </Link>)}</div>
    </section>

    <section className="exp-section exp-section-gold" id="smiling-coast">
      <p className="exp-eyebrow">03 · Smiling Coast Experience</p>
      <div className="exp-coast">
        <ExpFigure photo={coastCover} alt="The Smiling Coast" />
        <div><h2>Smiling Coast Experience</h2>
          <p>Discover the living spirit of The Gambia—shaped by the gentle curve of the River Gambia, centuries of peaceful coexistence, and the everyday generosity of communities from the Atlantic shore to the Upper River.</p>
          <Link to="/experience/smiling-coast" className="exp-cta">Explore the 12-month calendar <ArrowRight /></Link></div>
      </div>
    </section>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
