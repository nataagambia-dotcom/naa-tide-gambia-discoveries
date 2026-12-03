import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import friday from "@/assets/halal/friday_family.jpg.asset.json";
import table from "@/assets/halal/halal_table.jpg.asset.json";
import mosque from "@/assets/halal/mosque_prayer.jpg.asset.json";
import iftar from "@/assets/halal/river_sunset_iftar.jpg.asset.json";
import stay from "@/assets/halal/couple_stay.jpg.asset.json";

const intro = "Imagine waking to the gentle call to prayer, spending your afternoon beside the Atlantic Ocean and sharing a freshly prepared Gambian meal. In The Gambia, a predominantly Muslim nation, faith is woven into the everyday. Come for the sunshine, stay for the warmth of the people, and discover a West African holiday that leaves room for what matters to you.";
const credit = "AI-generated editorial illustration supplied by NaTAA Gambia; not a documentary photograph.";

export const Route = createFileRoute("/halal-travel")({
  head: () => ({ meta: [
    { title: "Your Gateway for Halal Travel | NaTAA Gambia" },
    { name: "description", content: "Travel with faith. Discover with confidence. Feel at home in The Gambia — halal dining, prayer, Friday culture, Ramadan and Eid." },
    { property: "og:title", content: "Your Gateway for Halal Travel — NaTAA Gambia" },
    { property: "og:description", content: "Where faith feels at home and every journey begins with a warm welcome." },
  ] }),
  component: HalalPage,
});

const why = ["Halal gastronomy", "Mosques & prayer facilities", "Muslim-friendly stays", "Water & purification", "Family-friendly recreation", "Privacy & wellness", "Faith-conscious travel arrangements", "A welcoming Muslim society"];

type Chapter = { id: string; nav: string; img?: { url: string }; alt: string; eyebrow: string; title: string; body: string[]; tip: string };
const chapters: Chapter[] = [
  { id: "friday", nav: "Friday culture", img: friday, alt: "Family in festive West African clothing walking to Friday prayer", eyebrow: "When faith meets fashion", title: "A Friday worth travelling for", body: [
    "On Friday, the streets take on a different character. Freshly pressed grand boubous, embroidered kaftans and beautifully coordinated headwraps bring colour to the day as worshippers make their way to Jumu’ah. In The Gambia, dressing well for Friday is a cherished expression of respect, faith and personal style.",
    "Make Friday part of your holiday. Visit a local tailor earlier in the week, choose your fabric and commission an outfit of your own. Ask your host about a nearby mosque and its congregational prayer time. Afterwards, enjoy lunch and the unhurried pleasure of exchanging greetings."],
    tip: "Arrange tailoring several days ahead. Ask before photographing worshippers; prayer is not a performance." },
  { id: "dining", nav: "Halal dining", img: table, alt: "Gambian rice with grilled chicken and dates", eyebrow: "A table full of welcome", title: "Eat halal. Eat Gambian.", body: [
    "There is no better introduction to Gambian hospitality than a shared meal. Discover benachin, the richly seasoned one-pot rice dish; domoda, with its comforting groundnut sauce; and supakanja, a hearty okra stew. Fresh grilled fish, wonjo (hibiscus drink) and baobab juice bring their own flavours to the table.",
    "Explore local Muslim-run eateries, ask about the catch of the day and discover the pleasure of eating together. Traditional dishes can be prepared with halal ingredients, but preparation varies."],
    tip: "Ask about meat sourcing, cooking alcohol, stock and shared utensils. A Muslim-owned restaurant is not necessarily formally halal-certified." },
  { id: "prayer", nav: "Prayer", img: mosque, alt: "Mosque with green dome under a blue sky", eyebrow: "Prayer along the way", title: "Make room for what matters", body: [
    "The call to prayer is a familiar sound across much of The Gambia. Community mosques offer a connection to everyday Muslim life, whether you are staying near the coast or travelling inland. A holiday can follow your own rhythm, with time for worship between discoveries.",
    "Ask your accommodation host to identify the nearest mosque, confirm Jumu’ah arrangements and help you establish the qibla. For excursions, discuss prayer stops with your driver before departure."],
    tip: "Bring a lightweight prayer mat. Check local prayer times and women’s prayer and ablution facilities in advance." },
  { id: "stay", nav: "Where to stay", img: stay, alt: "Smiling Muslim couple beside a historic fort", eyebrow: "A holiday that respects your values", title: "Stay your way", body: [
    "Imagine breakfast with your family, a quiet afternoon by the ocean and the freedom to retire to your own space. Choose a stay that suits your preferences, from self-catering apartments and guesthouses to villas and coastal resorts.",
    "For couples and families seeking greater privacy, ask about exclusive-use outdoor areas and pools, screening from neighbouring properties and staff access. Self-catering can offer more control over meals."],
    tip: "Confirm halal meals, alcohol-free room arrangements, prayer mats, qibla and privacy directly before booking. No property is certified by this guide." },
  { id: "ramadan", nav: "Ramadan", img: iftar, alt: "Sunset over the river with colourful pirogues", eyebrow: "From quiet mornings to shared evenings", title: "A journey in the month of Ramadan", body: [
    "Ramadan offers a distinctive way to experience The Gambia. The rhythm of fasting, worship and family life shapes the day. At sunset, dates, water and a nourishing meal mark the breaking of the fast; evening prayers bring communities together.",
    "If invited to share iftar, accept the opportunity to learn about local traditions. Arrange suhoor and iftar with your host, schedule demanding activities during cooler hours and allow time for Tarawih prayers."],
    tip: "Confirm restaurant hours and meal arrangements before travelling. Respect fasting residents and check local moon-sighting announcements." },
];

