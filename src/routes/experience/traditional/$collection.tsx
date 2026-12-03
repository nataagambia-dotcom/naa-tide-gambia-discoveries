import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { expCollections, expSlug, findCollection, subsections } from "@/lib/experience";

export const Route = createFileRoute("/experience/traditional/$collection")({
  loader: ({ params }) => { const c = findCollection(params.collection); if (!c) throw notFound(); return c; },
  head: ({ loaderData }) => ({ meta: loaderData
    ? [{ title: `${loaderData.name} — Experience The Gambia | NaTAA Gambia` }, { name: "description", content: `${loaderData.count} traditional and cultural experiences in The Gambia.` }, { property: "og:title", content: `${loaderData.name} — NaTAA Gambia` }, { property: "og:description", content: `${loaderData.count} traditional and cultural experiences in The Gambia.` }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }]
    : [{ title: "Experience The Gambia | NaTAA Gambia" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Collection not found</h1><Link to="/experience">Experience The Gambia</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/experience">Experience The Gambia</Link></main></div>,
  component: CollectionPage,
});

function CollectionPage() {
  const c = Route.useLoaderData();
  const subs = subsections(c.code);
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/experience" className="editorial-back"><ArrowLeft />Experience The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">Traditional & Cultural · Collection {c.code}</p>
      <div className="directory-title-row"><div><h1>{c.name}</h1></div><div className="collection-count"><strong>{c.count}</strong><span>experiences</span></div></div>
    </div>
    {subs.length > 1 && <nav className="ttd-filters" aria-label="Culinary subsections">{subs.map(s => <a key={s.name} href={`#${s.code}`} className="ttd-filter">{s.code} · {s.name}</a>)}</nav>}
    {subs.map(s => <section key={s.name} id={s.code || undefined} className="exp-subsection">
      {s.name && <h2 className="ttd-h2">{s.code} · {s.name}</h2>}
      <div className="exp-cards">{s.items.map(e => <Link key={e.id} to="/experience/$id" params={{ id: expSlug(e.id) }} className="exp-card">
        <div className="labelled-media"><ExpFigure photo={e.photo} alt={e.title} /><CardLabels label={s.name || c.name} /></div>
        <div><span className="exp-id">{e.id}</span><strong>{e.title}</strong><em>{e.subtitle}</em></div>
      </Link>)}</div>
    </section>)}
    <h2 className="ttd-h2">Other collections</h2>
    <div className="ttd-more">{expCollections.filter(o => o.code !== c.code).map(o => <Link key={o.code} to="/experience/traditional/$collection" params={{ collection: o.code.toLowerCase() }}>{o.name}</Link>)}</div>
  </main></div>;
}
