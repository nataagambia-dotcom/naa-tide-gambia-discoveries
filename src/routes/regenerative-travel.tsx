import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ImageCredits } from "@/components/ImageCredits";
import { RtHero, RtPrinciples, RtOtherPaths } from "@/components/responsible/ResponsibleShared";
import { responsibleHeroes, travelWellPrinciples, creditOf } from "@/lib/responsible-travel";
import experience from "@/data/experience.json";

export const Route = createFileRoute("/regenerative-travel")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Regenerative Travel in The Gambia | NaTAA Gambia" },
    { name: "description", content: "Travel that gives back: plant mangroves, support women's enterprises, cook with villagers and help keep Gambian culture alive." },
    { property: "og:title", content: "Regenerative Travel in The Gambia" },
    { property: "og:description", content: "Leave The Gambia better than you found it." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RegenPage,
});

function RegenPage() {
  const items = experience.regenerative;
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="rt-main">
      <RtHero photo={responsibleHeroes.regenerative} kicker="Regenerative Travel · Travel that gives back" title="Leave it better than you found it" lead="Sustainable travel does no harm. Regenerative travel does good — restoring mangroves, strengthening livelihoods and keeping living culture alive, one visit at a time." />
      <section className="rt-section rt-intro">
        <div><p className="rt-kicker">Your visit can make a difference</p><h2 className="font-display">From visitor to contributor</h2>
          <p>Across The Gambia, communities are replanting mangroves, reviving traditional crafts, growing food the old way and welcoming travellers to take part. Join them for a morning or a month: every experience below is designed so that your time and spending flow back into nature and the families who care for it.</p></div>
        <ul className="rt-facts">
          <li><strong className="font-display">{items.length}</strong><span>ways to give back</span></li>
          <li><strong className="font-display">{items.reduce((n, c) => n + c.activities.length, 0)}</strong><span>hands-on activities</span></li>
        </ul>
      </section>
      <section className="rt-section" aria-labelledby="rg-cats-title">
        <h2 id="rg-cats-title" className="font-display">Choose how you give back</h2>
        <div className="rt-cat-grid">{items.map(c => <Link key={c.slug} to="/experience/regenerative/$category" params={{ category: c.slug }} className="rt-cat">
          <img src={c.photo.url} alt="" loading="lazy" /><div><h3 className="font-display">{c.title}</h3><p>{c.tagline}</p><span className="rt-link">Get involved <ArrowRight className="size-4" aria-hidden /></span></div>
        </Link>)}</div>
      </section>
      <RtPrinciples />
      <RtOtherPaths current="regenerative" />
      <div className="rt-section"><ImageCredits entries={[
        { label: responsibleHeroes.regenerative.alt, credit: responsibleHeroes.regenerative.credit },
        ...items.map(c => ({ label: c.title, credit: `${c.photo.artist} (${c.photo.license})`, source: c.photo.page })),
        ...travelWellPrinciples.map(p => creditOf(p.photo)),
      ]} /></div>
    </main>
  </div>;
}
