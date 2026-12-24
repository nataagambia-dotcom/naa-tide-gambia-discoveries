import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import friday from "@/assets/halal/friday_family.jpg.asset.json";
import table from "@/assets/halal/halal_table.jpg.asset.json";
import mosque from "@/assets/halal/mosque_prayer.jpg.asset.json";
import iftar from "@/assets/halal/river_sunset_iftar.jpg.asset.json";
import stay from "@/assets/halal/couple_stay.jpg.asset.json";
import community from "@/assets/halal/halal_community.jpg.asset.json";
import tailor from "@/assets/halal/halal_tailor.jpg.asset.json";
import family from "@/assets/halal/halal_family.jpg.asset.json";
import wellness from "@/assets/halal/halal_wellness.jpg.asset.json";

const intro = "What if your next holiday could bring you closer to your faith while taking you somewhere extraordinary? Discover a country where the call to prayer is part of the landscape, halal dining is rooted in everyday culture, modest dressing feels natural and hospitality comes from the heart. With its predominantly Muslim population, golden Atlantic beaches, rich Islamic traditions and welcoming communities, The Gambia offers a beautiful setting for a Muslim-friendly escape in West Africa.";
const credit = "AI-generated editorial illustration supplied by NaTAA Gambia; not a documentary photograph.";

