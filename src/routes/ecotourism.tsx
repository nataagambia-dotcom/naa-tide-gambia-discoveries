import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Leaf, Award } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ImageCredits } from "@/components/ImageCredits";
import { RtHero, RtPrinciples, RtOtherPaths } from "@/components/responsible/ResponsibleShared";
import { ecoDestinations, responsibleHeroes, travelWellPrinciples , creditOf } from "@/lib/responsible-travel";

export const Route = createFileRoute("/ecotourism")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Eco Travel in The Gambia — Top 10 Eco Destinations | NaTAA Gambia" },
    { name: "description", content: "Mangrove creeks, chimpanzee islands, gallery forests and 600+ bird species: the top ten places to experience ecotourism in The Gambia." },
    { property: "og:title", content: "The Gambia's Top 10 Eco Travel Destinations" },
    { property: "og:description", content: "Wild rivers, forests and wetlands — and how The Gambia protects them." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EcoPage,
});

const facts = [
  { n: "600+", l: "bird species recorded" },
  { n: "1", l: "great river shaping the nation" },
];

const flagship = ecoDestinations.find(d => "flagship" in d);

function EcoPage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="rt-main">
      <RtHero photo={responsibleHeroes.eco} kicker="Eco Travel · Activities that connect you to nature" title="The Gambia's wild heart" lead="A whole country shaped by one great river. Within a day you can drift through mangroves at sunrise, walk a forest full of monkeys and watch the sun set over a wetland humming with birds." />
      <section className="rt-section rt-intro">
        <div><p className="rt-kicker">Why The Gambia</p><h2 className="font-display">Small country. Extraordinary nature.</h2>
          <p>The Gambia is a ribbon of land wrapped around the River Gambia, and that river makes it one of Africa's richest places for nature lovers. Tidal mangroves give way to savanna woodland, palm-fringed creeks — the <em>bolongs</em> — and coastal lagoons. Distances are short, guides are passionate, and community-run camps mean your visit helps the people who protect these places.</p></div>
        <ul className="rt-facts">{facts.map(f => <li key={f.l}><strong className="font-display">{f.n}</strong><span>{f.l}</span></li>)}</ul>
      </section>
      {flagship ? <section className="rt-section rt-flagship-band" aria-labelledby="eco-flagship-title">
        <div className="rt-flagship-card">
          <img src={flagship.photo.url} alt={flagship.photo.alt} loading="lazy" />
          <div className="rt-flagship-copy">
            <p className="rt-flagship-tag"><Award className="size-4" aria-hidden />NaTAA Flagship</p>
            <h2 id="eco-flagship-title" className="font-display">{flagship.title}</h2>
            <p>{flagship.flagship}</p>
            <Link to="/sites/$siteId" params={{ siteId: flagship.key }} className="rt-link">Explore {flagship.title} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </section> : null}
      <section className="rt-section" aria-labelledby="eco-top-title">
        <p className="rt-kicker">Top {ecoDestinations.length}</p>
        <h2 id="eco-top-title" className="font-display">The Gambia's ecotourism destinations</h2>
        <ol className="rt-dest-list">
          {ecoDestinations.map((d, i) => <li key={d.key} className={`rt-dest ${i % 2 ? "is-flipped" : ""}`}>
            <div className="rt-dest-media"><img src={d.photo.url} alt={d.photo.alt} loading={i < 2 ? "eager" : "lazy"} /><span className="rt-rank font-display">{String(d.rank).padStart(2, "0")}</span></div>
            <div className="rt-dest-copy">
              {"flagship" in d ? <p className="rt-flagship"><Award className="size-4" aria-hidden />NaTAA Flagship</p> : null}
              <p className="rt-region"><MapPin className="size-4" aria-hidden />{d.region}</p>
              <h3 className="font-display">{d.title}</h3>
              <p>{d.why}</p>
              <p className="rt-doing"><Leaf className="size-4" aria-hidden /><span>{d.doing}</span></p>
              <Link to="/sites/$siteId" params={{ siteId: d.key }} className="rt-link">Explore this place <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </li>)}
        </ol>
      </section>
      <section className="rt-section rt-band" aria-labelledby="eco-doing-title">
        <p className="rt-kicker">Protecting what makes us special</p>
        <h2 id="eco-doing-title" className="font-display">What The Gambia is doing</h2>
        <div className="rt-cols">
          <article><h3 className="font-display">Protected areas</h3><p>National parks, reserves and wetlands — from Abuko to the River Gambia National Park — protect forests, rivers and the wildlife within them.</p></article>
          <article><h3 className="font-display">Wetlands of the world</h3><p>Bao Bolong and the Tanbi wetlands are recognised under the Ramsar Convention as wetlands of international importance.</p></article>
          <article><h3 className="font-display">Community eco-camps</h3><p>Village-run lodges and forest camps share tourism income with the communities who guard the land around them.</p></article>
          <article><h3 className="font-display">Mangrove restoration</h3><p>Communities replant mangroves along the river and coast, defending shorelines, fish nurseries and oyster harvests.</p></article>
        </div>
      </section>
      <RtPrinciples />
      <RtOtherPaths current="eco" />
      <div className="rt-section"><ImageCredits entries={[responsibleHeroes.eco, ...ecoDestinations.map(d => d.photo), ...travelWellPrinciples.map(p => p.photo)].map(creditOf)} /></div>
    </main>
  </div>;
}
