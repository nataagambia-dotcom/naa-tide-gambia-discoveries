import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Landmark } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HeritagePhoto } from "@/components/culture/HeritagePhoto";
import { collections, collectionPhoto, collectionRecords, heritageCount } from "@/lib/culture";

export const Route = createFileRoute("/culture-heritage/")({
  head: () => ({
    meta: [
      { title: `Culture & Heritage — ${heritageCount} Heritage Records | NaTAA Gambia` },
      { name: "description", content: `Eleven ways into Gambian heritage: ${heritageCount} documented cultural profiles covering peoples, languages, living traditions, music, crafts, food, monuments, sacred sites and national symbols.` },
      { property: "og:title", content: "Culture & Heritage — NaTAA Gambia" },
      { property: "og:description", content: "Heritage carried by generations. Identity lived every day. Eleven ways into Gambian heritage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CultureLanding,
});

const lead = "The Gambia's cultural heritage lives in its people, languages, music, traditions, craftsmanship, food and collective memory. From the stories preserved by jali (griots) to the historic landmarks along the River Gambia, discover a country where heritage is not only remembered — it is lived. Explore the communities, traditions and places that connect The Gambia's past, present and future.";

function CultureLanding() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="tourism-main culture-main">
        <div className="directory-intro">
          <p className="section-number">02 / NaTAA Gambia</p>
          <div className="directory-title-row">
            <div>
              <h1>Culture &amp; Heritage</h1>
              <p className="directory-lede">Heritage carried by generations. Identity lived every day.</p>
            </div>
            <div className="collection-count"><strong>{heritageCount}</strong><span>heritage records</span></div>
          </div>
          <p className="directory-copy">{lead}</p>
        </div>

        <div className="results-heading">
          <h2 className="culture-heading">Eleven ways into Gambian heritage</h2>
          <p className="editorial-note">Every collection is a doorway into living heritage, not a museum label.</p>
        </div>

        <div className="site-grid">
          {collections.map(collection => {
            const photo = collectionPhoto(collection.slug);
            const count = collectionRecords(collection.slug).length;
            return (
              <article className="site-card culture-card" key={collection.slug}>
                <Link to="/culture-heritage/$collection" params={{ collection: collection.slug }} className="site-card-media" aria-label={`Explore ${collection.name}`}>
                  <HeritagePhoto photo={photo} title={collection.name} creditLinked={false} />
                  <span className="culture-card-number">{String(collection.displayOrder).padStart(2, "0")} · Culture &amp; Heritage</span>
                </Link>
                <div className="site-card-content">
                  <h2><Link to="/culture-heritage/$collection" params={{ collection: collection.slug }}>{collection.name}</Link></h2>
                  <p className="site-card-description">{collection.subtitle}</p>
                  <p className="site-card-location"><Landmark />{count} {count === 1 ? "record" : "records"} in this collection</p>
                  <div className="site-card-bottom">
                    <span>NaTAA CH series</span>
                    <Link to="/culture-heritage/$collection" params={{ collection: collection.slug }} aria-label={`Explore ${collection.name}`}>Explore this collection<ArrowRight /></Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="collection-signoff">Come. Experience. Belong.</p>
      </main>
    </div>
  );
}
