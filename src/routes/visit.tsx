import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { visit, visitPhoto } from "@/lib/visit";

export const Route = createFileRoute("/visit")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Visit The Gambia | NaTAA Gambia" },
    { name: "description", content: visit.intro },
    { property: "og:title", content: "Visit The Gambia — NaTAA Gambia" },
    { property: "og:description", content: visit.intro },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: VisitPage,
});

const linkText = (text: string) => text.split(/(https?:\/\/[^\s;,]+[^\s;,.])/g).map((part, i) => /^https?:\/\//.test(part) ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a> : part);

function VisitPage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="tourism-main vg-main">
      <header className="vg-landing"><p className="by-label">NaTAA Gambia · 07</p><h1>{visit.title}</h1><h2>{visit.subtitle}</h2><p>{visit.intro}</p><em>Come. Experience. Belong.</em></header>
      <nav className="vg-nav" aria-label="Visit The Gambia sections">{visit.sections.map((s, i) => <a key={s.id} href={`#${s.id}`} className={`vg-tone-${i}`}><span>{String(i + 1).padStart(2, "0")}</span>{s.title}</a>)}</nav>
      {visit.sections.map((s, i) => { const photo = visitPhoto(s.id); return <section key={s.id} id={s.id} className={`vg-section vg-tone-${i}`} aria-labelledby={`${s.id}-title`}>
        <div className="vg-head">
          {photo && <figure><img src={photo.url} alt={photo.alt} width={900} height={560} loading={i < 1 ? "eager" : "lazy"} /><figcaption><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption></figure>}
          <div><span className="vg-num">{String(i + 1).padStart(2, "0")}</span><h2 id={`${s.id}-title`}>{s.title}</h2><p className="vg-tagline">{s.tagline}</p><p>{s.intro}</p>
            {s.id === "s5" && <Link to="/trip-planner" className="vg-cta">Open your Trip Planner<ArrowRight /></Link>}</div>
        </div>
        <div className="vg-cards">{s.cards.map(card => <article key={card.title} className="vg-card"><h3>{card.title}</h3>{card.text && <p>{linkText(card.text)}</p>}{card.tabs.length > 0 && <ul>{card.tabs.map(tab => <li key={tab}>{tab}</li>)}</ul>}</article>)}</div>
      </section>; })}
    </main></div>;
}
