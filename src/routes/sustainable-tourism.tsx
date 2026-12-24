import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ImageCredits } from "@/components/ImageCredits";
import { HomeSustainableChefs } from "@/components/home/HomeSustainableChefs";
import { RtHero, RtPrinciples, RtOtherPaths } from "@/components/responsible/ResponsibleShared";
import { responsibleHeroes, sustainableActions, travelWellPrinciples, ecoDestinations , creditOf } from "@/lib/responsible-travel";

export const Route = createFileRoute("/sustainable-tourism")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Sustainable Travel in The Gambia | NaTAA Gambia" },
    { name: "description", content: "Travel lightly on the Smiling Coast: embrace culture, celebrate community, preserve place, respect wildlife and take care." },
    { property: "og:title", content: "Sustainable Travel in The Gambia" },
    { property: "og:description", content: "How to travel lightly and support local communities in The Gambia." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SustainablePage,
});

function SustainablePage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="rt-main">
      <RtHero photo={responsibleHeroes.sustainable} kicker="Sustainable Travel · Travel lightly" title="Travel that keeps the Smiling Coast smiling" lead="The Gambia's warmth comes from its people and its places. Travel in a way that protects both — and you'll find the welcome grows warmer every day." />
      <section className="rt-section rt-intro">
        <div><p className="rt-kicker">What it means here</p><h2 className="font-display">Every choice travels further</h2>
          <p>In a country where tourism supports fishing villages, craft markets, guides and farmers, how you travel matters. Sustainable tourism in The Gambia means money that stays local, cultures that are honoured rather than staged, and beaches, forests and rivers left as beautiful as you found them.</p>
          <p>NaTAA documents and classifies the country's heritage and nature so that visitors can discover it with respect — and so that every place listed is protected for the next generation.</p></div>
        <img className="rt-intro-photo" src={travelWellPrinciples[1].photo.url} alt={travelWellPrinciples[1].photo.alt} loading="lazy" />
      </section>
      <RtPrinciples />
      <section className="rt-section rt-band" aria-labelledby="st-actions-title">
        <p className="rt-kicker">Simple, powerful choices</p>
        <h2 id="st-actions-title" className="font-display">Six ways to travel lightly</h2>
        <div className="rt-cols rt-cols-3">{sustainableActions.map(a => <article key={a.title}><h3 className="font-display">{a.title}</h3><p>{a.text}</p></article>)}</div>
      </section>
      <section className="rt-section" aria-labelledby="st-places-title">
        <h2 id="st-places-title" className="font-display">Where to start</h2>
        <div className="rt-mini-grid">{ecoDestinations.slice(0, 4).map(d => <Link key={d.key} to="/sites/$siteId" params={{ siteId: d.key }} className="rt-mini"><img src={d.photo.url} alt="" loading="lazy" /><span className="font-display">{d.title}</span></Link>)}</div>
        <Link to="/ecotourism" className="rt-link">See all eco destinations <ArrowRight className="size-4" aria-hidden /></Link>
      </section>
      <HomeSustainableChefs />
      <RtOtherPaths current="sustainable" />
      <div className="rt-section"><ImageCredits entries={[responsibleHeroes.sustainable, ...travelWellPrinciples.map(p => p.photo), ...ecoDestinations.slice(0, 4).map(d => d.photo)].map(creditOf)} /></div>
    </main>
  </div>;
}
