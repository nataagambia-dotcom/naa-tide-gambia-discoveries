import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import heroes from "@/data/town-heroes.json";

type Hero = { src: string; credit: string; source?: string; alt: string };
const h = heroes as Record<string, Hero>;

export const Route = createFileRoute("/retire-in-the-gambia")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Retire in The Gambia | NaTAA Gambia" },
    { name: "description", content: "A New Chapter Begins in the Smiling Coast. Sunshine, English-speaking surroundings, welcoming communities and a relaxed pace of life." },
    { property: "og:title", content: "Retire in The Gambia — Gambia for Life" },
    { property: "og:description", content: "Come for a holiday. Stay for the life." },
  ] }),
  component: RetirePage,
});

function Photo({ k, eager }: { k: string; eager?: boolean }) {
  const p = h[k]!;
  return <figure className="ht-photo"><img src={p.src} alt={p.alt} width={1200} height={800} loading={eager ? "eager" : "lazy"} /><figcaption>{p.source ? <a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a> : p.credit}</figcaption></figure>;
}

const pillars = [
  { id: "why", t: "Why Retire in The Gambia?", d: "Sunshine, welcoming communities, English-speaking surroundings and a more relaxed pace of life.", c: "Discover the Benefits" },
  { id: "live", t: "Find Your New Home", d: "Explore coastal residences, peaceful villages, apartments and long-term rental opportunities.", c: "Explore Places to Live" },
  { id: "invest", t: "Retire & Invest", d: "Discover opportunities to contribute your experience, develop a business or support local enterprises.", c: "Explore Opportunities" },
  { id: "active", t: "An Active Retirement", d: "Birdwatching, golf, fishing, nature walks, cultural experiences and meaningful community connections.", c: "Discover Your Lifestyle" },
  { id: "move", t: "Make The Move", d: "Understand residency, immigration, healthcare, accommodation and the practical steps towards relocation.", c: "Plan Your Retirement" },
];
const benefits = ["Tropical climate and sunshine", "English as the official language", "Beautiful Atlantic beaches", "Welcoming local communities", "A peaceful environment", "Affordable property and renting", "An affordable lifestyle compared to Europe and North America", "International and expatriate communities", "Rich cultural and recreational experiences", "Opportunities to remain socially active", "Close to international airports — Dakar’s Blaise Diagne is about 45 minutes by plane"];
const places = [
  { k: "fajara", t: "Fajara & Bakau", d: "Established residential communities, coastal surroundings and access to urban amenities." },
  { k: "kololi", t: "Kololi & Senegambia", d: "Restaurants, entertainment, tourism services and an active international social environment." },
  { k: "brufut", t: "Bijilo & Brufut", d: "Residential neighbourhoods with access to the Atlantic coast." },
  { k: "sanyang", t: "Tujereng & Sanyang", d: "A quieter coastal lifestyle away from the busiest tourism areas." },
  { k: "kartong", t: "Gunjur & Kartong", d: "Nature, rural communities, coastal landscapes and village life." },
  { k: "janjanbureh", t: "Upcountry Living", d: "Discover a different pace of life in historic riverside towns and rural communities." },
];
const health = ["Public and private healthcare facilities", "Health insurance", "Pharmacies and prescription medication availability", "Emergency medical services", "Specialist treatment availability", "Medical evacuation insurance", "Fitness, wellness and recreational activities"];
const faqs = ["Is there a retirement visa?", "How do I extend my stay?", "Can foreigners buy or rent property?", "How do I transfer my pension?", "What healthcare is available?", "What does a month cost?"];

