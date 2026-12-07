import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Bird, Compass, Landmark, Leaf, Users, Waves } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { CardLabels } from "@/components/tourism/CardLabels";
import { riverSignificance, riverWonderSite, wonders, wondersHeroPhoto } from "@/lib/wonders";

export const Route = createFileRoute("/wonders-of-the-gambia")({
  head: () => ({
    meta: [
      { title: "Wonders of The Gambia | NaTAA Gambia" },
      { name: "description", content: "Extraordinary discoveries. Timeless treasures. Discover the majestic River Gambia, ancient stone circles and living baobab giants with NaTAA Gambia." },
      { property: "og:title", content: "Wonders of The Gambia | NaTAA Gambia" },
      { property: "og:description", content: "Explore the river that named a nation, megalithic wonders and nature’s living giants." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WondersPage,
});

function WondersPage() {
  const icons = [Landmark, Leaf, Compass, Users, Bird, Waves];
  return <div className="signature-page">
    <SiteHeader />
    <main>
      <figure className="wonders-cover">
        <div className="wonders-hero">
          <img src={wondersHeroPhoto.url} alt={wondersHeroPhoto.alt} width={1920} height={1280} fetchPriority="high" className="wonders-hero-image" />
          <header className="wonders-hero-copy">
            <Link to="/" className="wonders-breadcrumb">Home / Explore The Gambia</Link>
            <p className="wonders-kicker">Discover the extraordinary.</p>
            <h1>Wonders of<br />The Gambia</h1>
            <p className="wonders-tagline">Extraordinary discoveries. Timeless treasures.</p>
            <Button asChild className="signature-cta"><a href="#wonders">Explore the wonders <ArrowDown aria-hidden="true" /></a></Button>
          </header>
        </div>
        <figcaption><a href={wondersHeroPhoto.source} target="_blank" rel="noopener noreferrer">River Gambia at Janjanbureh · Photo: {wondersHeroPhoto.credit}</a></figcaption>
      </figure>
      <section className="wonders-intro" aria-label="Discover the extraordinary">
        <div>
          <p className="signature-eyebrow">Beyond the familiar</p>
          <h2>Extraordinary discoveries.<br />Timeless treasures.</h2>
        </div>
        <div>
          <p>Beyond the familiar lies a country filled with extraordinary wonders. From ancient monuments that hold the secrets of past civilisations to majestic trees that have stood through generations, discover the remarkable treasures that make The Gambia truly distinctive.</p>
          <p>Uncover their mysteries, explore their stories and experience a side of The Gambia that few travellers have discovered.</p>
          <p className="wonders-intro-signoff">Discover the extraordinary.</p>
        </div>
      </section>
      <section id="wonders" className="signature-collection wonders-collection mx-auto max-w-7xl" aria-label="Explore the wonders collections">
        <div className="signature-section-heading">
          <p className="signature-eyebrow">Wonders of The Gambia</p>
          <h2>Small country.<br />Extraordinary discoveries.</h2>
        </div>
        <div className="signature-card-grid">
          {wonders.map((wonder, index) => {
            const photo = wonder.photo;
            const destination = wonder.path === "/sites/$siteId"
              ? { to: wonder.path, params: { siteId: wonder.siteKey } }
              : wonder.path === "/wonders/hidden-islands"
              ? { to: wonder.path, search: { q: "", interest: "All", page: 1, videoQ: "" } }
              : { to: wonder.path };
            return <article key={wonder.id} className={`signature-card signature-${wonder.theme}`}>
              <div className="signature-card-media">
                <figure className="signature-photo">
                  <Link {...destination} aria-label={`Open ${wonder.title}`}><img src={photo.url} alt={photo.alt} width={1280} height={850} loading="lazy" /></Link>
                  <figcaption>{photo.source ? <a href={photo.source} target="_blank" rel="noopener noreferrer">Photo: {photo.credit}</a> : photo.credit}</figcaption>
                </figure>
                <CardLabels label={wonder.label} {...(wonder.id === "river" && riverWonderSite ? { site: riverWonderSite } : {})} />
              </div>
              <div className="signature-card-body">
                <p className="wonders-number">0{index + 1}</p>
                <h3>{wonder.title}</h3>
                <p className="wonders-card-subtitle">{wonder.subtitle}</p>
                <p className="mt-4">{wonder.description}</p>
                <Button asChild variant="ghost" className="signature-text-link"><Link {...destination}>{wonder.id === "river" ? "Discover the river" : "Explore the collection"} <ArrowRight aria-hidden="true" /></Link></Button>
              </div>
            </article>;
          })}
        </div>
      </section>
      <section className="wonders-river" aria-labelledby="river-significance">
        <div className="wonders-river-inner">
          <p className="signature-eyebrow">The River That Named a Nation</p>
          <h2 id="river-significance">More than a river.<br />The heart of The Gambia.</h2>
          <p className="wonders-river-lead">It is the country's defining natural landmark, a source of national identity, a historical gateway and a lifeline for communities.</p>
          <div className="wonders-river-grid">
            {riverSignificance.map((item, index) => {
              const Icon = icons[index] ?? Waves;
              return <article key={item.title}><Icon aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>;
            })}
          </div>
          <Button asChild className="signature-cta"><Link to="/sites/$siteId" params={{ siteId: "NATAA-ID-D014" }}>Discover the Majestic River Gambia <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </main>
  </div>;
}