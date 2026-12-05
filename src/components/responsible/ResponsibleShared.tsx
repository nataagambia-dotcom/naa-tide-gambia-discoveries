import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { responsiblePaths, travelWellPrinciples, type RtPhoto } from "@/lib/responsible-travel";

export function RtHero({ photo, kicker, title, lead }: { photo: RtPhoto; kicker: string; title: string; lead: string }) {
  return <header className="rt-hero">
    <img src={photo.url} alt={photo.alt} fetchPriority="high" />
    <div className="rt-hero-copy"><p className="rt-kicker">{kicker}</p><h1 className="font-display">{title}</h1><p>{lead}</p></div>
  </header>;
}

export function RtPrinciples() {
  return <section className="rt-section rt-principles" aria-labelledby="rt-principles-title">
    <p className="rt-kicker">Travel well in The Gambia</p>
    <h2 id="rt-principles-title" className="font-display">Five ways to care for the Smiling Coast</h2>
    <div className="rt-principle-grid">
      {travelWellPrinciples.map((p, i) => <article key={p.title} className="rt-principle">
        <img src={p.photo.url} alt={p.photo.alt} loading="lazy" />
        <div><span className="rt-num">0{i + 1}</span><h3 className="font-display">{p.title}</h3><p>{p.text}</p></div>
      </article>)}
    </div>
  </section>;
}

export function RtOtherPaths({ current }: { current: string }) {
  return <section className="rt-section rt-others" aria-label="More ways to travel responsibly">
    <h2 className="font-display">Keep exploring</h2>
    <div className="rt-path-grid">
      {responsiblePaths.filter(p => p.id !== current).map(p => <Link key={p.id} to={p.to} className="rt-path-card">
        <img src={p.photo.url} alt="" loading="lazy" /><span><strong className="font-display">{p.title}</strong><small>{p.line}</small><em>Discover <ArrowRight className="size-4" aria-hidden /></em></span>
      </Link>)}
    </div>
  </section>;
}