export const Route = createFileRoute("/halal-travel")({ staticData: { sitemap: true },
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
  { id: "faith", nav: "Faith & hospitality", img: community, alt: "Neighbours greeting each other outside a community mosque", eyebrow: "A nation of faith and hospitality", title: "Islam lives in everyday life", body: [
    "In The Gambia, Islam is not something you discover only inside a mosque. It is reflected in the greetings exchanged on the streets, the generosity of a shared meal, the rhythm of daily prayers and the warmth with which strangers are welcomed.",
    "With more than 90% of the population following Islam, Muslim visitors can find a familiar cultural environment while discovering the extraordinary diversity of West Africa. The country's traditions of coexistence between Muslim and Christian communities add another dimension to its welcoming character."],
    tip: "A simple “Salaam aleikum” opens doors and conversations everywhere you go." },
  { id: "dining", nav: "Halal dining", img: table, alt: "Gambian rice with grilled chicken and dates", eyebrow: "Eat halal, eat Gambian", title: "Let your taste buds discover a new destination", body: [
    "Let your taste buds discover a new destination without leaving your dietary values behind. From freshly grilled Atlantic fish and delicious benachin to rich domoda, chicken yassa, traditional millet dishes and refreshing wonjo and baobab drinks, Gambian cuisine offers an abundance of flavours for Muslim travellers.",
    "Halal eating is deeply familiar within local communities. Explore traditional restaurants, enjoy freshly prepared seafood or experience authentic home cooking with a Gambian family."],
    tip: "International restaurants and hotel kitchens may operate differently, so confirm halal meat sourcing and preparation when dining." },
  { id: "friday", nav: "Friday", img: friday, alt: "Family in festive West African clothing walking to Friday prayer", eyebrow: "When faith meets elegance", title: "Friday in The Gambia", body: [
    "There is something particularly beautiful about Fridays in The Gambia. As the time for Jumu'ah approaches, magnificent boubous, embroidered kaftans, elegant prayer caps and colourful traditional fabrics bring a distinctive beauty to the streets.",
    "Mosques welcome congregations, greetings become moments of connection, and the day offers visitors an opportunity to experience the spiritual and cultural rhythm of Gambian life."],
    tip: "Make Friday part of your holiday. Join congregational prayers, discover traditional tailoring and experience a side of The Gambia that goes far beyond its beaches." },
  { id: "prayer", nav: "Prayer", img: mosque, alt: "Mosque with green dome under a blue sky", eyebrow: "Your journey does not have to interrupt your worship", title: "Pray with ease. Explore with peace of mind.", body: [
    "With mosques found throughout towns, neighbourhoods and rural communities, Muslim travellers can organise their adventures around their daily prayers.",
    "Whether exploring the capital, travelling inland or enjoying a coastal escape, ask your local host or guide about nearby mosques, ablution facilities and Friday prayer arrangements."],
    tip: "Carry a lightweight prayer mat and confirm access to clean water and suitable washroom facilities during longer excursions." },
  { id: "stay", nav: "Where to stay", img: stay, alt: "Smiling Muslim couple beside a historic fort", eyebrow: "Muslim-friendly hotels & private escapes", title: "Wake up to the sound of the Atlantic", body: [
    "Wake up to the sound of the Atlantic, enjoy breakfast beneath the palm trees and retreat to a space where you can relax in comfort. From beachfront accommodation to private villas, self-catering apartments and peaceful riverside lodges, The Gambia offers different ways to personalise your Muslim-friendly holiday.",
    "A holiday designed around your preferences begins with choosing the right place to stay."],
    tip: "Enquire about halal meals, prayer mats, Qibla direction, alcohol-free arrangements, private swimming facilities and Ramadan meal services." },
  { id: "dress", nav: "Dress like a local", img: tailor, alt: "Woman being fitted for an embroidered kaftan in a tailor's workshop", eyebrow: "Take home something more meaningful than a souvenir", title: "Dress like a local", body: [
    "Discover the elegance of West African modest fashion, from beautifully embroidered grand boubous and kaftans to colourful fabrics, flowing dresses and sophisticated headwraps.",
    "Visit local fabric merchants, meet skilled Gambian tailors and commission a traditional outfit made especially for you. Wear it to Friday prayers, a family gathering or simply as a beautiful reminder of your journey."],
    tip: "Order a few days ahead so your tailor has time for a fitting." },
  { id: "family", nav: "Family holidays", img: family, alt: "Muslim family walking on a golden Gambian beach", eyebrow: "Your Muslim-friendly family holiday", title: "Let your family reconnect", body: [
    "Let the children discover nature, let your family reconnect, and give yourself the freedom to enjoy a holiday shaped around your values. Explore golden beaches, peaceful waterways, wildlife, traditional villages and colourful markets.",
    "Choose private excursions, family-oriented accommodation and activities that suit your preferences. For couples and families seeking additional privacy, exclusive-use villas, private boat excursions and personalised travel arrangements can make the experience even more rewarding."],
    tip: "Ask for private boat trips and exclusive-use villas when booking." },
  { id: "wellness", nav: "Wellness", img: wellness, alt: "Quiet reflection on a riverside veranda at dawn", eyebrow: "Reconnect. Relax. Rejuvenate.", title: "Discover relaxation on your own terms", body: [
    "Sometimes the most rewarding journey is the one that restores your sense of balance.",
    "Enjoy peaceful coastal walks, fresh tropical fruits, quiet riverside retreats and moments of spiritual reflection."],
    tip: "Enquire about private wellness treatments and same-gender therapists where these are important to you." },
  { id: "ramadan", nav: "Ramadan & Eid", img: iftar, alt: "Sunset over the river with colourful pirogues", eyebrow: "Its most meaningful moments", title: "Experience Ramadan, Koriteh and Tobaski", body: [
    "Discover the spiritual atmosphere of Ramadan, the generosity of shared iftar meals, the joy of Koriteh and the traditions of Tobaski. Beautiful clothing, family reunions, communal prayers and acts of generosity transform these occasions into unforgettable expressions of faith and belonging.",
    "For Muslim travellers seeking cultural immersion, these celebrations offer an extraordinary opportunity to experience Gambian hospitality."],
    tip: "Dates follow local moon sighting. Arrange suhoor, iftar and transport with your host ahead of time." },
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
        {[...chapters.map(c => [c.id, c.nav]), ["plan", "Plan your trip"]].map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section id="why" className="ht-why">
        <p className="ht-eyebrow">A nation of faith and hospitality</p>
        <h2>Why choose The Gambia for your halal holiday?</h2>
        <p className="ht-why-intro">Eight reasons Muslim travellers feel at home on the Smiling Coast.</p>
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

      <section className="ht-heritage">
        <p className="ht-eyebrow">Faith and discovery</p>
        <h2>Follow the footsteps of Islamic heritage</h2>
        <p>Discover a spiritual heritage shaped by generations of Islamic scholars, religious teachers, traders and communities. Explore mosques, learn about traditional Qur'anic education and discover historic settlements where Islamic scholarship has been passed down through generations.</p>
        <p>Through arranged encounters with imams, scholars and local custodians, your holiday can become a meaningful journey of learning, reflection and spiritual connection.</p>
      </section>

      <section className="ht-heritage">
        <p className="ht-eyebrow">Your trusted travel companion</p>
        <h2>Plan a journey that understands your faith, your family and your preferences</h2>
        <p>NaTAA Gambia can help you discover the country's tourism experiences while making informed choices about halal dining, prayer stops, accommodation and faith-conscious excursions.</p>
        <p>Arrange your requirements with your accommodation provider or local guide before travelling, so you can spend less time worrying about logistics and more time enjoying your holiday.</p>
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
        <h2>Come for the holiday. Stay for the feeling of belonging.</h2>
        <p>Discover a destination where your faith can travel with you, where every greeting carries warmth and where the beauty of West Africa meets the familiarity of Muslim hospitality.</p>
        <p>Your next halal adventure begins in The Gambia.</p>
        <em>Come. Taste. Wear. Experience. Belong.</em>
        <p className="ht-note">Editorial benchmarks: Visit Malaysia, Japan National Tourism Organization and Singapore Muslim Visitor Guide informed the structure, not claims about Gambian facilities. Images are generated illustrations, to be replaced with licensed authentic photographs. Provider facilities and local arrangements have not been independently audited.</p>
      </section>
    </main></div>;
}
