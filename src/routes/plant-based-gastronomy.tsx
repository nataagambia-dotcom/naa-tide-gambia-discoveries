import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import domoda from "@/assets/vegan/veg_domoda.jpg.asset.json";
import benachin from "@/assets/vegan/veg_benachin.jpg.asset.json";
import akara from "@/assets/vegan/akara.jpg.asset.json";
import table from "@/assets/vegan/vegan_table.jpg.asset.json";
import garden from "@/assets/vegan/eco_garden.jpg.asset.json";
import lagoon from "@/assets/vegan/lagoon_veg.jpg.asset.json";

const credit = "AI-generated illustration for NaTAA Gambia; not a documentary photograph.";

export const Route = createFileRoute("/plant-based-gastronomy")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Vegetarian, Vegan & Plant-Based Gastronomy | NaTAA Gambia" },
    { name: "description", content: "Ancestral supergrains, vibrant tropical produce and dedicated plant-based kitchens — a paradise for vegetarian and vegan travellers in The Gambia." },
    { property: "og:title", content: "Vegetarian, Vegan & Plant-Based Gastronomy — NaTAA Gambia" },
    { property: "og:description", content: "Gambian culinary traditions naturally rooted in the earth." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: VeganPage,
});

function Photo({ img, alt, eager }: { img: { url: string }; alt: string; eager?: boolean }) {
  return <figure className="ht-photo"><img src={img.url} alt={alt} width={1200} height={1100} loading={eager ? "eager" : "lazy"} /><figcaption>{credit}</figcaption></figure>;
}

const favourites = [
  { img: domoda, t: "Vegetarian Domoda (Peanut Stew)", d: "A rich, velvety peanut sauce cooked with sweet potatoes, pumpkin, and cassava over a bed of fluffy rice or native Fonio." },
  { img: benachin, t: "Vegetarian Benachin (Jollof Rice)", d: "A fragrant, one-pot seasoned rice slow-cooked in a reduced tomato and scotch bonnet reduction loaded with fresh garden vegetables." },
  { img: akara, t: "Street Food Snacks", d: "Enjoy Akara (crispy, fried black-eyed bean fritters served in warm tapalapa bread) and Wonjo & Baobab Juices (wild-harvested hibiscus and baobab fruit brews)." },
];

type Place = { n: string; loc: string; vibe: string; tryIt: string };
const groups: { title: string; img: { url: string }; alt: string; places: Place[] }[] = [
  { title: "Dedicated 100% Vegan & Health Kitchens", img: table, alt: "Colourful plant-based dishes and sea moss juice", places: [
    { n: "Vibrations Plant-Based Kitchen", loc: "Hendon Court, Kololi / Serrekunda", vibe: "The Gambia’s premier 100% plant-based restaurant. Run with a Caribbean and West African twist, offering a rotating daily menu of fresh whole-food creations.", tryIt: "Zucchini fries with mango dip, fresh avocado salad bowls, house-made pesto pasta, and raw sea moss juices." },
    { n: "Downtown Vegan", loc: "Kololi", vibe: "A modern, 100% vegan dining spot right in the heart of Kololi serving colorful plant-based dishes made with locally sourced ingredients.", tryIt: "Made-to-order fresh tortillas, vegan burgers, and tropical fruit smoothies." },
  ] },
  { title: "Eco-Lodges & Farm-to-Table Restaurants", img: garden, alt: "Organic kitchen garden at a coastal eco lodge", places: [
    { n: "Footsteps Eco Lodge Restaurant", loc: "Gunjur Beach Road", vibe: "A solar-powered eco-haven with an organic kitchen garden on-site.", tryIt: "Tailor-made vegan and vegetarian curries and stews harvested daily from their organic garden plots." },
    { n: "The Hibiscus Restaurant", loc: "Hibiscus House Hotel, Brufut", vibe: "A tranquil garden restaurant that grows its own salad greens and vegetables on an organic farm.", tryIt: "Freshly picked courgette and avocado soups, tofu Caesar salads, and gourmet Gambian-European fusion dishes cooked to order." },
  ] },
  { title: "Coastal & Fine-Dining Options", img: lagoon, alt: "Lagoon-side beach restaurant at sunset with grilled vegetables", places: [
    { n: "Gusto Gambia", loc: "Senegambia Strip", vibe: "A top-rated Italian fine-dining spot catering extensively to plant-based diners.", tryIt: "Wood-fired Pizza Vegetariana, egg-free fresh pastas with rich tomato-basil and aubergine sauces (Pasta alla Norma), and fresh bruschetta." },
    { n: "Calypso Beach Bar & Restaurant", loc: "Bakau Lagoon", vibe: "An open-air beach restaurant set along a protected natural lagoon.", tryIt: "Custom vegetarian groundnut stews, grilled vegetable platters, and wild Baobab or Wonjo fruit cocktails." },
  ] },
];

