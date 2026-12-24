import type { CSSProperties } from "react";
import { createFileRoute, Link, notFound, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HeritagePhoto } from "@/components/culture/HeritagePhoto";
import { CultureAtmosphere } from "@/components/culture/CultureAtmosphere";
import {
  collectionColour, collectionLead, collectionPhoto, collectionRecords, collectionTopics,
  collections, filterCollection, findCollection, groupPeoplesRecords, heritageTopics,
  type CollectionFilters, type HeritageRecord,
} from "@/lib/culture";

export const Route = createFileRoute("/culture-heritage/$collection")({ staticData: { sitemap: true },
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

function EntryCard({ record, filters }: { record: HeritageRecord; filters: CollectionFilters }) {
  const { state } = useLocation();
  return (
    <article className="ch-entry-card">
      <Link to="/heritage/$entryId" params={{ entryId: record.entryId }} state={{ ...state, cultureCollectionReturn: filters }} className="ch-entry-photo" aria-label={`Discover ${record.title}`}>
        <HeritagePhoto photo={record.photos[0]} title={record.title} creditLinked={false} />
      </Link>
      <div className="ch-entry-body">
        <p>{record.reference || record.topic}</p>
        <h3><Link to="/heritage/$entryId" params={{ entryId: record.entryId }} state={{ ...state, cultureCollectionReturn: filters }}>{record.title}</Link></h3>
        <span>{record.description}</span>
        <small>{record.location || "Location awaiting confirmation"}</small>
        <Link to="/heritage/$entryId" params={{ entryId: record.entryId }} state={{ ...state, cultureCollectionReturn: filters }} className="ch-entry-link" aria-label={`Read about ${record.title}`}>Discover this story <ArrowRight aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

function EntryGroup({ title, records, filters }: { title: string; records: HeritageRecord[]; filters: CollectionFilters }) {
  if (records.length === 0) return null;
  return (
    <section className="ch-entry-group" aria-labelledby={`group-${title.toLowerCase().replaceAll(" ", "-")}`}>
      <h2 id={`group-${title.toLowerCase().replaceAll(" ", "-")}`}>{title}</h2>
      <div className="ch-entry-grid">{records.map(record => <EntryCard key={record.entryId} record={record} filters={filters} />)}</div>
    </section>
  );
}

function CollectionPage() {
  const { state } = useLocation();
  const { collection: slug } = Route.useParams();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const collection = findCollection(slug);
  if (!collection) throw notFound();

  const topics = collectionTopics(collection.slug);
  const all = collectionRecords(collection.slug);
  const shown = filterCollection(collection.slug, filters);
  const peoplesGroups = collection.slug === "peoples" ? groupPeoplesRecords(shown) : undefined;
  const showPeoplesGroups = peoplesGroups && !filters.topic && !filters.q;
  const otherCollections = collections.filter(item => item.slug !== collection.slug);

  const update = (key: "topic" | "q", value: string) => {
    const next: CollectionFilters = { ...filters };
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, state, replace: key === "q" });
  };

  return (
    <div className="culture-portal">
      <SiteHeader />
      <main className="ch-main ch-focus" style={{ "--ch-accent": collectionColour(collection.slug) } as CSSProperties}>
        <CultureAtmosphere />
        <div className="ch-focus-content">
          <Link to="/culture-heritage" search={state.cultureLandingReturn ?? {}} className="ch-back"><ArrowLeft aria-hidden="true" />All cultural collections</Link>

          <section className="ch-collection-banner" aria-labelledby="collection-title">
            <div className="ch-banner-copy">
              <p>CULTURE &amp; HERITAGE · {String(collection.displayOrder).padStart(2, "0")}</p>
              <h1 id="collection-title">{collection.name}</h1>
              <strong>{collection.subtitle}</strong>
              <span>{collectionLead(collection.slug)}</span>
              <b>{all.length} Cultural {all.length === 1 ? "Treasure" : "Treasures"}</b>
            </div>
            <div className="ch-banner-photo">
              <HeritagePhoto photo={collectionPhoto(collection.slug)} title={collection.name} priority />
            </div>
          </section>

          <section className="ch-topics" aria-labelledby="topics-title">
            <h2 id="topics-title">Explore by Topic</h2>
            <div className="ch-topic-list">
              <button type="button" className="ch-topic" aria-pressed={!filters.topic} onClick={() => update("topic", "")}>All discoveries ({all.length})</button>
              {topics.map(topic => (
                <button key={topic.topic_slug} type="button" className="ch-topic" aria-pressed={filters.topic === topic.topic_slug} onClick={() => update("topic", topic.topic_slug)}>{topic.title}</button>
              ))}
            </div>
          </section>

          <div className="ch-entry-tools">
            <p role="status"><strong>{shown.length}</strong> Cultural {shown.length === 1 ? "Treasure" : "Treasures"}</p>
            <label>
              <span className="sr-only">Search this collection</span>
              <input type="search" placeholder="Search this collection" value={filters.q ?? ""} onChange={event => update("q", event.target.value)} />
            </label>
          </div>

          {shown.length > 0 ? (
            showPeoplesGroups ? (
              <div className="ch-peoples-groups">
                <EntryGroup title="Peoples" records={peoplesGroups.peoples} filters={filters} />
                <EntryGroup title="Languages" records={peoplesGroups.languages} filters={filters} />
                <EntryGroup title="More heritage connections" records={peoplesGroups.ungrouped} filters={filters} />
              </div>
            ) : (
              <div className="ch-entry-grid">{shown.map(record => <EntryCard key={record.entryId} record={record} filters={filters} />)}</div>
            )
          ) : (
            <div className="ch-empty">
              <h2>No records match this search</h2>
              <p>No verified entries are assigned to this topic yet. This is a research gap, not a cultural description.</p>
              <button type="button" onClick={() => void navigate({ search: {}, state })}><X aria-hidden="true" />Clear this collection’s filters</button>
            </div>
          )}

          <section className="ch-continue" aria-labelledby="continue-title">
            <h2 id="continue-title">Continue Exploring Gambian Culture &amp; Heritage</h2>
            <div className="ch-continue-grid">
              {otherCollections.map(item => (
                <Link
                  key={item.slug}
                  to="/culture-heritage/$collection"
                  params={{ collection: item.slug }}
                  className="ch-continue-card"
                  style={{ "--ch-world": collectionColour(item.slug) } as CSSProperties}
                >
                  <HeritagePhoto photo={collectionPhoto(item.slug)} title={item.name} creditLinked={false} />
                  <span>{item.name} <ArrowRight aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
            <Link to="/culture-heritage" className="ch-view-all">View all 11 cultural collections <ArrowRight aria-hidden="true" /></Link>
          </section>

          <p className="ch-focus-signoff">Come. Experience. Belong.</p>
        </div>
      </main>
    </div>
  );
}