function RetirePage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="ht-main">
      <section className="ht-hero">
        <div className="ht-hero-copy">
          <p className="ht-crumb"><Link to="/visit">Visit The Gambia</Link> / Retire in The Gambia</p>
          <p className="ht-eyebrow">Gambia for Life · Visit. Stay. Retire. Belong.</p>
          <h1>Live &amp; Belong in The Gambia</h1>
          <p className="ht-lede">Come for a holiday. Stay for the life.</p>
          <p>The Gambia is more than a holiday destination. Many visitors fall in love with the Smiling Coast and choose to stay longer — whether for retirement, remote work, family, or investment.</p>
          <a href="#intro" className="ht-cta">A new chapter begins <ChevronDown /></a>
        </div>
        <Photo k="kuntaur" eager />
      </section>

      <nav className="ht-nav" aria-label="Retirement chapters">
        {[["why", "Why retire here"], ["winter", "Escape the winter"], ["live", "Where to live"], ["cost", "Cost of living"], ["nomads", "Nomads & couples"], ["invest", "Retire & invest"], ["health", "Healthcare"], ["move", "Residency"], ["stories", "Stories"], ["faq", "FAQ"]].map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
      </nav>

      <section id="intro" className="ht-why">
        <p className="ht-eyebrow">Retire in The Gambia</p>
        <h2>A New Chapter Begins in the Smiling Coast.</h2>
        <p className="ht-why-intro"><strong>Discover a different pace of life.</strong> Retirement is not the end of a journey. It is the beginning of another — an opportunity to live differently, discover new places and enjoy the freedom to decide how you spend your days.</p>
        <p className="ht-why-intro">Imagine waking up to the sound of the Atlantic Ocean, spending your mornings beneath tropical sunshine, exploring colourful local markets and becoming part of a community where hospitality is a way of life. With its warm climate, English-speaking environment, rich cultural heritage, coastal landscapes and welcoming communities, The Gambia offers an appealing alternative for those considering retirement abroad.</p>
        <p className="ht-why-intro">Whether you are looking for a permanent home, a seasonal escape from colder winters or an extended stay to explore a different way of life, discover what the Smiling Coast could offer your next chapter.</p>
        <h3 className="rt-sub">Who this is for</h3>
        <ol>{["Retirees looking for a peaceful, affordable, sunny home", "Diaspora Gambians returning or investing", "Long-stay visitors, digital nomads and remote workers", "Young couples looking for affordable housing", "People seeking a slower, warmer way of life"].map((w, i) => <li key={w}><span>{String(i + 1).padStart(2, "0")}</span>{w}</li>)}</ol>
        <div className="ht-plan-grid rt-pillars">{pillars.map(p => <a key={p.id} href={`#${p.id}`}><h3>{p.t}</h3><p>{p.d}</p><b>{p.c} →</b></a>)}</div>
      </section>

      <section id="why" className="ht-chapter">
        <Photo k="kotu" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">1 · Why Retire in The Gambia?</p>
          <h2>More sunshine. More freedom. More time for yourself.</h2>
          <p>The Gambia offers a combination of natural beauty, cultural diversity and a relaxed lifestyle that may appeal to people looking for a different retirement experience.</p>
          <ul className="rt-list">{benefits.map(b => <li key={b}>{b}</li>)}</ul>
        </div>
      </section>

      <section id="winter" className="ht-chapter ht-flip">
        <Photo k="senegambia" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">2 · Escape the Winter</p>
          <h2>When winter arrives at home, your summer can continue here.</h2>
          <p>Not everyone considering retirement abroad wants to relocate permanently. The Gambia can also appeal to seasonal residents who prefer to spend several months in a warmer destination before returning home.</p>
          <p>Explore long-stay accommodation, self-catering apartments, holiday residences and local experiences while enjoying the country's dry-season sunshine.</p>
          <Link to="/top-picks" className="ht-cta">Discover Long-Stay Opportunities <ArrowRight /></Link>
        </div>
      </section>

      <section id="live" className="ht-why">
        <p className="ht-eyebrow">3 · Where to Live in The Gambia</p>
        <h2>Find your community</h2>
        <p className="ht-why-intro">Explore different communities according to your preferred lifestyle, accommodation needs and proximity to essential services.</p>
        <div className="rt-places">{places.map(p => <article key={p.t}><Photo k={p.k} /><h3>{p.t}</h3><p>{p.d}</p></article>)}</div>
      </section>

      <section id="cost" className="ht-chapter">
        <Photo k="serrekunda" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">4 · Cost of Living</p>
          <h2>Plan a retirement that suits your lifestyle.</h2>
          <p>Affordable property, renting and everyday living — compared to Europe and North America — are among the reasons many choose The Gambia. Practical, regularly updated information will cover accommodation, groceries, local transport, utilities, healthcare, domestic services, internet connectivity and leisure activities.</p>
          <aside className="ht-tip"><strong>Coming soon</strong>An interactive retirement budget calculator to estimate your monthly expenses.</aside>
        </div>
      </section>

      <section id="nomads" className="ht-why">
        <p className="ht-eyebrow">Digital Nomads &amp; Young Couples</p>
        <h2>Work, live and start out on the Smiling Coast</h2>
        <p className="ht-why-intro"><strong>Digital nomads are welcome.</strong> Bring your laptop, swap winter for sunshine and work from a country where the beach is never far away — then spend your evenings by the Atlantic or exploring local markets and music.</p>
        <p className="ht-why-intro"><strong>Young couples looking for affordable housing</strong> will find that in The Gambia you are rarely more than about 10 minutes from a beach, from almost every corner of the coast. Buying property is relatively affordable compared to many other destinations, whether close to the beach or in the quieter inland areas.</p>
        <p className="ht-why-intro">NaTAA Gambia can connect you with reliable housing and real estate agencies offering tailored services — from long-term rentals to finding your first home.</p>
        <aside className="ht-tip"><strong>Good to know</strong>Property purchases and long stays are subject to Gambian regulations. Always carry out independent checks before signing.</aside>
        <Link to="/top-picks" className="ht-cta rt-gap">Find housing &amp; local services <ArrowRight /></Link>
      </section>

      <section id="invest" className="ht-chapter ht-flip">
        <Photo k="farafenni" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">5 · Retire &amp; Invest</p>
          <h2>Retirement can also be the beginning of something meaningful.</h2>
          <p>For those who wish to remain professionally or economically active, The Gambia offers opportunities to explore entrepreneurship, tourism investment, community development and knowledge exchange.</p>
          <p>Potential areas include hospitality, sustainable tourism, agriculture, local enterprises, education, mentoring and skills exchange — including regenerative volunteerism and supporting women's enterprises.</p>
          <aside className="ht-tip"><strong>Good to know</strong>Investment and business opportunities are subject to applicable regulations and independent due diligence.</aside>
        </div>
      </section>

      <section id="active" className="ht-chapter">
        <Photo k="abuko" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">An Active Retirement</p>
          <h2>Days filled your way</h2>
          <p>Birdwatching, golf, fishing, nature walks, cultural experiences and meaningful community connections.</p>
          <Link to="/things-to-do" className="ht-cta">Discover Your Lifestyle <ArrowRight /></Link>
        </div>
      </section>

      <section id="health" className="ht-eid">
        <div className="ht-eid-mark"><span>Healthcare</span><span>&amp; Wellbeing</span><em>Peace of mind for your next chapter.</em></div>
        <div>
          <p className="ht-eyebrow">6 · Healthcare &amp; Wellbeing</p>
          <h2>What to look into before you move</h2>
          <ul className="rt-list">{health.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section id="move" className="ht-heritage">
        <p className="ht-eyebrow">7 · Residency &amp; Immigration</p>
        <h2>Understanding your options before making the move.</h2>
        <p>Official guidance will cover visitor visas, extended stays, residence permits, required documentation, property regulations, pension transfers, taxation and relevant government contacts. Always confirm official requirements with the appropriate Gambian authorities.</p>
        <aside className="ht-tip"><strong>Good to know</strong>NaTAA does not advertise a dedicated retirement visa, guaranteed residency, duty exemptions or pension tax incentives unless confirmed by the Gambian government.</aside>
        <Link to="/visit" hash="s2" className="ht-cta rt-gap">Visa &amp; entry requirements <ArrowRight /></Link>
      </section>

      <section id="stories" className="ht-chapter ht-flip">
        <Photo k="gunjur" />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">8 · Retirement Stories</p>
          <h2>They Came to Visit. They Chose to Stay.</h2>
          <p>Meet people who have made The Gambia part of their lives. Through authentic interviews, photographs and video testimonials, discover why international residents chose The Gambia, how they adapted to local life and what advice they would offer others considering retirement abroad.</p>
          <aside className="ht-tip"><strong>Coming soon</strong>Resident stories are being gathered.</aside>
        </div>
      </section>

      <section id="faq" className="ht-faq">
        <p className="ht-eyebrow">9 · Frequently Asked Questions</p>
        <h2>Questions before the move</h2>
        {faqs.map(q => <details key={q}><summary>{q}<ChevronDown /></summary><p>Answer coming soon — to be completed with verified official information.</p></details>)}
      </section>

      <section className="ht-close">
        <p className="ht-eyebrow">10 · Begin Your Next Chapter</p>
        <h2>Come for the Sunshine. Stay for the Life.</h2>
        <p>Your next chapter could begin in The Gambia.</p>
        <Link to="/trip-planner" className="ht-cta">Plan Your Retirement <ArrowRight /></Link>
        <em className="rt-gap">Come. Experience. Belong.</em>
        <p className="ht-note">Legal, financial and immigration information requires official verification before publication.</p>
      </section>
    </main></div>;
}
