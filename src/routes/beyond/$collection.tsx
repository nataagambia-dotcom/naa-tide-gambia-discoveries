import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link, notFound, ClientOnly, useLocation } from "@tanstack/react-router";
import { lazy, Suspense, useMemo, useState } from "react";
import { ArrowLeft, Clock, MapPin, Navigation, ExternalLink } from "lucide-react";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { beyondChapters, beyondCollections, beyondCover, findBeyond, type BeyondBlock, type BeyondItem, type BeyondPhoto } from "@/lib/beyond";
import { findSite, tourismSites } from "@/lib/tourism";
import { SiteCard } from "@/components/tourism/SiteCard";
import { primaryType } from "@/lib/site-types";
import { Button } from "@/components/ui/button";
import { SeeMore } from "@/components/SeeMore";
import { SitePreviewDialog } from "@/components/beyond/SitePreviewDialog";
import { escapeChapters, escapeDestinations, escapeGroups, escapeMapLink } from "@/lib/nearby-escapes";

const NearbyEscapesMap = lazy(() => import("@/components/beyond/NearbyEscapesMap"));

export const Route = createFileRoute("/beyond/$collection")({ staticData: { sitemap: true },
  validateSearch: z.object({ group: z.enum(["little-ghana", "cross-border", "southern-senegal", "dakar", "extended"]).optional().catch(undefined) }),
  loader: ({ params }) => { const c = findBeyond(params.collection); if (!c) throw notFound(); return c; },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Gambia Beyond | NaTAA Gambia" }, { name: "robots", content: "noindex" }] };
    const p = beyondCover(loaderData);
    const d = `${loaderData.subtitle}. ${loaderData.line}`;
    return { meta: [
      { title: `${loaderData.title} — Gambia Beyond | NaTAA Gambia` }, { name: "description", content: d },
      { property: "og:title", content: `${loaderData.title} — NaTAA Gambia` }, { property: "og:description", content: d },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      ...(p?.url.startsWith("https://") ? [{ property: "og:image", content: p.url }, { name: "twitter:image", content: p.url }] : []),
    ] };
  },
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Journey not found</h1><Link to="/beyond">All of Gambia Beyond</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/beyond">All of Gambia Beyond</Link></main></div>,
  component: BeyondCollectionPage,
});

function Photo({ p, eager }: { p: BeyondPhoto; eager?: boolean }) {
  return <figure className="by-photo"><img src={p.url} alt={p.alt} loading={eager ? "eager" : "lazy"} width={900} height={640} onError={event => { if (p.originalUrl && event.currentTarget.src !== p.originalUrl) event.currentTarget.src = p.originalUrl; }} />
    <figcaption>{p.context && <strong>{p.context} · </strong>}<a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a></figcaption></figure>;
}

/** Working-register IDs in the files differ from permanent manuscript IDs, so they are not shown. */
const cleanMeta = (m?: string) => (m ?? "").split(" · ").filter(s => !/nataa|working id|working record|parent attraction|related .*asset/i.test(s)).join(" · ");

