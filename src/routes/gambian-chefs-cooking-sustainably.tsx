import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock3, ExternalLink, HandHeart, Leaf, ShoppingBasket, Users, Zap } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { EcoLabel } from "@/components/EcoLabel";
import { FurtherReadingSection } from "@/components/tourism/FurtherReading";
import { chefReadings, chefStories, chefsHeroPhoto, foodSustainabilityTips, gambiaCookbook, type ChefPhoto } from "@/lib/sustainable-chefs";
import { homeVisuals } from "@/lib/home-visuals";
import { responsibleHeroes } from "@/lib/responsible-travel";
import vegTable from "@/assets/vegan/vegan_table.jpg.asset.json";

export const Route = createFileRoute("/gambian-chefs-cooking-sustainably")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Gambian Chefs Cooking Sustainably | NaTAA Gambia" },
    { name: "description", content: "Meet Ida Cham Njai, Bakary Manneh, Baboucar Saho, Fandema's clean-cooking cooks and Team Gambia. Read their stories and find the official Gambia eCookbook." },
    { property: "og:title", content: "Gambian Chefs Cooking Sustainably | NaTAA Gambia" },
    { property: "og:description", content: "Five stories of food heritage, local livelihoods, culinary skill and cleaner cooking in The Gambia." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SustainableChefsPage,
});

type DisplayPhoto = Omit<ChefPhoto, "source"> & { source?: string };

function StoryPhoto({ photo, eager = false, className = "" }: { photo: DisplayPhoto; eager?: boolean; className?: string }) {
  return <figure className={`gcs-photo ${className}`.trim()}>
    <img src={photo.url} alt={photo.alt} width={1440} height={900} loading={eager ? "eager" : "lazy"} />
    <figcaption>{photo.source ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : photo.credit}</figcaption>
  </figure>;
}

const tipIcons = [ShoppingBasket, HandHeart, Leaf, Users, Zap];

