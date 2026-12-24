import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import benachin from "@/assets/halal/benachin.jpg.asset.json";
import domoda from "@/assets/halal/domoda_yassa.jpg.asset.json";
import fish from "@/assets/halal/grilled_fish.jpg.asset.json";
import drinks from "@/assets/halal/wonjo_baobab.jpg.asset.json";
import iftar from "@/assets/halal/iftar_table.jpg.asset.json";
import cooking from "@/assets/halal/home_cooking.jpg.asset.json";

const credit = "AI-generated illustration for NaTAA Gambia; not a documentary photograph.";

export const Route = createFileRoute("/halal-gastronomy")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Eat Halal, Eat Gambian | Halal Gastronomy | NaTAA Gambia" },
    { name: "description", content: "Let your taste buds discover a new destination without leaving your dietary values behind — benachin, domoda, yassa, grilled Atlantic fish, wonjo and baobab." },
    { property: "og:title", content: "Eat Halal, Eat Gambian — NaTAA Gambia" },
    { property: "og:description", content: "Halal gastronomy on the Smiling Coast of Africa." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HalalFoodPage,
});

function Photo({ img, alt, eager }: { img: { url: string }; alt: string; eager?: boolean }) {
  return <figure className="ht-photo"><img src={img.url} alt={alt} width={1200} height={1100} loading={eager ? "eager" : "lazy"} /><figcaption>{credit}</figcaption></figure>;
}

const dishes = [
  { img: benachin, t: "Benachin", d: "The richly seasoned one-pot rice dish, shared from a single bowl." },
  { img: domoda, t: "Domoda & Chicken Yassa", d: "Comforting groundnut sauce, and chicken in tangy onion and lemon." },
  { img: fish, t: "Grilled Atlantic Fish", d: "Freshly grilled from the morning catch along the coast." },
  { img: drinks, t: "Wonjo & Baobab", d: "Refreshing hibiscus and baobab drinks, served chilled." },
];

function HalalFoodPage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="ht-main">
      <section className="ht-hero">
        <div className="ht-hero-copy">
          <p className="ht-crumb"><Link to="/themes/$theme" params={{ theme: "food-gastronomy" }}>Food &amp; Gastronomy</Link> / Halal Gastronomy</p>
          <p className="ht-eyebrow">Halal Gastronomy · The Smiling Coast</p>
          <h1>Eat Halal, Eat Gambian</h1>
          <p className="ht-lede">Let your taste buds discover a new destination without leaving your dietary values behind.</p>
          <p>From freshly grilled Atlantic fish and delicious benachin to rich domoda, chicken yassa, traditional millet dishes and refreshing wonjo and baobab drinks, Gambian cuisine offers an abundance of flavours for Muslim travellers.</p>
          <a href="#table" className="ht-cta">Come to the table <ChevronDown /></a>
        </div>
        <Photo img={benachin} alt="Family sharing a bowl of benachin with fish and vegetables" eager />
      </section>

      <section id="table" className="ht-why">
        <p className="ht-eyebrow">A Table Full of Welcome</p>
        <h2>Flavours to discover</h2>
        <p className="ht-why-intro">Halal eating is deeply familiar within local communities. Explore traditional restaurants, enjoy freshly prepared seafood or experience authentic home cooking with a Gambian family.</p>
        <div className="rt-places hg-dishes">{dishes.map(x => <article key={x.t}><Photo img={x.img} alt={x.t} /><h3>{x.t}</h3><p>{x.d}</p></article>)}</div>
      </section>

      <section className="ht-chapter">
        <Photo img={cooking} alt="Gambian cook teaching visitors over a wood fire" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">Home Cooking</p>
          <h2>Cook and eat with a Gambian family</h2>
          <p>There is no better introduction to Gambian hospitality than a shared meal. Gather around one bowl, learn how the sauce is built and discover the pleasure of eating together.</p>
          <Link to="/themes/$theme" params={{ theme: "food-gastronomy" }} className="ht-cta">Explore the Food Guide <ArrowRight /></Link>
        </div>
      </section>

      <section className="ht-chapter ht-flip">
        <Photo img={iftar} alt="Family breaking the fast together at sunset" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">Ramadan, Koriteh &amp; Tobaski</p>
          <h2>Taste the generosity of shared iftar</h2>
          <p>Discover the spiritual atmosphere of Ramadan, the generosity of shared iftar meals, the joy of Koriteh and the traditions of Tobaski.</p>
          <aside className="ht-tip"><strong>Good to know</strong>International restaurants and hotel kitchens may operate differently, so confirm halal meat sourcing and preparation when dining.</aside>
        </div>
      </section>

      <section className="ht-close">
        <p className="ht-eyebrow">Your next halal adventure begins in The Gambia</p>
        <h2>Come. Taste. Wear. Experience. Belong.</h2>
        <div className="rt-gap" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/halal-travel" className="ht-cta">Your Gateway for Halal Travel <ArrowRight /></Link>
          <Link to="/trip-planner" className="ht-cta">Plan your trip <ArrowRight /></Link>
        </div>
        <p className="ht-note">NaTAA Gambia does not claim nationwide halal certification. Always confirm with each restaurant or host.</p>
      </section>
    </main></div>;
}
