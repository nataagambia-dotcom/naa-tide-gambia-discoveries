import { Link, useNavigate } from "@tanstack/react-router";
import { Activity, ArrowDown, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SiteCard } from "@/components/tourism/SiteCard";
import { activityRecordPhoto, activityTopics, filterActivityRecords, type ActivityGroup, type ActivityGroupId, type ActivityPageDefinition, type ActivityPhoto, type ActivityRecord } from "@/lib/activity-discovery";
import { guideSlug } from "@/lib/things-to-do";
import { expSlug } from "@/lib/experience";
import { primaryType } from "@/lib/site-types";

const pageSize = 12;

type BrowserProps = {
  definition: ActivityPageDefinition;
  selectedId?: ActivityGroupId | undefined;
  topic?: string | undefined;
  q?: string;
  page?: number;
  overviewIntro?: React.ReactNode;
  overviewFooter?: React.ReactNode;
  collectionIntro?: (group: ActivityGroup) => React.ReactNode;
};

function PhotoCredit({ photo }: { photo: ActivityPhoto | undefined }) {
  if (!photo) return <>Photograph coming soon</>;
  return <>{photo.contextLabel && <span>{photo.contextLabel} · </span>}<a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></>;
}

function CategoryCard({ definition, group, priority = false }: { definition: ActivityPageDefinition; group: ActivityGroup; priority?: boolean }) {
  const photo = group.cover;
  const Fallback = definition.variant === "sports" ? Activity : Sparkles;
  return <figure className="adr-category">
    <Link to={definition.basePath} search={{ group: group.id }} className="adr-category-link" aria-label={`Explore ${group.name}`}>
      <span className="adr-category-photo">
        {photo ? <img src={photo.url} alt={photo.alt} width={620} height={400} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" /> : <Fallback aria-hidden="true" />}
      </span>
      <strong>{group.name}</strong>
    </Link>
    <figcaption><PhotoCredit photo={photo} /></figcaption>
  </figure>;
}

function BackLink({ definition }: { definition: ActivityPageDefinition }) {
  return <Link to={definition.basePath} search={{}} className="adr-back"><ArrowLeft aria-hidden="true" />Back to {definition.title}</Link>;
}

function CategoryTabs({ definition, activeId }: { definition: ActivityPageDefinition; activeId?: ActivityGroupId | undefined }) {
  return <nav className={`adr-siblings${definition.variant === "sports" || definition.variant === "family" || definition.variant === "sustainable" || definition.variant === "mice" || definition.variant === "cruise" ? " adr-activity-tabs" : ""}`} aria-label={`${definition.title} categories`}>
    {definition.showAllTab && <Link to={definition.basePath} search={{}} className={!activeId ? "active" : ""} aria-current={!activeId ? "page" : undefined}>All</Link>}
    {definition.groups.map(group => <Link key={group.id} to={definition.basePath} search={{ group: group.id }} className={activeId === group.id ? "active" : ""} aria-current={activeId === group.id ? "page" : undefined}>{group.name}</Link>)}
  </nav>;
}

function Overview({ definition, intro, footer }: { definition: ActivityPageDefinition; intro?: React.ReactNode; footer?: React.ReactNode }) {
  return <main className={`adr-main adr-main--${definition.variant}`}>
    <div className="adr-crumb"><Link to="/things-to-do">Things to Do</Link> / {definition.title}</div>
    <h1>{definition.title}</h1>
    {intro ?? <p className="adr-lead">{definition.lead}</p>}
    {definition.showAllTab && <CategoryTabs definition={definition} />}
    <section className="adr-cards" aria-label={`${definition.title} collections`}>
      {definition.groups.map((group, index) => <CategoryCard key={group.id} definition={definition} group={group} priority={index === 0} />)}
    </section>
    {footer}
    <footer className="adr-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main>;
}

function RecordLink({ record, children }: { record: Exclude<ActivityRecord, { kind: "site" }>; children: React.ReactNode }) {
  const className = "adr-record-link";
  const label = `Open ${record.title}`;
  if (record.kind === "guide") return <Link to="/things-to-do/$collection/$guide" params={{ collection: record.collection.slug, guide: guideSlug(record.guide) }} className={className} aria-label={label}>{children}</Link>;
  if (record.kind === "listing") return <Link to="/top-picks/$id" params={{ id: record.listing.id }} className={className} aria-label={label}>{children}</Link>;
  if (record.kind === "experience") return <Link to="/experience/$id" params={{ id: expSlug(record.experience.id) }} className={className} aria-label={label}>{children}</Link>;
  if (record.kind === "regenerative") return <Link to="/experience/regenerative/$category" params={{ category: record.experience.slug }} className={className} aria-label={label}>{children}</Link>;
  return <Link to="/themes/$theme" params={{ theme: "food-gastronomy" }} hash={`food-${record.sectionId}`} className={className} aria-label={label}>{children}</Link>;
}

function recordMeta(record: Exclude<ActivityRecord, { kind: "site" }>) {
  if (record.kind === "guide") return record.collection.title;
  if (record.kind === "listing") return `${record.listing.category} · ${record.listing.town}`;
  if (record.kind === "experience") return record.experience.subtitle;
  if (record.kind === "regenerative") return record.experience.tagline;
  return record.item.description;
}

function recordAction(record: Exclude<ActivityRecord, { kind: "site" }>) {
  if (record.kind === "guide") return "Read the guide";
  if (record.kind === "listing") return "View the listing";
  if (record.kind === "experience") return "Discover the experience";
  if (record.kind === "regenerative") return "Explore ways to take part";
  return "Explore the food guide";
}

function RecordCard({ record }: { record: ActivityRecord }) {
  const photo = activityRecordPhoto(record);
  if (record.kind === "site") {
    const selectedPhoto = record.site.photos[record.photoIndex ?? 0] ?? record.site.photos[0];
    const displaySite = selectedPhoto ? { ...record.site, photos: [selectedPhoto, ...record.site.photos.filter(item => item !== selectedPhoto)] } : record.site;
    return <figure className="adr-place">
      <SiteCard site={displaySite} label={primaryType(record.site)} />
      <figcaption><PhotoCredit photo={photo} /></figcaption>
    </figure>;
  }
  return <figure className="adr-place adr-record">
    <RecordLink record={record}>
      <span className="adr-record-photo">{photo ? <img src={photo.url} alt={photo.alt} width={480} height={312} loading="lazy" decoding="async" /> : <Activity aria-hidden="true" />}</span>
      <strong>{record.title}</strong>
      <small>{recordMeta(record)}</small>
      <span className="adr-record-action">{recordAction(record)} <ArrowRight aria-hidden="true" /></span>
    </RecordLink>
    <figcaption><PhotoCredit photo={photo} /></figcaption>
  </figure>;
}

function Collection({ definition, group, topic, q = "", page, intro }: { intro?: React.ReactNode; definition: ActivityPageDefinition; group: ActivityGroup; topic?: string | undefined; q?: string; page: number }) {
  const photo = group.cover;
  const topics = activityTopics(group);
  const safeTopic = topic && topics.includes(topic) ? topic : undefined;
  const matches = filterActivityRecords(group, { ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}) });
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const visible = matches.slice(0, currentPage * pageSize);
  const navigate = useNavigate();
  const Fallback = definition.variant === "sports" ? Activity : Sparkles;
  const only = definition.recordsOnly === true;
  return <main className={`adr-main adr-main--${definition.variant} adr-detail`}>
    <BackLink definition={definition} />
    <figure className="adr-hero">
      {photo ? <img src={photo.url} alt={photo.alt} width={1440} height={470} fetchPriority="high" decoding="async" /> : <div className="adr-hero-empty"><Fallback aria-hidden="true" /><span>Photograph coming soon</span></div>}
      <figcaption><PhotoCredit photo={photo} /></figcaption>
    </figure>
    <section className="adr-intro"><h1>{group.name} in The Gambia</h1><p>{group.description}</p></section>
    {intro}
    {!only && <CategoryTabs definition={definition} activeId={group.id} />}
    <section className="adr-details" aria-labelledby="adr-explore-title">
      <h2 id="adr-explore-title">Explore {group.name.toLocaleLowerCase()}</h2>
      {!only && topics.length > 0 && <nav className="adr-filters" aria-label={`${group.name} topics`}>
        <Link to={definition.basePath} search={{ group: group.id, ...(q ? { q } : {}) }} className={!safeTopic ? "active" : ""} aria-current={!safeTopic ? "page" : undefined}>All</Link>
        {topics.map(value => <Link key={value} to={definition.basePath} search={{ group: group.id, topic: value, ...(q ? { q } : {}) }} className={safeTopic === value ? "active" : ""} aria-current={safeTopic === value ? "page" : undefined}>{value}</Link>)}
      </nav>}
      {!only && <div className="adr-searchline">
        <label><span className="sr-only">Search {group.name.toLocaleLowerCase()}</span><input className="adr-search" type="search" value={q} placeholder={`Search ${group.name.toLocaleLowerCase()}`} onChange={event => void navigate({ to: definition.basePath, search: { group: group.id, ...(safeTopic ? { topic: safeTopic } : {}), ...(event.target.value ? { q: event.target.value } : {}) }, replace: true, resetScroll: false })} /></label>
        <p className="adr-status" role="status">{group.records.length === 0 ? "No verified experiences listed yet" : `${matches.length} ${matches.length === 1 ? "result" : "results"}${visible.length < matches.length ? ` · showing ${visible.length}` : ""}`}</p>
      </div>}
      {only && group.records.length === 0 && <p className="adr-status" role="status">No verified experiences listed yet</p>}
      {group.note && <p className="adr-note">{group.note}</p>}
      {visible.length ? <div className="adr-place-grid">{visible.map(record => <RecordCard key={record.id} record={record} />)}</div> : <div className="adr-empty">
        <h3>{group.records.length ? "No experiences match this search" : `No verified ${group.name.toLocaleLowerCase()} records yet`}</h3>
        <p>{group.records.length ? "Try another name or return to all topics." : "This collection will grow only when suitable NaTAA records are available."}</p>
        {group.records.length > 0 && <Link to={definition.basePath} search={{ group: group.id }}>Show all {group.name.toLocaleLowerCase()}</Link>}
      </div>}
      {visible.length < matches.length && <div className="adr-more"><Link to={definition.basePath} search={{ group: group.id, ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}), page: currentPage + 1 }} resetScroll={false}>See more options <ArrowDown aria-hidden="true" /></Link><Link to={definition.basePath} search={{ group: group.id, ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}), page: pageCount }} resetScroll={false}>See all {matches.length}</Link></div>}
    </section>
    {!only && <section className="adr-band"><h2>{definition.bandTitle}</h2><div className="adr-other-cards">{definition.groups.filter(item => item.id !== group.id).map(item => <CategoryCard key={item.id} definition={definition} group={item} />)}</div></section>}
    <BackLink definition={definition} />
    <footer className="adr-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main>;
}

export function ActivityBrowser({ definition, selectedId, topic, q = "", page = 1, overviewIntro, overviewFooter, collectionIntro }: BrowserProps) {
  const active = definition.groups.find(group => group.id === selectedId);
  return <div className="min-h-screen bg-background"><SiteHeader />
    {active ? <Collection definition={definition} group={active} topic={topic} q={q} page={page} intro={collectionIntro?.(active)} /> : <Overview definition={definition} intro={overviewIntro} footer={overviewFooter} />}
    <HomeFooter />
  </div>;
}
