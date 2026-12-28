import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { content as meaningContent } from "@/components/about/nataa-meaning";
import { content as futureReadyContent } from "@/components/about/future-ready";
import "@/components/about/nataa-meaning.css";
import "@/components/about/future-ready.css";

const title = "About NaTAA Gambia | Come. Experience. Belong.";
const description = "Discover the meaning of NaTAA Gambia and the independent digital tourism registry connecting The Gambia’s places, stories and experiences.";

export const Route = createFileRoute("/about")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AboutNaTAA,
});

function AboutNaTAA() {
  return <div className="min-h-screen bg-background">
    <SiteHeader />
    <main className="tourism-main">
      <Link to="/" className="editorial-back">Home / About NaTAA</Link>
      <section className="trip-hero">
        <p className="section-number" style={{ color: "var(--brand-yellow)" }}>Your Digital Gateway to Explore The Smiling Coast of Africa</p>
        <h1 style={{ color: "var(--primary-foreground)" }}>About NaTAA Gambia</h1>
        <p>Discover the places. Understand the stories. Experience the country.</p>
      </section>
      <div className="mx-auto max-w-3xl space-y-8 py-8 text-lg leading-relaxed">
        <p>NaTAA Gambia is an independent digital tourism registry dedicated to documenting, classifying and showcasing The Gambia’s heritage sites, landmarks, natural wonders and authentic experiences. We bring together the country’s towns, cultures, food, wildlife and living traditions so residents and visitors can discover more of the Smiling Coast.</p>
        <section>
          <h2 className="ttd-h2">Discover. Plan. Experience.</h2>
          <p>Through place guides, maps, stories, events, travel news and personalised recommendations, we help you find where to go and what to do. Choose places and experiences for your trip, record your discoveries through the NaTAA Challenge, and explore domestic, cultural, faith-conscious and responsible travel — with The Gambia as your starting point for Senegambia and wider West African adventures.</p>
        </section>
        <section>
          <h2 className="ttd-h2">Our vision for the future</h2>
          <p>Our ambition reaches beyond tourism discovery: to preserve Gambian heritage, indigenous knowledge, oral histories and local languages; strengthen community participation; and use digital tools and AI responsibly. As NaTAA grows, we aim to connect travellers more closely with local guides, tourism businesses and meaningful experiences, while respecting cultural integrity, knowledge holders and the environment.</p>
        </section>
        <p className="font-semibold">Come. Experience. Belong.</p>
        <div className="trip-actions">
          <Link to="/let-us-choose" className="editorial-back">Get recommendations →</Link>
          <Link to="/digital-heritage" className="editorial-back">Our digital heritage vision →</Link>
        </div>
      </div>
      <div dangerouslySetInnerHTML={{ __html: meaningContent }} />
      <div dangerouslySetInnerHTML={{ __html: futureReadyContent }} />
    </main>
    <HomeFooter />
  </div>;
}