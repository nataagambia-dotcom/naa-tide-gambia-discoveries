import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, Backpack, Bike, CarFront, Footprints, Landmark, MapPinned, PawPrint, Route as RouteIcon, Sparkles, TentTree, TreePine } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SiteCard } from "@/components/tourism/SiteCard";
import { guideSlug } from "@/lib/things-to-do";
import { primaryType } from "@/lib/site-types";
import { filterSoftAdventure, isSoftAdventureGroup, isSoftAdventureStyle, softAdventureGroupsFor, softAdventureStyles, type SoftAdventureStyleId, softAdventureGroup, softAdventureGroupPhoto, softAdventureGroups, softAdventureRecordPhoto, softAdventureRecords, softAdventureTopics, type SoftAdventureGroupId, type SoftAdventureRecord } from "@/lib/soft-adventure";

const groupIcons = { backpacking: Backpack, hiking: Footprints, cycling: Bike, "forest-walks": TreePine, "off-road": CarFront, "cultural-tours": Landmark, "town-village": MapPinned, camping: TentTree, glamping: Sparkles, "donkey-cart": PawPrint, "road-trips": RouteIcon };
const pageSize = 12;
const sharePhoto = softAdventureGroupPhoto("hiking")?.url;

export const Route = createFileRoute("/things-to-do/soft-adventure")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { group?: SoftAdventureGroupId; style?: SoftAdventureStyleId; topic?: string; q?: string; page?: number } => {
    const group = search["group"];
    const topic = search["topic"];
    const style = search["style"];
    const q = search["q"];
    const rawPage = Number(search["page"]);
    return {
      ...(isSoftAdventureGroup(group) && !softAdventureGroup(group).page ? { group } : {}),
      ...(isSoftAdventureStyle(style) ? { style } : {}),
      ...(typeof topic === "string" && topic ? { topic } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
      ...(Number.isFinite(rawPage) && rawPage > 1 ? { page: Math.floor(rawPage) } : {}),
    };
  },
  head: () => ({ meta: [
    { title: "Soft Adventure — Things to Do | NaTAA Gambia" },
    { name: "description", content: "Discover The Gambia at your own pace through scenic trails, rural adventures and memorable journeys." },
    { property: "og:title", content: "Soft Adventure — NaTAA Gambia" },
    { property: "og:description", content: "Explore hiking, cycling, forest walks, cultural tours, rural experiences and road trips across The Gambia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: SoftAdventurePage,
});

function PhotoCredit({ groupId }: { groupId: SoftAdventureGroupId }) {
  const photo = softAdventureGroupPhoto(groupId);
  if (!photo) return <>Photo coming soon</>;
  return <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a>;
}

function CategoryCard({ groupId, priority = false }: { groupId: SoftAdventureGroupId; priority?: boolean }) {
  const group = softAdventureGroup(groupId);
  const photo = softAdventureGroupPhoto(groupId);
  const Icon = groupIcons[groupId];
  const body = <>
    <span className="sad-category-photo">
      {photo ? <img src={photo.url} alt={photo.alt} width={620} height={400} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" /> : <Icon aria-hidden="true" />}
      <span className="sad-category-icon"><Icon aria-hidden="true" /></span>
    </span>
    <strong>{group.name}</strong>
  </>;
  return <figure className="sad-category">
    {group.page ? <Link to={group.page} className="sad-category-link" aria-label={`Explore ${group.name}`}>{body}</Link> : <Link to="." search={{ group: groupId }} className="sad-category-link" aria-label={`Explore ${group.name}`}>{body}</Link>}
    <figcaption><PhotoCredit groupId={groupId} /></figcaption>
  </figure>;
}

function BackLink() {
  return <Link to="." search={{}} className="sad-back"><ArrowLeft aria-hidden="true" />Back to Soft Adventure</Link>;
}

function SoftAdventurePage() {
  const { group, style, topic, q, page = 1 } = Route.useSearch();
  return <div className="min-h-screen bg-background"><SiteHeader />
    {group ? <SoftAdventureCollection groupId={group} topic={topic} q={q ?? ""} page={page} /> : <SoftAdventureOverview style={style} />}
    <HomeFooter />
  </div>;
}

function GroupTabs({ activeId }: { activeId: SoftAdventureGroupId }) {
  return <nav className="sad-tabs" aria-label="Soft adventure collections">
    <Link to="." search={{}}>All</Link>
    {softAdventureGroups.map(group => "page" in group
      ? <Link key={group.id} to={group.page}>{group.name}</Link>
      : <Link key={group.id} to="." search={{ group: group.id }} className={group.id === activeId ? "active" : ""} aria-current={group.id === activeId ? "page" : undefined}>{group.name}</Link>)}
  </nav>;
}

function SoftAdventureOverview({ style }: { style: SoftAdventureStyleId | undefined }) {
  const groups = softAdventureGroupsFor(style);
  return <main className="sad-main">
    <div className="sad-crumb"><Link to="/things-to-do">Things to Do</Link> / Soft Adventure</div>
    <h1>Soft Adventure</h1>
    <p className="sad-lead">Discover The Gambia at your own pace — through scenic trails, rural adventures and memorable journeys.</p>
    <nav className="sad-styles" aria-label="Filter soft adventure by style">
      <Link to="." search={{}} resetScroll={false} className={!style ? "active" : ""} aria-current={!style ? "true" : undefined}>All <b>{softAdventureGroups.length}</b></Link>
      {softAdventureStyles.map(item => <Link key={item.id} to="." search={{ style: item.id }} resetScroll={false} className={style === item.id ? "active" : ""} aria-current={style === item.id ? "true" : undefined}>{item.name} <b>{softAdventureGroupsFor(item.id).length}</b></Link>)}
    </nav>
    <p className="sad-styles-status" role="status">{groups.length} {groups.length === 1 ? "way" : "ways"} to explore</p>
    <section className="sad-cards" aria-label="Soft adventure collections">
      {groups.map((group, index) => <CategoryCard key={group.id} groupId={group.id} priority={index === 0} />)}
    </section>
    <footer className="sad-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main>;
}

function RecordCard({ record }: { record: SoftAdventureRecord }) {
  const photo = softAdventureRecordPhoto(record);
  if (record.kind === "site") {
    const selectedPhoto = record.site.photos[record.photoIndex ?? 0] ?? record.site.photos[0];
    const displaySite = selectedPhoto ? { ...record.site, photos: [selectedPhoto, ...record.site.photos.filter(item => item !== selectedPhoto)] } : record.site;
    return <figure className="sad-place">
      <SiteCard site={displaySite} label={primaryType(record.site)} />
      <figcaption>{photo ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : "Photo coming soon"}</figcaption>
    </figure>;
  }
  return <figure className="sad-place sad-guide">
    <Link to="/things-to-do/$collection/$guide" params={{ collection: record.collection.slug, guide: guideSlug(record.guide) }} className="sad-guide-link">
      <span className="sad-guide-photo">{photo && <img src={photo.url} alt={record.title} width={480} height={312} loading="lazy" decoding="async" />}</span>
      <strong>{record.title}</strong>
      <span className="sad-guide-action">Read the guide <ArrowRight aria-hidden="true" /></span>
    </Link>
    <figcaption>{photo ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : "Photo coming soon"}</figcaption>
  </figure>;
}

function SoftAdventureCollection({ groupId, topic, q = "", page }: { groupId: SoftAdventureGroupId; topic?: string | undefined; q?: string; page: number }) {
  const group = softAdventureGroup(groupId);
  const photo = softAdventureGroupPhoto(groupId);
  const topics = softAdventureTopics(groupId);
  const allRecords = softAdventureRecords(groupId);
  const safeTopic = topic && topics.includes(topic) ? topic : undefined;
  const matches = filterSoftAdventure(groupId, { ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}) });
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const visible = matches.slice(0, currentPage * pageSize);
  const navigate = Route.useNavigate();
  const Icon = groupIcons[groupId];
  return <main className="sad-main sad-detail">
    <BackLink />
    <GroupTabs activeId={groupId} />
    <figure className="sad-hero">
      {photo ? <img src={photo.url} alt={photo.alt} width={1440} height={470} fetchPriority="high" decoding="async" /> : <div className="sad-hero-empty"><Icon aria-hidden="true" /><span>Photograph coming soon</span></div>}
      <figcaption><PhotoCredit groupId={groupId} /></figcaption>
    </figure>
    <section className="sad-intro"><h1>{group.name} in The Gambia</h1><p>{group.description}</p></section>
    <section className="sad-details" aria-labelledby="sad-explore-title">
      <h2 id="sad-explore-title">Explore {group.name.toLocaleLowerCase()}</h2>
      {topics.length > 0 && <nav className="sad-filters" aria-label={`${group.name} topics`}>
        <Link to="." search={{ group: groupId, ...(q ? { q } : {}) }} className={!safeTopic ? "active" : ""} aria-current={!safeTopic ? "true" : undefined}>All</Link>
        {topics.map(value => <Link key={value} to="." search={{ group: groupId, topic: value, ...(q ? { q } : {}) }} className={safeTopic === value ? "active" : ""} aria-current={safeTopic === value ? "true" : undefined}>{value}</Link>)}
      </nav>}
      <div className="sad-searchline">
        <label><span className="sr-only">Search {group.name.toLocaleLowerCase()}</span><input className="sad-search" type="search" value={q} placeholder={`Search ${group.name.toLocaleLowerCase()}`} onChange={event => void navigate({ to: ".", search: { group: groupId, ...(safeTopic ? { topic: safeTopic } : {}), ...(event.target.value ? { q: event.target.value } : {}) }, replace: true, resetScroll: false })} /></label>
        <p className="sad-status" role="status">{allRecords.length === 0 ? "No verified experiences listed yet" : `${matches.length} ${matches.length === 1 ? "result" : "results"}${visible.length < matches.length ? ` · showing ${visible.length}` : ""}`}</p>
      </div>
      {group.note && <p className="sad-note">{group.note}</p>}
      {visible.length ? <div className="sad-place-grid">{visible.map(record => <RecordCard key={record.id} record={record} />)}</div> : <div className="sad-empty">
        <h3>{allRecords.length ? "No experiences match this search" : `No verified ${group.name.toLocaleLowerCase()} experiences yet`}</h3>
        <p>{allRecords.length ? "Try another name or return to all topics." : "This collection will grow only when suitable NaTAA records are available."}</p>
        {allRecords.length > 0 && <Link to="." search={{ group: groupId }}>Show all {group.name.toLocaleLowerCase()}</Link>}
      </div>}
      {visible.length < matches.length && <div className="sad-more"><Link to="." search={{ group: groupId, ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}), page: currentPage + 1 }} resetScroll={false}>See more options <ArrowDown aria-hidden="true" /></Link><Link to="." search={{ group: groupId, ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}), page: pageCount }} resetScroll={false}>See all {matches.length}</Link></div>}
    </section>
    <section className="sad-band"><h2>Explore other soft adventure experiences</h2><div className="sad-other-cards">{softAdventureGroups.filter(item => item.id !== groupId).map(item => <CategoryCard key={item.id} groupId={item.id} />)}</div></section>
    <BackLink />
    <footer className="sad-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main>;
}