const plans = [
  { t: "A memorable Friday", d: "Collect your tailored outfit, attend Jumu’ah at a confirmed mosque, enjoy a halal lunch and spend the late afternoon by the coast." },
  { t: "A family escape", d: "Choose a stay with suitable privacy and meal arrangements. Combine beach time and river outings with prayer stops and family dining." },
  { t: "A Ramadan retreat", d: "Arrange suhoor, iftar and nearby evening prayers. Enjoy gentle daytime outings and the warmth of community life after sunset." },
];
const faqs = [
  ["Is every restaurant halal?", "No. Ask about ingredients and preparation, particularly in international restaurants and hotels."],
  ["Can I find a mosque nearby?", "Ask your host or use a mosque locator; confirm access and prayer times locally."],
  ["Can I book an alcohol-free or private stay?", "Request your requirements directly and obtain written confirmation before booking."],
  ["What should I wear?", "Modest clothing is appropriate for mosques and religious communities. Reserve swimwear for suitable beach and pool settings."],
  ["Is English spoken?", "English is the official language. Local greetings and a willingness to learn are warmly appreciated."],
];

function Photo({ img, alt, eager }: { img: { url: string }; alt: string; eager?: boolean }) {
  return <figure className="ht-photo"><img src={img.url} alt={alt} width={1536} height={1024} loading={eager ? "eager" : "lazy"} /><figcaption>{credit}</figcaption></figure>;
}