function ItemCard({ it, n }: { it: BeyondItem; n: number }) {
  const site = it.siteKey ? findSite(it.siteKey) : undefined;
  const meta = cleanMeta(it.meta);
  const destinationHref = escapeMapLink(it.id);
  const mapHref = destinationHref ?? (it.coords ? `https://www.google.com/maps/search/?api=1&query=${it.coords[0]},${it.coords[1]}` : undefined);
  return <article id={it.id} className="by-item">
    {site ? <div className="by-item-media by-item-media--card"><SiteCard site={site} label={site.categoryLabel ?? primaryType(site, tourismSites)} /></div> : it.photos[0] && <div className="by-item-media"><Photo p={it.photos[0]} eager={n < 2} /><CardLabels label={it.label || "Gambia Beyond"} /></div>}
    <div className="by-item-body">
      <p className="by-label">{it.label}</p>
      <h3>{it.title}</h3>
      {meta && <p className="by-meta"><MapPin aria-hidden="true" />{meta}</p>}
      {site && <SitePreviewDialog site={site} />}
      {it.time && <p className="by-time"><Clock aria-hidden="true" />{it.time}</p>}
      {it.hook && <p className="by-hook">{it.hook}</p>}
      <div className="by-story-content">
      {it.paras.map((t, i) => <p key={i}>{t}</p>)}
      {it.bullets && <ul className="by-bullets">{it.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
      {it.howTo && <div className="by-howto"><strong>How to Get There</strong><p>{it.howTo}</p></div>}
      {it.photos.length > 1 && <div className="by-extra-photos">{it.photos.slice(1, 3).map(p => <Photo key={p.source} p={p} />)}</div>}
      </div>
      <div className="by-actions">
        {it.directions && <Button asChild variant="outline"><a href={it.directions} target="_blank" rel="noopener noreferrer"><Navigation />Get directions</a></Button>}
        {mapHref && <Button asChild variant="outline"><a href={mapHref} target="_blank" rel="noopener noreferrer"><ExternalLink />{destinationHref ? "Open in Google Maps" : "Map · approximate location"}</a></Button>}
      </div>
    </div>
  </article>;
}

function JourneyChapter({ chapter, index, renderBlock }: { chapter: { id: string; title: string; paras: string[]; blocks: BeyondBlock[] }; index: number; renderBlock: (block: BeyondBlock, index: number) => React.ReactNode }) {
  const [limit, setLimit] = useState(6);
  const hash = useLocation({ select: location => location.hash });
  const itemCount = chapter.blocks.filter(block => block.type === "item").length;
  const linkedItem = chapter.blocks.some(block => block.type === "item" && block.id === hash);
  const shown = Math.min(linkedItem ? itemCount : limit, itemCount);
  let seen = 0;
  const visibleBlocks = shown === itemCount ? chapter.blocks : chapter.blocks.filter(block => {
    if (block.type === "item") seen += 1;
    return seen <= shown;
  });
  return <section id={chapter.id} className={`by-chapter by-chapter-tone-${index % 4}`}>
    <header className="by-chapter-heading"><span>{String(index + 1).padStart(2, "0")}</span><h2>{chapter.title}</h2></header>
    {chapter.paras.length > 0 && <div className="by-chapter-copy">{chapter.paras.map((text, i) => <p key={i}>{text}</p>)}</div>}
    <div className="by-place-grid">{visibleBlocks.map(renderBlock)}</div>
    {shown < itemCount && <SeeMore shown={shown} total={itemCount} onMore={() => setLimit(limit + 6)} onAll={() => setLimit(itemCount)} />}
  </section>;
}

function BeyondCollectionPage() {
  const c = Route.useLoaderData();
  const { group } = Route.useSearch();
  const navigate = Route.useNavigate();
  const nearby = c.slug === "nearby-escapes";
  const idx = beyondCollections.findIndex(o => o.slug === c.slug);
  const cover = beyondCover(c);
  const byId = new Map(c.items.map(i => [i.id, i]));
  const { introduction, chapters: allChapters } = beyondChapters(c);
  const chapters = nearby ? escapeChapters(c, group ?? "") : allChapters.filter(chapter => chapter.blocks.some(b => b.type === "item"));
  const overviewChapters = allChapters.filter(chapter => !chapter.blocks.some(b => b.type === "item"));
  const destinationIds = useMemo(() => escapeGroups.filter(g => !group || g.id === group).flatMap(g => g.items), [group]);
  const pinPhotos = useMemo(() => Object.fromEntries(c.items.flatMap(i => i.photos[0] ? [[i.id, i.photos[0]] as const] : [])), [c]);
  let n = 0;
  const renderBlock = (b: BeyondBlock, i: number) => {
    if (b.type === "p") return <p key={i} className="by-p">{b.text}</p>;
    if (b.type === "note") return <p key={i} className="by-note">{b.text}</p>;
    if (b.type !== "item") return null;
    const it = byId.get(b.id);
    return it ? <ItemCard key={b.id} it={it} n={n++} /> : null;
  };
  return <div className={`min-h-screen bg-background by-tone-${idx}`}><SiteHeader />
    <header className="by-hero">{cover && <img src={cover.url} alt={cover.alt || c.title} width={1600} height={700} onError={event => { if (cover.originalUrl && event.currentTarget.src !== cover.originalUrl) event.currentTarget.src = cover.originalUrl; }} />}
      <div className="by-hero-text"><p>Gambia Beyond · {String(idx + 1).padStart(2, "0")}</p><h1>{c.title}</h1><span>{c.subtitle}</span><em>{c.line}</em></div></header>
    {cover && <p className="ttd-hero-credit by-hero-credit"><a href={cover.source} target="_blank" rel="noopener noreferrer">{cover.credit}</a></p>}
    <main className="tourism-main by-main">
      <Link to="/beyond" className="editorial-back"><ArrowLeft />All of Gambia Beyond</Link>
      <section className="by-editorial-intro" aria-labelledby="beyond-story-title"><p className="by-label">Discover the story of {c.title}</p><h2 id="beyond-story-title">{c.line}</h2><div className="by-intro-copy">{introduction.map(renderBlock)}{overviewChapters.map((chapter, oi) => <section key={chapter.id} id={chapter.id} className={`by-overview by-overview-${oi % 3}`}><h3 className="by-h2">{chapter.title}</h3>{chapter.paras.map((text, i) => <p className="by-p" key={i}>{text}</p>)}{chapter.blocks.map(renderBlock)}</section>)}</div></section>
      {nearby && <p className="by-note"><Link to="/beyond/senegambia">Nearby Escapes: Senegambia</Link> — start in The Gambia and continue to Senegal by sea, air or road.</p>}
      {nearby ? <div className="escape-filter-bar"><h2 className="by-h2">Filter destinations</h2><nav className="escape-filters" aria-label="Destination filters"><Button variant="outline" aria-pressed={!group} onClick={() => void navigate({ search: {}, resetScroll: false })}>All destinations</Button>{escapeGroups.map(g => <Button key={g.id} variant="outline" aria-pressed={group === g.id} onClick={() => void navigate({ search: { group: g.id as "little-ghana" | "cross-border" | "southern-senegal" | "dakar" | "extended" }, resetScroll: false })}>{g.title}</Button>)}</nav></div> : chapters.length > 1 && <nav className="by-chapter-nav" aria-label="Journey chapters">{chapters.map((chapter, i) => <Button key={chapter.id} asChild variant="outline" className={`by-chapter-nav-tone-${i % 4}`}><a href={`#${chapter.id}`}><span>{String(i + 1).padStart(2, "0")}</span>{chapter.title}</a></Button>)}</nav>}
{nearby && <section className="by-destinations" aria-labelledby="destination-map-heading">
        <div className="by-collection-heading"><h2 id="destination-map-heading">Nearby Escapes — Destination Map</h2><span>{c.items.length} destinations</span></div>
        <p>Tap a photo pin to preview the destination.</p>
        
        <ClientOnly fallback={<div className="escape-map-placeholder">Loading destination map…</div>}><Suspense fallback={<div className="escape-map-placeholder">Loading destination map…</div>}><NearbyEscapesMap ids={destinationIds} photos={pinPhotos} /></Suspense></ClientOnly>
        <p className="by-note">Map pins indicate destination areas, not entrances. Use Google Maps and local guides for arrival details.</p>
      </section>}
      <div className="by-flow">{chapters.map((chapter, i) => <JourneyChapter key={`${c.slug}:${chapter.id}`} chapter={chapter} index={i} renderBlock={renderBlock} />)}</div>

      {nearby && <section className="by-destinations by-destination-index" aria-labelledby="destination-list-heading"><h2 id="destination-list-heading" className="by-h2">Open a destination in Google Maps</h2><p>Select a destination below to open its location in Google Maps.</p><div className="escape-destination-list">{chapters.map(chapter => <section key={chapter.id}><h3>{chapter.title}</h3>{chapter.blocks.map(block => { if (block.type !== "item") return null; const d = escapeDestinations[block.id]; const href = escapeMapLink(block.id); return d && href ? <Button asChild variant="ghost" key={block.id}><a href={href} target="_blank" rel="noopener noreferrer"><MapPin /><span><strong>{d.name}</strong><small>{d.summary}</small></span><ExternalLink /></a></Button> : null; })}</section>)}</div></section>}
      <h2 className="by-h2 by-more-collections">More Gambia Beyond collections</h2>
<nav className="by-collection-tabs" aria-label="Gambia Beyond collections">{beyondCollections.map((o, i) => <Link key={o.slug} to="/beyond/$collection" params={{ collection: o.slug }} className={`by-ctab by-ctab-${i}`} aria-current={o.slug === c.slug ? "page" : undefined}><span>{String(i + 1).padStart(2, "0")}</span>{o.title}</Link>)}</nav>
</main></div>;
}
