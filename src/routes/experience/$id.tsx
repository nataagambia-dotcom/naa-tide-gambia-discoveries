import { useEffect, useState, type CSSProperties } from "react";
import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { BookingRequest } from "@/components/experience/BookingRequest";
import { ImmersiveShell, PhotoCredit } from "@/components/experience/immersive";
import { ChallengeButton } from "@/components/challenge/ChallengeButton";
import { expKey } from "@/lib/challenge";
import { StoryProfile } from "@/components/experience/StoryProfile";
import { storyCollectionFor } from "@/lib/story-registry";
import { collectionMeta } from "@/lib/cultural-immersive";
import { expSlug, findCollection, findExp, photoCredit, traditional } from "@/lib/experience";

export const Route = createFileRoute("/experience/$id")({ staticData: { sitemap: true },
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
  const story = storyCollectionFor(e.collection);
  return story ? <StoryProfile exp={e} collection={story} /> : <StandardProfile />;
}

function StandardProfile() {
  const e = Route.useLoaderData();
  const col = findCollection(e.collection);
  const palette = collectionMeta[e.collection]?.palette ?? ["#160e16", "#241520", "#35222d", "#eac67e"];
  const siblings = traditional.filter(o => o.collection === e.collection);
  const i = siblings.findIndex(o => o.id === e.id);
  const prev = siblings[i - 1], next = siblings[i + 1];
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reading, setReading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  useEffect(() => { setChapter(0); setReading(false); setFormOpen(false); setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, [e.id]);
  const current = e.chapters[chapter];
  const scenePhoto = e.gallery[chapter - 1] ?? e.photo;
  const vars = { "--p-bg": palette[0], "--p-panel": palette[1], "--p-soft": palette[2], "--p-accent": palette[3] } as CSSProperties;
  return <ImmersiveShell className="cie-profile">
    <div style={vars} className="cie-profile-body">
      <Link to="/experience/traditional/$collection" params={{ collection: e.collection.toLowerCase() }} search={{}} className="cie-back"><ArrowLeft aria-hidden="true" />Back to collection</Link>
      <header className="cie-profile-hero">
        {e.photo && <img src={e.photo.url} alt="" width={1250} height={650} fetchPriority="high" decoding="async" />}
        <div><small>{e.id} · {col?.name}</small><h1>{e.title}</h1><h2>{e.subtitle}</h2>
          <div className="cie-hero-actions"><a href="#journey" className="cie-hero-link">Begin your journey <ArrowDown aria-hidden="true" /></a><a href="#booking" className="cie-hero-link cie-hero-book">Book This Experience <ArrowRight aria-hidden="true" /></a></div>
        </div>
      </header>
      <p className="cie-credit"><PhotoCredit photo={e.photo} /></p>
      <section className="cie-intro"><small>{e.sub ? `${e.subCode} · ${e.sub}` : "The story"}</small><h2>Discover the story</h2><p>{e.intro}</p>
        <SocialShareButton label="Share this experience" card={{ title: e.title, when: e.id, place: "The Gambia", label: "Authentic experience", photoUrl: e.photo?.url, credit: photoCredit(e.photo) }} />
      </section>
      <section id="journey" className="cie-journey-section"><small>Four chapters · One cultural journey</small><h2>Your cultural journey</h2>
        <div className="cie-cinema">
          <div className="cie-stages">{e.chapters.map((ch, n) => <button key={ch.title} type="button" className={n === chapter && !reading ? "active" : ""} aria-pressed={n === chapter && !reading} onClick={() => { setChapter(n); setPlaying(false); setReading(false); }}><span>0{n + 1}</span>{ch.title}</button>)}</div>
          {reading
            ? <div className="cie-static">{e.chapters.map((ch, n) => <article key={ch.title}><small>Chapter 0{n + 1}</small><h3>{ch.title}</h3><p>{ch.text}</p></article>)}</div>
            : <><div className="cie-track"><div key={chapter} className={playing ? "cie-bar is-playing" : "cie-bar"} onAnimationEnd={() => setChapter(n => (n + 1) % e.chapters.length)} /></div>
              <div className="cie-scene">
                <figure>{scenePhoto && <img src={scenePhoto.url} alt={scenePhoto.label ?? e.title} width={700} height={460} loading="lazy" decoding="async" />}<figcaption><PhotoCredit photo={scenePhoto} /></figcaption></figure>
                <div className="cie-scene-copy" aria-live="polite"><small>Chapter 0{chapter + 1} / 0{e.chapters.length}</small><h3>{current?.title}</h3><p>{current?.text}</p></div>
              </div></>}
          <div className="cie-controls">
            {!reading && <button type="button" onClick={() => setPlaying(value => !value)}>{playing ? "Pause journey" : "Play journey"}</button>}
            <button type="button" onClick={() => { setReading(value => !value); setPlaying(false); }}>{reading ? "Return to cinematic journey" : "Read all chapters"}</button>
          </div>
        </div>
      </section>
      {e.gallery.length > 0 && <section className="cie-gallery"><h2>Gallery</h2><div className="exp-cards">{e.gallery.map(g => <ExpFigure key={g.file} photo={g} alt={g.label ?? e.title} />)}</div></section>}
      <section className="cie-panel cie-welcome"><h3>A Welcoming Cultural Experience</h3>
        <p>Discover the warmth of Gambian hospitality and connect with the people who share their knowledge and traditions.</p>
        <p>Please be mindful of local customs and ask before taking photographs or recording.</p>
        <hr />
        <h3>My Experience Journey</h3>
        <p><strong>How much of The Gambia have you experienced?</strong> Have you experienced this tradition? Add it to your personal journey through The Gambia. It is saved on this device.</p>
        <div className="cie-actions"><ChallengeButton itemKey={expKey(e.id)} kind="experience" /><Link to="/challenge" className="cie-challenge-link">My NaTAA Gambia Challenge <ArrowRight aria-hidden="true" /></Link></div>
      </section>
      <section className="cie-panel cie-booking" id="booking"><small>Book your experience</small><h3>Your Gambian experience starts here.</h3>
        <p>Ready to make it happen? Tell us when you would like to visit, and we will help connect you with the relevant local hosts, guides or experience providers.</p>
        <hr />
        <div className="cie-booking-grid"><div><small>Availability & access</small><p>{e.access}</p></div><div><small>Booking & confirmation</small><p>A booking request asks the host to confirm availability, pricing and arrangements.</p></div></div>
        {formOpen ? <BookingRequest key={e.id} experience={e} /> : <div className="cie-actions"><button type="button" className="cie-gold" onClick={() => setFormOpen(true)}>Book This Experience <ArrowRight aria-hidden="true" /></button></div>}
        <p className="cie-muted">Submitting a request does not constitute a confirmed booking.</p>
      </section>
      <nav className="cie-prevnext" aria-label="More experiences in this collection">
        {prev ? <Link to="/experience/$id" params={{ id: expSlug(prev.id) }}><ArrowLeft aria-hidden="true" />{prev.title}</Link> : <span />}
        {next && <Link to="/experience/$id" params={{ id: expSlug(next.id) }}>{next.title}<ArrowRight aria-hidden="true" /></Link>}
      </nav>
    </div>
  </ImmersiveShell>;
}