function SustainableChefsPage() {
  return <div className="min-h-screen bg-card"><SiteHeader />
    <main className="gcs-page">
      <header className="gcs-hero">
        <div className="gcs-hero-copy">
          <p className="gcs-breadcrumb"><Link to="/themes/$theme" params={{ theme: "food-gastronomy" }}>Food &amp; Gastronomy</Link> / Sustainable kitchens</p>
          <EcoLabel>Food, culture &amp; community</EcoLabel>
          <h1 className="font-display">Gambian chefs<br />cooking sustainably</h1>
          <p>From a home kitchen in Tujereng to the WAFFEST stage: discover the people preserving flavour, creating opportunity and changing how The Gambia cooks.</p>
          <a href="#chef-stories" className="gcs-hero-link">Meet the cooks <ArrowRight aria-hidden /></a>
        </div>
        <StoryPhoto photo={chefsHeroPhoto} eager className="gcs-hero-photo" />
      </header>

      <section className="gcs-intro" aria-labelledby="gcs-intro-title">
        <div className="gcs-reading-meta"><Clock3 aria-hidden /><span>5 food stories<br />8 minute read</span><small>Sources published<br />2024–2026</small></div>
        <div><h2 id="gcs-intro-title" className="font-display">A sustainable plate begins with people.</h2>
          <p>Respect for seasonality, fresh ingredients, cultural knowledge and local opportunity runs through these Gambian food stories. Some concern lighter environmental impacts; others strengthen the communities and skills that keep culinary heritage alive.</p>
          <p>These profiles are faithful editorial summaries of the original reports—not claims that every kitchen has a verified environmental certification. Our eco-story labels identify the sustainability theme in each account.</p>
        </div>
      </section>

      <div id="chef-stories" className="gcs-story-layout">
        <aside className="gcs-story-index" aria-label="On this page">
          <p>On this page</p>
          <nav>{chefStories.map((story, index) => <a key={story.id} href={`#${story.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{story.name}</a>)}<a href="#cookbook"><span>06</span>The official Gambia eCookbook</a></nav>
        </aside>
        <div className="gcs-stories">{chefStories.map(story => <article key={story.id} id={story.id} className="gcs-story">
          <StoryPhoto photo={story.photo} />
          <div className="gcs-story-copy">
            <p className="gcs-story-name">{story.name}</p>
            <h2 className="font-display">{story.title}</h2>
            <p className="gcs-standfirst">{story.standfirst}</p>
            <div className="gcs-tags">{story.tags.map(tag => <EcoLabel key={tag}>{tag}</EcoLabel>)}</div>
            {story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {story.quote && <blockquote><p>“{story.quote.text}”</p><cite>— {story.quote.attribution}</cite></blockquote>}
            {story.note && <aside className="gcs-note">{story.note}</aside>}
            <a href={story.source.url} target="_blank" rel="noopener noreferrer" className="gcs-source-link">{story.source.label}<ExternalLink aria-hidden /></a>
            <p className="gcs-source-meta">Original source: {story.source.publisher} · {story.source.date}</p>
          </div>
        </article>)}</div>
      </div>

      <section id="cookbook" className="gcs-cookbook" aria-labelledby="cookbook-title">
        <StoryPhoto photo={gambiaCookbook.photo} />
        <div>
          <EcoLabel>Clean cooking</EcoLabel>
          <p className="gcs-cookbook-kicker">The official cookbook</p>
          <h2 id="cookbook-title" className="font-display">{gambiaCookbook.title}</h2>
          <p>{gambiaCookbook.description}</p>
          <p className="gcs-cookbook-publication">{gambiaCookbook.publication}</p>
          <div className="gcs-cookbook-actions">
            <a href={gambiaCookbook.pdfUrl} target="_blank" rel="noopener noreferrer">Read the official PDF <ExternalLink aria-hidden /></a>
            <a href={gambiaCookbook.pageUrl} target="_blank" rel="noopener noreferrer">About the cookbook <ArrowRight aria-hidden /></a>
          </div>
          <small>{gambiaCookbook.size} · Opens on the MECS website, where you can save it using your browser. NaTAA does not host a separate copy.</small>
        </div>
      </section>

      <section className="gcs-tips" aria-labelledby="gcs-tips-title">
        <p className="hw-kicker">Good food choices</p><h2 id="gcs-tips-title" className="font-display">Eat well. Leave a positive taste.</h2>
        <div>{foodSustainabilityTips.map((tip, index) => { const Icon = tipIcons[index] ?? Leaf; return <article key={tip.title}><Icon aria-hidden /><h3>{tip.title}</h3><p>{tip.text}</p></article>; })}</div>
      </section>

      <section className="gcs-related" aria-labelledby="gcs-related-title">
        <p className="hw-kicker">Continue exploring</p><h2 id="gcs-related-title" className="font-display">See more</h2>
        <div className="gcs-related-grid">
          <Link to="/themes/$theme" params={{ theme: "food-gastronomy" }} className="gcs-related-card"><StoryPhoto photo={{ ...homeVisuals.food }} /><div><EcoLabel>Food heritage</EcoLabel><h3>The Gambian food guide</h3><p>Dishes, breakfasts, street food, sweets and the customs of eating together.</p><span>Explore the guide <ArrowRight aria-hidden /></span></div></Link>
          <Link to="/plant-based-gastronomy" className="gcs-related-card"><StoryPhoto photo={{ url: vegTable.url, alt: "A colourful selection of plant-based dishes", credit: "AI-generated illustration for NaTAA Gambia; not a documentary photograph." }} /><div><EcoLabel>Plant-forward choices</EcoLabel><h3>Plant-based gastronomy</h3><p>Native grains, vegetables, fruit and practical guidance for plant-based travellers.</p><span>Discover plant-based Gambia <ArrowRight aria-hidden /></span></div></Link>
          <Link to="/sustainable-tourism" className="gcs-related-card"><StoryPhoto photo={{ ...responsibleHeroes.sustainable }} /><div><EcoLabel>Travel with care</EcoLabel><h3>Sustainable tourism</h3><p>Embrace culture, celebrate community, preserve place and respect wildlife.</p><span>Travel thoughtfully <ArrowRight aria-hidden /></span></div></Link>
        </div>
      </section>

      <div className="gcs-reading"><FurtherReadingSection readings={chefReadings} /></div>
      <section className="gcs-signoff"><BookOpen aria-hidden /><p className="font-display">Every recipe carries knowledge.<br />Every shared meal keeps a story alive.</p><Link to="/let-us-choose">Plan your Gambian food journey <ArrowRight aria-hidden /></Link></section>
    </main>
    <HomeFooter />
  </div>;
}
