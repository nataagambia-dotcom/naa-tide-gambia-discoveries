import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { accent, collectionIcons, ExperienceTile, ImmersiveShell, PhotoCredit } from "@/components/experience/immersive";
import { collectionMeta, matchesExperience } from "@/lib/cultural-immersive";
import { StoryCollectionPage } from "@/components/experience/StoryCollectionPage";
import { storyCollectionFor, validateStorySearch } from "@/lib/story-registry";
import { collectionCover, expCollections, findCollection, subsections } from "@/lib/experience";

export const Route = createFileRoute("/experience/traditional/$collection")({ staticData: { sitemap: true },
  validateSearch: validateStorySearch,
  loader: ({ params }) => { const c = findCollection(params.collection); if (!c) throw notFound(); return c; },
  head: ({ loaderData }) => { const cover = loaderData ? collectionCover(loaderData.code) : null; return { meta: loaderData
    ? [{ title: `${loaderData.name} — Experience The Gambia | NaTAA Gambia` }, { name: "description", content: `${loaderData.count} traditional and cultural experiences in The Gambia.` }, { property: "og:title", content: `${loaderData.name} — NaTAA Gambia` }, { property: "og:description", content: `${loaderData.count} traditional and cultural experiences in The Gambia.` }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }, ...(cover?.url.startsWith("https://") ? [{ property: "og:image", content: cover.url }, { name: "twitter:image", content: cover.url }] : [])]
    : [{ title: "Experience The Gambia | NaTAA Gambia" }, { name: "robots", content: "noindex" }] }; },
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Collection not found</h1><Link to="/experience">Experience The Gambia</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/experience">Experience The Gambia</Link></main></div>,
  component: CollectionPage,
});

function CollectionPage() {
  const c = Route.useLoaderData();
  const search = Route.useSearch();
  const story = storyCollectionFor(c.code);
  return story ? <StoryCollectionPage collection={story} search={search} /> : <StandardCollection q={search.q ?? ""} />;
}

function StandardCollection({ q }: { q: string }) {
  const c = Route.useLoaderData();
  const navigate = useNavigate();
  const meta = collectionMeta[c.code];
  const cover = collectionCover(c.code);
  const subs = subsections(c.code).map(s => ({ ...s, items: s.items.filter(e => matchesExperience(e, q)) }));
  const shown = subs.reduce((sum, s) => sum + s.items.length, 0);
  const sectioned = subs.length > 1;
  return <ImmersiveShell>
    <div style={accent(c.code)}>
      <Link to="/experience/cultural-immersive" search={{}} className="cie-back"><ArrowLeft aria-hidden="true" />All immersive collections</Link>
      <section className="cie-collection-hero">
        {cover && <img src={cover.url} alt="" width={1500} height={340} fetchPriority="high" decoding="async" />}
        <div><span className="cie-tag">COLLECTION {c.code}</span><h2>{c.name}</h2><h1>{meta?.headline ?? c.name}</h1><p>{meta?.intro}</p></div>
        <div className="cie-count"><b>{c.count}</b><span>{c.count === 1 ? "Experience" : "Experiences"}</span></div>
      </section>
      <p className="cie-credit"><PhotoCredit photo={cover} /></p>
      {sectioned && <nav className="cie-food-nav" aria-label="Culinary subsections">{subs.map(s => <a key={s.name} href={`#${s.code}`}>{s.name}</a>)}</nav>}
      <div className="cie-collection-search">
        <input type="search" value={q} placeholder="Search within this collection…" aria-label="Search within this collection"
          onChange={event => void navigate({ to: "/experience/traditional/$collection", params: { collection: c.code.toLowerCase() }, search: event.target.value ? { q: event.target.value } : {}, replace: true, resetScroll: false })} />
        <span role="status">{shown} {shown === 1 ? "experience" : "experiences"} shown</span>
      </div>
      {subs.map(s => <section key={s.name} id={s.code || undefined} className="cie-section">
        <h2>{sectioned ? s.name : "Discover the experiences"}</h2>
        {s.items.length ? <div className="cie-tiles">{s.items.map(e => <ExperienceTile key={e.id} exp={e} />)}</div> : <p className="cie-empty">No matching experiences{sectioned ? " in this section" : ""}.</p>}
      </section>)}
      <h2 className="cie-journey-title">Continue Your Cultural Journey</h2>
      <div className="cie-journey">{expCollections.filter(o => o.code !== c.code).map(o => { const Icon = collectionIcons[o.code] ?? BookOpen; return <Link key={o.code} to="/experience/traditional/$collection" params={{ collection: o.code.toLowerCase() }} search={{}} style={accent(o.code)}>
        <Icon aria-hidden="true" /><b>{o.name}</b><small>{o.count} {o.count === 1 ? "experience" : "experiences"} <ArrowRight aria-hidden="true" /></small>
      </Link>; })}</div>
    </div>
  </ImmersiveShell>;
}
