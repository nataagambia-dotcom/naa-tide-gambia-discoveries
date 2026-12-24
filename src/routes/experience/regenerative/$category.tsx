import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { findRegen, photoCredit, regenerative } from "@/lib/experience";

export const Route = createFileRoute("/experience/regenerative/$category")({ staticData: { sitemap: true },
  loader: ({ params }) => { const r = findRegen(params.category); if (!r) throw notFound(); return r; },
  head: ({ loaderData }) => ({ meta: loaderData
    ? [{ title: `${loaderData.title} — Regenerative Tourism | NaTAA Gambia` }, { name: "description", content: loaderData.tagline }, { property: "og:title", content: `${loaderData.title} — NaTAA Gambia` }, { property: "og:description", content: loaderData.tagline }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }]
    : [{ title: "Regenerative Tourism | NaTAA Gambia" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Category not found</h1><Link to="/experience/regenerative">Regenerative Experiences</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/experience/regenerative">Regenerative Experiences</Link></main></div>,
  component: RegenPage,
});

function RegenPage() {
  const r = Route.useLoaderData();
  return <div className="min-h-screen bg-background"><SiteHeader />
    {r.photo && <header className="ttd-hero"><img src={r.photo.url} alt={r.title} width={1200} height={600} /><div className="ttd-hero-text"><p>Regenerative Tourism · {r.id}</p><h1>{r.title}</h1><span>{r.tagline}</span></div></header>}
    {r.photo && <p className="ttd-hero-credit exp-hero-credit"><a href={r.photo.page} target="_blank" rel="noreferrer">{photoCredit(r.photo)}</a></p>}
    <main className="tourism-main">
      <Link to="/experience/regenerative" className="editorial-back"><ArrowLeft />Regenerative Experiences</Link>
      <SocialShareButton label="Share this experience" card={{ title: r.title, when: r.id, place: "The Gambia", label: "Regenerative experience", photoUrl: r.photo?.url, credit: photoCredit(r.photo) }} />
      <section className="ttd-lead"><h2>Why it matters</h2><p>{r.intro}</p></section>
      <h2 className="ttd-h2">Ways to take part</h2>
      <div className="exp-acts">{r.activities.map(a => <article key={a.title} className="exp-act">
        <div className="labelled-media"><ExpFigure photo={a.photo} alt={a.title} /><CardLabels label={r.title} /></div>
        <div><h3>{a.title}</h3><p>{a.text}</p>
          <SocialShareButton label="Share this activity" card={{ title: a.title, when: a.availability, place: a.hosts, label: "Regenerative activity", photoUrl: a.photo?.url, credit: photoCredit(a.photo) }} />
          <p className="exp-hosts"><strong>Local hosts:</strong> {a.hosts}</p>
          <p className="exp-avail"><strong>Availability:</strong> {a.availability}</p></div>
      </article>)}</div>
      <section className="exp-book"><div><p className="exp-eyebrow">Book This Activity</p><p>{r.booking.replace(/^Book This Activity:\s*/, "")}</p></div><dl><dt>Participation</dt><dd>{r.participation.replace(/^Participation:\s*/, "")}</dd></dl></section>
      <h2 className="ttd-h2">More regenerative experiences</h2>
      <div className="ttd-more">{regenerative.filter(o => o.slug !== r.slug).map(o => <Link key={o.slug} to="/experience/regenerative/$category" params={{ category: o.slug }}>{o.title}</Link>)}</div>
    </main></div>;
}
