import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, MapPin, Navigation, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { anchorId, beyondCollections, beyondCover, findBeyond, type BeyondItem, type BeyondPhoto } from "@/lib/beyond";
import { findSite } from "@/lib/tourism";

export const Route = createFileRoute("/beyond/$collection")({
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
  return <figure className="by-photo"><img src={p.url} alt={p.alt} loading={eager ? "eager" : "lazy"} width={900} height={640} />
    <figcaption><a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a></figcaption></figure>;
}

/** Working-register IDs in the files differ from permanent manuscript IDs, so they are not shown. */
const cleanMeta = (m?: string) => (m ?? "").split(" · ").filter(s => !/nataa|working id|working record|parent attraction|related .*asset/i.test(s)).join(" · ");

function ItemCard({ it, n }: { it: BeyondItem; n: number }) {
  const site = it.siteKey ? findSite(it.siteKey) : undefined;
  const meta = cleanMeta(it.meta);
  const mapHref = it.coords ? `https://www.google.com/maps/search/?api=1&query=${it.coords[0]},${it.coords[1]}` : undefined;
  return <article id={it.id} className="by-item">
    <div className={`by-gallery by-gallery-${Math.min(it.photos.length, 3)}`}>{it.photos.slice(0, 3).map((p, i) => <Photo key={p.source} p={p} eager={n < 2 && i === 0} />)}</div>
    <div className="by-item-body">
      <p className="by-label">{it.label}</p>
      <h3>{it.title}</h3>
      {meta && <p className="by-meta"><MapPin aria-hidden="true" />{meta}</p>}
      {site && <Link to="/sites/$siteId" params={{ siteId: site.key }} className="by-site-link">{site.manuscriptId} · Open the full place page</Link>}
      {it.time && <p className="by-time"><Clock aria-hidden="true" />{it.time}</p>}
      {it.hook && <p className="by-hook">{it.hook}</p>}
      {it.paras.map((t, i) => <p key={i}>{t}</p>)}
      {it.bullets && <ul className="by-bullets">{it.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
      {it.howTo && <div className="by-howto"><strong>How to Get There</strong><p>{it.howTo}</p></div>}
      <div className="by-actions">
        {it.directions && <a href={it.directions} target="_blank" rel="noopener noreferrer"><Navigation />Google Maps — Get Directions</a>}
        {mapHref && <a href={mapHref} target="_blank" rel="noopener noreferrer"><ExternalLink />Open map ({it.coords?.[0]}, {it.coords?.[1]} · approx.)</a>}
      </div>
    </div>
  </article>;
}

function BeyondCollectionPage() {
  const c = Route.useLoaderData();
  const idx = beyondCollections.findIndex(o => o.slug === c.slug);
  const cover = beyondCover(c);
  const byId = new Map(c.items.map(i => [i.id, i]));
  let n = 0;
  return <div className={`min-h-screen bg-background by-tone-${idx}`}><SiteHeader />
    <header className="by-hero">{cover && <img src={cover.url} alt={cover.alt || c.title} width={1600} height={700} />}
      <div className="by-hero-text"><p>Gambia Beyond · {String(idx + 1).padStart(2, "0")}</p><h1>{c.title}</h1><span>{c.subtitle}</span><em>{c.line}</em></div></header>
    {cover && <p className="ttd-hero-credit by-hero-credit"><a href={cover.source} target="_blank" rel="noopener noreferrer">{cover.credit}</a></p>}
    <main className="tourism-main by-main">
      <Link to="/beyond" className="editorial-back"><ArrowLeft />All of Gambia Beyond</Link>
      <nav className="by-jump" aria-label="Jump to a place">{c.items.map(i => <a key={i.id} href={`#${i.id}`}>{i.title.split(" — ")[0]}</a>)}</nav>
      {c.slug === "nearby-escapes" && <figure className="by-map"><img src="/beyond/nearby-map.png" alt="Map of nearby escapes across The Gambia and Senegal" loading="lazy" width={1200} height={800} /><figcaption>Map image provided by NaTAA</figcaption></figure>}
      <div className="by-flow">{c.blocks.map((b, i) => {
        if (b.type === "p") return <p key={i} className="by-p">{b.text}</p>;
        if (b.type === "note") return <p key={i} className="by-note">{b.text}</p>;
        if (b.type === "heading") return <h2 key={i} id={anchorId(b.title)} className="by-h2">{b.title}</h2>;
        if (b.type === "section") return <section key={i} id={anchorId(b.title)} className="by-section"><h2>{b.title}</h2>{b.paras.map((t, j) => <p key={j}>{t}</p>)}</section>;
        const it = byId.get(b.id);
        return it ? <ItemCard key={b.id} it={it} n={n++} /> : null;
      })}</div>
      <h2 className="by-h2">More of Gambia Beyond</h2>
      <div className="ttd-more">{beyondCollections.filter(o => o.slug !== c.slug).map(o => <Link key={o.slug} to="/beyond/$collection" params={{ collection: o.slug }}>{o.title}</Link>)}</div>
    </main></div>;
}
