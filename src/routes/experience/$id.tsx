import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { ChallengeButton } from "@/components/challenge/ChallengeButton";
import { expKey } from "@/lib/challenge";
import { expSlug, findCollection, findExp, photoCredit, traditional } from "@/lib/experience";

export const Route = createFileRoute("/experience/$id")({
  loader: ({ params }) => { const e = findExp(params.id); if (!e) throw notFound(); return e; },
  head: ({ loaderData }) => ({ meta: loaderData
    ? [{ title: `${loaderData.title} — Experience The Gambia | NaTAA Gambia` }, { name: "description", content: loaderData.intro }, { property: "og:title", content: loaderData.title }, { property: "og:description", content: loaderData.intro }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }, ...(loaderData.photo?.url.startsWith("https://") ? [{ property: "og:image", content: loaderData.photo.url }, { name: "twitter:image", content: loaderData.photo.url }] : [])]
    : [{ title: "Experience The Gambia | NaTAA Gambia" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Experience not found</h1><Link to="/experience">Experience The Gambia</Link></main></div>,
  errorComponent: () => <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main"><h1>Something went wrong</h1><Link to="/experience">Experience The Gambia</Link></main></div>,
  component: ExperiencePage,
});

function ExperiencePage() {
  const e = Route.useLoaderData();
  const col = findCollection(e.collection);
  const siblings = traditional.filter(o => o.collection === e.collection);
  const i = siblings.findIndex(o => o.id === e.id);
  const prev = siblings[i - 1], next = siblings[i + 1];
  return <div className="min-h-screen bg-background"><SiteHeader />
    {e.photo && <header className="ttd-hero"><img src={e.photo.url} alt={e.title} width={1200} height={600} /><div className="ttd-hero-text"><p>{e.id} · {col?.name}</p><h1>{e.title}</h1><span>{e.subtitle}</span></div></header>}
    {e.photo && <p className="ttd-hero-credit exp-hero-credit"><a href={e.photo.page} target="_blank" rel="noreferrer">{photoCredit(e.photo)}</a></p>}
    <main className="tourism-main">
      <Link to="/experience/traditional/$collection" params={{ collection: e.collection.toLowerCase() }} className="editorial-back"><ArrowLeft />{col?.name}</Link>
      <div className="challenge-inline"><ChallengeButton itemKey={expKey(e.id)} kind="experience" /><Link to="/challenge">My NaTAA Gambia Challenge</Link></div>
      <SocialShareButton label="Share this experience" card={{ title: e.title, when: e.id, place: "The Gambia", label: "Authentic experience", photoUrl: e.photo?.url, credit: photoCredit(e.photo) }} />
      {e.sub && <p className="exp-eyebrow">{e.subCode} · {e.sub}</p>}
      <section className="ttd-lead"><h2>The story</h2><p>{e.intro}</p></section>
      <h2 className="ttd-h2">Four chapters of the experience</h2>
      <ol className="exp-chapters">{e.chapters.map((ch, n) => <li key={ch.title}><span>Chapter {n + 1}</span><strong>{ch.title}</strong><p>{ch.text}</p></li>)}</ol>
      {e.gallery.length > 0 && <><h2 className="ttd-h2">Gallery</h2><div className="exp-cards">{e.gallery.map(g => <ExpFigure key={g.file} photo={g} alt={g.label ?? e.title} />)}</div></>}
      <section className="exp-book">
        <div><p className="exp-eyebrow">Book This</p><h2>Interested in this experience?</h2><p>Our team connects you with vetted local hosts and families to confirm availability.</p></div>
        <dl><dt>Visitor access</dt><dd>{e.access}</dd><dt>Booking</dt><dd>Enquiry only — availability not confirmed yet.</dd></dl>
      </section>
      <nav className="exp-prevnext">
        {prev ? <Link to="/experience/$id" params={{ id: expSlug(prev.id) }}><ArrowLeft />{prev.title}</Link> : <span />}
        {next && <Link to="/experience/$id" params={{ id: expSlug(next.id) }}>{next.title}<ArrowRight /></Link>}
      </nav>
    </main></div>;
}
