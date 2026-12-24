import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, Bird, Leaf, PawPrint, Trees, Waves } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SiteCard } from "@/components/tourism/SiteCard";
import { primaryType } from "@/lib/site-types";
import { filterNatureWildlife, isNatureGroup, natureGroup, natureGroupPhoto, natureGroups, natureGroupTopics, type NatureGroupId } from "@/lib/nature-wildlife";

const groupIcons = { birding: Bird, wildlife: PawPrint, nature: Leaf, parks: Trees, islands: Waves };
const pageSize = 12;
const sharePhoto = natureGroupPhoto("nature")?.url;

export const Route = createFileRoute("/things-to-do/nature-wildlife")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { group?: NatureGroupId; topic?: string; q?: string; page?: number } => {
    const group = search["group"];
    const topic = search["topic"];
    const q = search["q"];
    const rawPage = Number(search["page"]);
    return {
      ...(isNatureGroup(group) ? { group } : {}),
      ...(typeof topic === "string" && topic ? { topic } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
      ...(Number.isFinite(rawPage) && rawPage > 1 ? { page: Math.floor(rawPage) } : {}),
    };
  },
  head: () => ({ meta: [
    { title: "Nature & Wildlife — Things to Do | NaTAA Gambia" },
    { name: "description", content: "Discover The Gambia’s birdlife, wildlife, forests, natural landscapes and islands." },
    { property: "og:title", content: "Nature & Wildlife — NaTAA Gambia" },
    { property: "og:description", content: "Explore birding, wildlife, natural landscapes, national parks, forests and islands across The Gambia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: NatureWildlifePage,
});

function PhotoCredit({ groupId }: { groupId: NatureGroupId }) {
  const photo = natureGroupPhoto(groupId);
  if (!photo) return <>Photo coming soon</>;
  return <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a>;
}

function CategoryCard({ groupId, priority = false }: { groupId: NatureGroupId; priority?: boolean }) {
  const group = natureGroup(groupId);
  const photo = natureGroupPhoto(groupId);
  const Icon = groupIcons[groupId];
  return <figure className="nwg-category">
    <Link to="." search={{ group: groupId }} className="nwg-category-link" aria-label={`Explore ${group.name}`}>
      <span className="nwg-category-photo">
        {photo ? <img src={photo.url} alt={photo.alt} width={620} height={400} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" /> : <Icon aria-hidden="true" />}
      </span>
      <strong>{group.name}</strong>
    </Link>
    <figcaption><PhotoCredit groupId={groupId} /></figcaption>
  </figure>;
}

function BackLink() {
  return <Link to="." search={{}} className="nwg-back"><ArrowLeft aria-hidden="true" />Back to Nature &amp; Wildlife</Link>;
}

function NatureWildlifePage() {
  const { group, topic, q, page = 1 } = Route.useSearch();
  return <div className="min-h-screen bg-background"><SiteHeader />
    {group ? <NatureCollection groupId={group} topic={topic} q={q ?? ""} page={page} /> : <NatureOverview />}
    <HomeFooter />
  </div>;
}

function NatureOverview() {
  return <main className="nwg-main">
    <div className="nwg-crumb"><Link to="/things-to-do">Things to Do</Link> / Nature &amp; Wildlife</div>
    <h1>Nature &amp; Wildlife</h1>
    <p className="nwg-lead">Discover The Gambia’s birdlife, wildlife, forests, natural landscapes and islands.</p>
    <section className="nwg-cards" aria-label="Nature and wildlife collections">
      {natureGroups.map((group, index) => <CategoryCard key={group.id} groupId={group.id} priority={index === 0} />)}
    </section>
    <footer className="nwg-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main>;
}

function NatureCollection({ groupId, topic, q = "", page }: { groupId: NatureGroupId; topic?: string | undefined; q?: string; page: number }) {
  const group = natureGroup(groupId);
  const photo = natureGroupPhoto(groupId);
  const topics = natureGroupTopics(groupId);
  const safeTopic = topic && topics.includes(topic) ? topic : undefined;
  const matches = filterNatureWildlife(groupId, { ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}) });
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const visible = matches.slice(0, currentPage * pageSize);
  const navigate = Route.useNavigate();
  return <main className="nwg-main nwg-detail">
    <BackLink />
    <figure className="nwg-hero">
      {photo ? <img src={photo.url} alt={photo.alt} width={1440} height={470} fetchPriority="high" decoding="async" /> : <div className="nwg-hero-empty">Photograph coming soon</div>}
      <figcaption><PhotoCredit groupId={groupId} /></figcaption>
    </figure>
    <section className="nwg-intro"><h1>{group.name} in The Gambia</h1><p>{group.description}</p></section>
    <section className="nwg-details" aria-labelledby="nwg-explore-title">
      <h2 id="nwg-explore-title">Explore {group.name.toLocaleLowerCase()}</h2>
      <nav className="nwg-filters" aria-label={`${group.name} topics`}>
        <Link to="." search={{ group: groupId, ...(q ? { q } : {}) }} className={!safeTopic ? "active" : ""} aria-current={!safeTopic ? "true" : undefined}>All</Link>
        {topics.map(value => <Link key={value} to="." search={{ group: groupId, topic: value, ...(q ? { q } : {}) }} className={safeTopic === value ? "active" : ""} aria-current={safeTopic === value ? "true" : undefined}>{value}</Link>)}
      </nav>
      <div className="nwg-searchline">
        <label><span className="sr-only">Search {group.name.toLocaleLowerCase()}</span><input className="nwg-search" type="search" value={q} placeholder={`Search ${group.name.toLocaleLowerCase()}`} onChange={event => void navigate({ to: ".", search: { group: groupId, ...(safeTopic ? { topic: safeTopic } : {}), ...(event.target.value ? { q: event.target.value } : {}) }, replace: true, resetScroll: false })} /></label>
        <p className="nwg-status" role="status">{matches.length} {matches.length === 1 ? "result" : "results"}{visible.length < matches.length ? ` · showing ${visible.length}` : ""}</p>
      </div>
      {visible.length ? <div className="nwg-place-grid">{visible.map(site => {
        const sitePhoto = site.photos[0];
        return <figure className="nwg-place" key={site.key}><SiteCard site={site} label={primaryType(site)} /><figcaption>{sitePhoto ? <a href={sitePhoto.source} target="_blank" rel="noopener noreferrer">{sitePhoto.credit}</a> : "Photo coming soon"}</figcaption></figure>;
      })}</div> : <div className="nwg-empty"><h3>No places match this search</h3><p>Try another name or return to all topics.</p><Link to="." search={{ group: groupId }}>Show all {group.name.toLocaleLowerCase()}</Link></div>}
      {visible.length < matches.length && <div className="nwg-more"><Link to="." search={{ group: groupId, ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}), page: currentPage + 1 }} resetScroll={false}>See more options <ArrowDown aria-hidden="true" /></Link><Link to="." search={{ group: groupId, ...(safeTopic ? { topic: safeTopic } : {}), ...(q ? { q } : {}), page: pageCount }} resetScroll={false}>See all {matches.length}</Link></div>}
    </section>
    <section className="nwg-band"><h2>Explore other nature &amp; wildlife experiences</h2><div className="nwg-other-cards">{natureGroups.filter(item => item.id !== groupId).map(item => <CategoryCard key={item.id} groupId={item.id} />)}</div></section>
    <BackLink />
    <footer className="nwg-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main>;
}
