import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HeritagePhoto } from "@/components/culture/HeritagePhoto";
import {
  collectionLead, collectionPhoto, collectionRecords, collectionTopics,
  filterCollection, findCollection, heritageTopics, type CollectionFilters,
} from "@/lib/culture";

export const Route = createFileRoute("/culture-heritage/$collection")({
  validateSearch: (raw: Record<string, unknown>): CollectionFilters => {
    const topic = raw["topic"];
    const query = raw["q"];
    return {
      ...(typeof topic === "string" && heritageTopics.some(item => item.topic_slug === topic) ? { topic } : {}),
      ...(typeof query === "string" && query ? { q: query } : {}),
    };
  },
  head: ({ params }) => {
    const collection = findCollection(params.collection);
    const title = collection ? `${collection.name} | NaTAA Gambia` : "Collection unavailable | NaTAA Gambia";
    const description = collection ? `${collection.subtitle}. ${collection.intro}` : "This heritage collection could not be found.";
    const photo = collection ? collectionPhoto(collection.slug)?.url : undefined;
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(photo?.startsWith("https://") ? [{ property: "og:image", content: photo }, { name: "twitter:image", content: photo }] : []),
    ] };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { collection: slug } = Route.useParams();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const collection = findCollection(slug);
  if (!collection) throw notFound();

  const topics = collectionTopics(collection.slug);
  const all = collectionRecords(collection.slug);
  const shown = filterCollection(collection.slug, filters);

  const update = (key: "topic" | "q", value: string) => {
    const next: CollectionFilters = { ...filters };
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="tourism-main culture-main">
        <Link to="/culture-heritage" className="editorial-back"><ArrowLeft />Eleven ways into Gambian heritage</Link>

        <div className="directory-intro">
          <p className="section-number">Culture &amp; Heritage</p>
          <div className="directory-title-row">
            <div>
              <h1>{collection.name}</h1>
              <p className="directory-lede">{collection.subtitle}</p>
            </div>
            <div className="collection-count"><strong>{all.length}</strong><span>documented records</span></div>
          </div>
          <p className="directory-copy">{collectionLead(collection.slug)}</p>
        </div>

        <section className="culture-topic-panel" aria-label="Explore by topic">
          <h2 className="culture-heading">Explore by topic</h2>
          <div className="culture-topicbar">
            <Button variant="topic" data-active={!filters.topic} onClick={() => update("topic", "")}>All discoveries ({all.length})</Button>
            {topics.map(topic => (
              <Button key={topic.topic_slug} variant="topic" data-active={filters.topic === topic.topic_slug} onClick={() => update("topic", topic.topic_slug)}>{topic.title}</Button>
            ))}
          </div>
        </section>

        <div className="results-heading">
          <p role="status"><strong>{shown.length}</strong> documented {shown.length === 1 ? "record" : "records"} · {topics.length} topic pathways</p>
          <label className="search-field"><Search aria-hidden="true" />
            <Input aria-label="Search this collection" placeholder="Search people, places and traditions…" value={filters.q ?? ""} onChange={event => update("q", event.target.value)} />
          </label>
        </div>

        {shown.length > 0 ? (
          <div className="site-grid">{shown.map(record => (
            <article className="site-card culture-card" key={record.entryId}>
              <Link to="/heritage/$entryId" params={{ entryId: record.entryId }} className="site-card-media" aria-label={`Discover ${record.title}`}>
                <HeritagePhoto photo={record.photos[0]} title={record.title} creditLinked={false} />
                <CardLabels label={collection.name} />
              </Link>
              <div className="site-card-content">
                <p className="site-category">{record.reference || collection.name}</p>
                <h2><Link to="/heritage/$entryId" params={{ entryId: record.entryId }}>{record.title}</Link></h2>
                <p className="site-card-description">{record.description}</p>
                <div className="site-card-bottom">
                  <span>{record.location || "Location awaiting confirmation"}</span>
                  <Link to="/heritage/$entryId" params={{ entryId: record.entryId }} aria-label={`Read about ${record.title}`}>Discover this story<ArrowLeft /></Link>
                </div>
              </div>
            </article>
          ))}</div>
        ) : (
          <div className="empty-collection">
            <h2>No records match this search</h2>
            <p>No verified entries are assigned to this topic yet. This is a research gap, not a cultural description.</p>
            {(filters.q || filters.topic) && <Button variant="outline" onClick={() => void navigate({ search: {} })}><X />Clear this collection’s filters</Button>}
          </div>
        )}

        <p className="collection-signoff">Come. Experience. Belong.</p>
      </main>
    </div>
  );
}