function VeganPage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="ht-main vg-page">
      <section className="ht-hero">
        <div className="ht-hero-copy">
          <p className="ht-crumb"><Link to="/themes/$theme" params={{ theme: "food-gastronomy" }}>Food &amp; Gastronomy</Link> / <Link to="/things-to-do/$collection" params={{ collection: "dine" }}>Dine</Link> / Plant-Based</p>
          <p className="ht-eyebrow">Vegetarian · Vegan · Plant-Based</p>
          <h1>Vegetarian, Vegan &amp; Plant-Based Gastronomy</h1>
          <p className="ht-lede">Discover how Gambian culinary traditions are naturally rooted in the earth—where ancestral supergrains, vibrant tropical produce, and dedicated plant-based kitchens offer a paradise for vegetarian and vegan travelers.</p>
          <a href="#heritage" className="ht-cta">Start tasting <ChevronDown /></a>
        </div>
        <Photo img={domoda} alt="Vegetarian domoda with sweet potato and pumpkin over fonio" eager />
      </section>

      <section id="heritage" className="ht-why">
        <p className="ht-eyebrow">A · Ancestral Plant-Forward Heritage &amp; Native Superfoods</p>
        <h2>Naturally vegan favourites</h2>
        <p className="ht-why-intro"><strong>What local cooks &amp; chefs are doing:</strong> Long before modern diet trends, traditional West African cooking relied heavily on plant-forward staples, wild-harvested botanicals, and climate-resilient supergrains.</p>
        <div className="rt-places">{favourites.map(f => <article key={f.t}><Photo img={f.img} alt={f.t} /><h3>{f.t}</h3><p>{f.d}</p></article>)}</div>
      </section>

      <section id="where" className="ht-why">
        <p className="ht-eyebrow">B · Where Travelers Can Dine &amp; Acquire Plant-Based Meals</p>
        <h2>Plant-based kitchens across the coast</h2><p className="ht-why-intro">From NaTAA’s supplied dining research. Confirm current menus and vegan preparation directly with each venue. The illustrations show dining styles, not these individual restaurants.</p>
      </section>
      {groups.map((g, i) => <section key={g.title} className={i % 2 ? "ht-chapter ht-flip" : "ht-chapter"}>
        <Photo img={g.img} alt={g.alt} />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">{i + 1} · {g.title}</p>
          {g.places.map(p => <div key={p.n} className="vg-place">
            <h3>{p.n}</h3>
            <p className="vg-loc"><MapPin aria-hidden="true" />{p.loc}</p>
            <p><strong>The Vibe:</strong> {p.vibe}</p>
            <p><strong>What to Try:</strong> {p.tryIt}</p>
          </div>)}
        </div>
      </section>)}

      <section className="ht-close">
        <p className="ht-eyebrow">Vegan &amp; Vegetarian Traveler Tips</p>
        <h2>Order like a local</h2>
        <p><strong>Ordering Pro-Tip:</strong> When ordering traditional dishes at local eateries, simply request "Vegetable-only" or "No fish / No meat" (In Wolof: "Amul yapp, amul jjen").</p>
        <p><strong>Confirm ingredients:</strong> Many dishes use peanut or vegetable oil, but ask about fish, meat stock, dairy, eggs and shared utensils. Vegetarian does not always mean vegan, and halal sourcing should be confirmed separately.</p>
        <div className="rt-gap vg-actions">
          <Link to="/map" className="ht-cta">Explore the Tourism Map <ArrowRight /></Link>
          <Link to="/halal-gastronomy" className="ht-cta">Halal Gastronomy <ArrowRight /></Link>
        </div>
        <p className="ht-note">Menus and opening hours change; confirm with each restaurant before visiting. Plant-based recipes coming soon.</p>
      </section>
    </main></div>;
}
