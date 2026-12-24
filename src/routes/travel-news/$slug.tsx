import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { findArticle, newsDate } from "@/lib/travel-news";

export const Route = createFileRoute("/travel-news/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const a = findArticle(params.slug); if (!a) throw notFound(); return a; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.title} | Gambia Travel News` }, { name: "description", content: loaderData.summary }] : [{ title: "Article | Gambia Travel News" }, { name: "robots", content: "noindex" }] }),
  errorComponent: () => <p className="tn-inner tn-page">This article could not be loaded.</p>,
  notFoundComponent: () => <div className="tn-inner tn-page"><p>Article not found.</p><Link to="/travel-news">Back to Gambia Travel News</Link></div>,
  component: Article,
});

function Article() {
  const a = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="tn-article">
        <Link to="/travel-news" className="tn-back"><ArrowLeft size={16} />Gambia Travel News</Link>
        <p className="tn-kicker">{a.category}</p>
        <h1>{a.title}</h1>
        <p className="tn-date"><CalendarDays size={15} />{newsDate(a.date)} · NaTAA Gambia</p>
        <img src={a.photo} alt="" width={1200} height={700} />
        <p className="tn-lead">{a.summary}</p>
        {a.body.map(p => <p key={p}>{p}</p>)}
        {a.sources.length > 0 && <section className="tn-sources" aria-label="Sources"><h2>Sources</h2><ul>{a.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></section>}
        <a href={a.to} className="tn-all">Continue exploring <ArrowRight size={16} /></a>
      </main>
    </div>
  );
}