function HalalPage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="ht-main">
      <section className="ht-hero">
        <div className="ht-hero-copy">
          <p className="ht-crumb"><Link to="/visit">Visit The Gambia</Link> / Halal Travel</p>
          <p className="ht-eyebrow">Faith · Hospitality · Discovery</p>
          <h1>Your Gateway for Halal Travel</h1>
          <p className="ht-lede">Where faith feels at home and every journey begins with a warm welcome.</p>
          <p>{intro}</p>
          <em className="ht-motto">Travel with faith. Discover with confidence. Feel at home in The Gambia.</em>
          <a href="#why" className="ht-cta">Begin the journey <ChevronDown /></a>
        </div>
        <Photo img={friday} alt="Gambian family in festive Friday attire" eager />
      </section>

      <nav className="ht-nav" aria-label="Halal travel chapters">
        {[...chapters.map(c => [c.id, c.nav]), ["eid", "Eid"], ["plan", "Plan your trip"]].map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section id="why" className="ht-why">
        <p className="ht-eyebrow">A nation of faith and hospitality</p>
        <h2>Why choose The Gambia for your halal holiday?</h2>
        <p className="ht-why-intro">With more than 90% of the population following Islam, Muslim visitors find a familiar cultural environment — reflected in the greetings exchanged on the streets, the generosity of a shared meal and the rhythm of daily prayers — while discovering the extraordinary diversity of West Africa.</p>
        <ol>{why.map((w, i) => <li key={w}><span>{String(i + 1).padStart(2, "0")}</span>{w}</li>)}</ol>
      </section>

      {chapters.map((c, i) => <section key={c.id} id={c.id} className={`ht-chapter ${i % 2 ? "ht-flip" : ""}`}>
        {c.img && <Photo img={c.img} alt={c.alt} />}
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">{c.eyebrow}</p>
          <h2>{c.title}</h2>
          {c.body.map(p => <p key={p.slice(0, 20)}>{p}</p>)}
          <aside className="ht-tip"><strong>Good to know</strong>{c.tip}</aside>
        </div>
      </section>)}

      <section id="eid" className="ht-eid">
        <div className="ht-eid-mark"><span>Koriteh</span><span>&amp; Tobaski</span><em>Faith, family and generosity.</em></div>
        <div>
          <p className="ht-eyebrow">Two occasions to remember</p>
          <h2>Celebrate Koriteh and Tobaski</h2>
          <p>Koriteh (Eid al-Fitr) marks the end of Ramadan, while Tobaski (Eid al-Adha) celebrates devotion and sacrifice. New clothes, congregational prayers, family visits, generous meals and greetings make these occasions especially meaningful.</p>
          <p>If your holiday coincides with Eid, arrange your outfit in advance and ask your host about appropriate ways to join the celebrations. A family invitation can offer a personal introduction to Gambian hospitality.</p>
          <aside className="ht-tip"><strong>Good to know</strong>Dates depend on local lunar observations. Arrange transport and meals ahead; private family celebrations require an invitation.</aside>
        </div>
      </section>

      <section className="ht-heritage">
        <p className="ht-eyebrow">Faith and discovery</p>
        <h2>Discover a living Islamic heritage</h2>
        <p>Beyond daily prayers, The Gambia’s Islamic heritage lives in its communities, Qur’anic learning, family traditions and generations of religious scholarship. Ask a knowledgeable local guide to arrange a respectful introduction to a mosque or religious learning community. Conversations with an imam or scholar can offer insight into West African Islamic traditions, subject to their availability and consent.</p>
        <p>Dress modestly, remove shoes where required and seek permission before entering prayer areas or taking photographs. Worship and learning take priority over sightseeing.</p>
      </section>

      <section id="plan" className="ht-plan">
        <p className="ht-eyebrow">Make it your journey</p>
        <h2>Plan a holiday around your faith</h2>
        <div className="ht-plan-grid">{plans.map((p, i) => <article key={p.t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{p.t}</h3><p>{p.d}</p></article>)}</div>
        <p className="ht-note">These are suggested independent travel ideas, not confirmed tours.</p>
        <Link to="/trip-planner" className="ht-cta">Open your Trip Planner <ArrowRight /></Link>
      </section>

      <section className="ht-faq">
        <p className="ht-eyebrow">Before you travel</p>
        <h2>Questions travellers ask</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown /></summary><p>{a}</p></details>)}
      </section>

      <section className="ht-close">
        <h2>Come as a traveller. Feel at home.</h2>
        <p>Let the beauty of The Gambia, the generosity of its people and the familiarity of faith make your next holiday a journey to remember.</p>
        <em>NaTAA Gambia — Come. Experience. Belong.</em>
        <p className="ht-note">Editorial benchmarks: Visit Malaysia, Japan National Tourism Organization and Singapore Muslim Visitor Guide informed the structure, not claims about Gambian facilities. Images are generated illustrations, to be replaced with licensed authentic photographs. Provider facilities and local arrangements have not been independently audited.</p>
      </section>
    </main></div>;
}
