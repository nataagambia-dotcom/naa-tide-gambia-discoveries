import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HeritagePhoto } from "@/components/culture/HeritagePhoto";
import { homeVisuals } from "@/lib/home-visuals";
import { CultureAtmosphere } from "@/components/culture/CultureAtmosphere";
import {
  collectionColour, collectionPhoto, collectionRecords, collections,
  cultureFilterGroups, filterCollections, findCollection,
  type CultureLandingFilters,
} from "@/lib/culture";

const heroPhoto = { ...homeVisuals.music, source: homeVisuals.music.source, license: homeVisuals.music.licenseUrl };
const tapestryPhotos = collections.flatMap(collection => {
  const photo = collectionPhoto(collection.slug);
  return photo ? [photo] : [];
}).slice(0, 5);

export const Route = createFileRoute("/culture-heritage/")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): CultureLandingFilters => {
    const group = raw["group"];
    const query = raw["q"];
    return {
      ...(typeof group === "string" && (collections.some(item => item.slug === group) || cultureFilterGroups.some(item => item.id === group)) ? { group } : {}),
      ...(typeof query === "string" && query ? { q: query } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "11 Ways into Gambian Culture & Heritage | NaTAA Gambia" },
      { name: "description", content: `Eleven ways into Gambian heritage: documented cultural profiles covering peoples, languages, living traditions, music, crafts, food, monuments, sacred sites and national symbols.` },
      { property: "og:title", content: "Culture & Heritage — NaTAA Gambia" },
      { property: "og:description", content: "Heritage carried by generations. Identity lived every day. Eleven ways into Gambian heritage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(heroPhoto?.url.startsWith("https://") ? [{ property: "og:image", content: heroPhoto.url }, { name: "twitter:image", content: heroPhoto.url }] : []),
    ],
  }),
  component: CultureLanding,
});

function CultureLanding() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const shown = filterCollections(filters);
  const featured = findCollection("intangible");

  const update = (key: "group" | "q", value: string) => {
    const next: CultureLandingFilters = { ...filters };
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q" });
  };

  return (
    <div className="culture-portal">
      <SiteHeader />
      <main className="ch-main">
        <CultureAtmosphere />
        <div className="ch-tapestry" aria-hidden="true">
          {tapestryPhotos.map(photo => <img key={photo.url} src={photo.url} alt="" width={600} height={800} loading="eager" fetchPriority="low" decoding="async" />)}
        </div>

        <div className="ch-landing-content">
          <section className="ch-hero" aria-labelledby="culture-title">
            <div className="ch-hero-copy">
              <p className="ch-archive-badge"><span aria-hidden="true" />Living Heritage Archive</p>
              <h1 id="culture-title">11 Ways into<br /><em>Gambian Culture &amp; Heritage</em></h1>
              <p className="ch-hero-lead">Heritage carried by generations. Identity lived every day. Step into the stories, sounds, crafts and sacred places that shape The Gambia.</p>
              <div className="ch-hero-actions">
                <a href="#collections" className="ch-explore-button">Begin exploring <span aria-hidden="true">↓</span></a>
                {featured && <a href="#featured" className="ch-featured-button">Featured collection</a>}
              </div>
            </div>
            <div className="ch-hero-photo">
              <HeritagePhoto photo={heroPhoto} title="Kora players at Makasutu" priority />
            </div>
          </section>

          <section className="ch-filters" aria-label="Filter heritage collections">
            <button type="button" className="ch-chip" aria-pressed={!filters.group || filters.group === "all"} onClick={() => update("group", "")}>Show all</button>
            {collections.map(collection => (
              <button key={collection.slug} type="button" className="ch-chip"
                style={{ "--ch-world": collectionColour(collection.slug) } as CSSProperties}
                aria-pressed={filters.group === collection.slug}
                onClick={() => update("group", collection.slug)}>{collection.name}</button>
            ))}
          </section>

          <section id="collections" className="ch-collections" aria-labelledby="collections-title">
            <div className="ch-collection-heading">
              <div>
                <p className="ch-section-kicker">THE HERITAGE COLLECTIONS</p>
                <h2 id="collections-title">Choose your way in</h2>
                <p>Discover the people, places, traditions and stories that connect generations.</p>
              </div>
              <span role="status">Showing {shown.length} {shown.length === 1 ? "collection" : "collections"}</span>
            </div>

            <div className="ch-searchline">
              <label>
                <span className="sr-only">Search heritage collections</span>
                <input type="search" placeholder="Search heritage collections…" value={filters.q ?? ""} onChange={event => update("q", event.target.value)} />
              </label>
            </div>

            {shown.length > 0 ? (
              <div className="ch-grid">
                {shown.map(collection => {
                  const count = collectionRecords(collection.slug).length;
                  const number = collections.findIndex(item => item.slug === collection.slug) + 1;
                  return (
                    <Link
                      key={collection.slug}
                      to="/culture-heritage/$collection"
                      params={{ collection: collection.slug }}
                      state={{ cultureLandingReturn: filters }}
                      className="ch-collection-card"
                      style={{ "--ch-world": collectionColour(collection.slug) } as CSSProperties}
                      aria-label={`Explore ${collection.name}`}
                    >
                      <div className="ch-card-media">
                        <HeritagePhoto photo={collectionPhoto(collection.slug)} title={collection.name} creditLinked={false} />
                        <span className="ch-world-star" aria-hidden="true">✦</span>
                        <span className="ch-world-star ch-world-star-second" aria-hidden="true">✧</span>
                        <span className="ch-world-index">WORLD {String(number).padStart(2, "0")}</span>
                        <span className="ch-tag-pill">{count} {count === 1 ? "treasure" : "treasures"}</span>
                      </div>
                      <div className="ch-card-body">
                        <h3>{collection.name}</h3>
                        <p>{collection.subtitle}</p>
                        <span className="ch-world-enter">Explore collection <ArrowRight aria-hidden="true" /></span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="ch-empty">
                <h3>No collections match this search</h3>
                <button type="button" onClick={() => void navigate({ search: {} })}>Show all eleven collections</button>
              </div>
            )}
          </section>

          {featured && (
            <section id="featured" className="ch-featured" aria-labelledby="featured-title">
              <Link to="/culture-heritage/$collection" params={{ collection: featured.slug }} className="ch-spotlight">
                <div className="ch-spotlight-photo">
                  <HeritagePhoto photo={collectionPhoto(featured.slug)} title={featured.name} creditLinked={false} />
                </div>
                <div className="ch-spotlight-copy">
                  <p>Featured Collection</p>
                  <h2 id="featured-title">{featured.name}</h2>
                  <span>Heritage carried by generations — stories, knowledge, rituals and practices that live in people, not only in monuments.</span>
                  <strong>{collectionRecords(featured.slug).length} treasures <i aria-hidden="true">→</i> Explore collection</strong>
                </div>
              </Link>
            </section>
          )}

          <section className="ch-signoff">
            <p>Come. Experience. Belong.</p>
            <span>NaTAA Gambia — The living heritage of a nation</span>
          </section>

          <details className="ch-photo-sources">
            <summary>Background photograph sources</summary>
            <div>{tapestryPhotos.map(photo => <a key={photo.url} href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a>)}</div>
          </details>
        </div>
      </main>
    </div>
  );
}
