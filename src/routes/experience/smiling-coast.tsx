import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { months } from "@/lib/experience";

export const Route = createFileRoute("/experience/smiling-coast")({
  head: () => ({ meta: [
    { title: "The Smiling Coast Experience | NaTAA Gambia" },
    { name: "description", content: "Twelve months of festivals, living traditions, migratory wildlife, river expeditions and coastal retreats across The Gambia." },
  ] }),
  component: SmilingCoast,
});

const pillars = [
  ["The Warmth of Our People", "Hospitality is part of everyday Gambian life. From open doors and shared conversations to three unhurried rounds of Attaya or a communal plate of Domoda, human connection is at the heart of the experience."],
  ["The River That Shapes Our Heritage", "The River Gambia is the country’s defining geographical and cultural lifeline. Its winding waterways connect mangrove creeks, stone circles, historic trading towns, and centuries of shared history."],
  ["Peace, Belonging & Open Arms", "The Gambia’s welcoming spirit is reflected in its diverse communities, peaceful coexistence, and the immediate sense of belonging that visitors encounter from coastal villages to upriver towns."],
];

function SmilingCoast() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/experience" className="editorial-back"><ArrowLeft />Experience The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">National Signature · The Gambia</p>
      <h1>The Smiling Coast Experience</h1>
      <p className="directory-lede">Discover the living spirit of The Gambia—shaped by the gentle curve of the River Gambia, centuries of peaceful coexistence, and the everyday generosity of communities from the Atlantic shore to the Upper River.</p>
    </div>
    <section className="exp-story">
      <p className="exp-eyebrow">Our national identity</p>
      <blockquote>“Look at a map of West Africa, and you will see the River Gambia tracing a gentle curve through the land, like an open smile across the continent.”</blockquote>
      <p>Yet the true smile of The Gambia is not drawn on a map. It is lived.</p>
      <p>It is found in the warmth of a neighbour’s greeting, a mother’s invitation to share Attaya tea, the generosity of a shared meal, and the effortless connections between people. It is woven into the social fabric of communities that have welcomed the world for generations without losing their identity.</p>
      <p>The Smiling Coast is more than a slogan; it is our national signature—an expression of a way of life. Its meaning comes alive through three defining characteristics that shape every journey across the country.</p>
      <h2 className="ttd-h2">What Makes the Smile Real</h2>
      <div className="exp-pillars">{pillars.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      <blockquote>“The smile is our national signature: a reflection of a people whose doors, hearts and arms remain open to the world.”</blockquote>
    </section>
    <h2 className="ttd-h2" id="calendar">A Year on the Smiling Coast</h2>
    <p className="exp-sub">Explore twelve months of festivals, living traditions, migratory wildlife, river expeditions, and coastal retreats across The Gambia. Dates are not confirmed yet — check with organisers before travelling.</p>
    <nav className="ttd-filters" aria-label="Months">{months.map(m => <a key={m.num} href={`#m${m.num}`} className="ttd-filter">{m.short}</a>)}</nav>
    {months.map(m => <section key={m.num} id={`m${m.num}`} className="exp-month">
      <header><span>{m.num}</span><div><h3>{m.headline}</h3><p>{m.theme} · {m.season}</p></div></header>
      <p>{m.summary}</p>
      <div className="exp-month-strip">{m.items.map(it => <div key={it.title} className="exp-month-item"><ExpFigure photo={it.photo} alt={it.title} /><strong>{it.title}</strong><span>{it.place}</span></div>)}</div>
    </section>)}
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
