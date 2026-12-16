import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { BookingRequest } from "@/components/experience/BookingRequest";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { ImmersiveShell, PhotoCredit } from "@/components/experience/immersive";
import { ChallengeButton } from "@/components/challenge/ChallengeButton";
import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { expKey } from "@/lib/challenge";
import { culinaryExperiences, culinaryModeColours, culinarySection, ingredientsHeading } from "@/lib/culinary";
import { modes, type ModeId } from "@/lib/cultural-immersive";
import { expSlug, photoCredit, type TraditionalExp } from "@/lib/experience";

const CHAPTER_MS = 25000;

/** Story-first profile for a food experience: the story, then the four chapters, then choices and booking. */
export function CulinaryProfile({ exp: e }: { exp: TraditionalExp }) {
  const list = culinaryExperiences(), i = list.findIndex(o => o.id === e.id);
  const prev = list[i - 1], next = list[i + 1];
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reading, setReading] = useState(false);
  const [mode, setMode] = useState<ModeId | "">("");
  const journey = useRef<HTMLElement>(null);
  useEffect(() => { setChapter(0); setPlaying(false); setReading(false); setMode(""); }, [e.id]);
  useEffect(() => {
    if (!playing || reading) return;
    const timer = window.setTimeout(() => setChapter(n => (n + 1) % e.chapters.length), CHAPTER_MS);
    return () => window.clearTimeout(timer);
  }, [playing, reading, chapter, e.chapters.length]);
  const current = e.chapters[chapter];
  const scene = e.gallery[chapter - 1] ?? e.photo;
  const chosen = modes.find(item => item.id === mode);
  const begin = () => { setChapter(0); setReading(false); setPlaying(true); journey.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  return <ImmersiveShell className="cul-main cul-profile">
    <div style={{ "--accent": culinarySection(e.subCode)?.tone ?? "#E66B19" } as CSSProperties}>
      <header className="cul-phero">
        <div><small>{e.id} · {e.sub}</small><h1>{e.title}</h1><p>{e.subtitle}</p><a href="#story">Discover the story <ArrowDown aria-hidden="true" /></a></div>
        {e.photo && <img src={e.photo.url} alt="" width={800} height={420} fetchPriority="high" decoding="async" />}
      </header>
      <p className="cul-credit"><PhotoCredit photo={e.photo} /></p>
      <Link to="/experience/traditional/$collection" params={{ collection: "b" }} search={{}} className="cul-back"><ArrowLeft aria-hidden="true" />Traditional Food &amp; Culinary Experiences</Link>
      <section className="cul-story" id="story">
        <div className="cul-kicker">THE STORY · BEFORE YOU BEGIN</div>
        <h2>{e.title}</h2>
        <p className="cul-lead">{e.intro}</p>
        <div className="cul-invite"><span>From local knowledge to shared flavours, discover the experience through four chapters.</span>
          <button type="button" className="cul-primary" onClick={begin}>Begin Your Culinary Journey <ArrowDown aria-hidden="true" /></button></div>
        <SocialShareButton label="Share this experience" card={{ title: e.title, when: e.id, place: "The Gambia", label: "Authentic experience", photoUrl: e.photo?.url, credit: photoCredit(e.photo) }} />
      </section>
      <section id="journey" ref={journey} className="cul-journey"><small>FOUR CHAPTERS · ONE CULINARY JOURNEY</small><h2>Discover the experience</h2>
        <div className="cul-stage">{e.chapters.map((ch, n) => <button key={ch.title} type="button" aria-pressed={n === chapter} onClick={() => setChapter(n)}><span>Chapter {n + 1}</span>{ch.title}</button>)}</div>
        <div className="cul-cinema">
          <figure>{scene && <img src={scene.url} alt={scene.label ?? e.title} width={700} height={350} loading="lazy" decoding="async" />}<figcaption><PhotoCredit photo={scene} /></figcaption></figure>
          <div aria-live="polite"><small>Chapter {chapter + 1} of {e.chapters.length}</small><h3>{current?.title}</h3><p>{current?.text}</p></div>
        </div>
        <div className="cul-controls">
          <button type="button" onClick={() => setPlaying(value => !value)}>{playing ? "Pause journey" : "Play journey"}</button>
          <button type="button" onClick={() => { setReading(value => !value); setPlaying(false); }}>{reading ? "Hide full reading" : "Read all chapters"}</button>
        </div>
        {reading && <div>{e.chapters.map((ch, n) => <article key={ch.title} className="cul-box"><h3>{n + 1}. {ch.title}</h3><p>{ch.text}</p></article>)}</div>}
      </section>
      <section className="cul-box"><h2>{ingredientsHeading(e.subCode)}</h2>
        <p>Discover the ingredients and equipment with your host. Exact ingredients, quantities and traditional tools vary by household; the detailed list is to be confirmed with a local cook.</p>
        <p>Tell your host about allergies and dietary requirements before booking.</p></section>
      {e.gallery.length > 0 && <section className="cul-box"><h2>Gallery</h2><div className="exp-cards">{e.gallery.map(g => <ExpFigure key={g.file} photo={g} alt={g.label ?? e.title} />)}</div></section>}
      <section className="cul-box"><h2>Make it your own</h2>
        <div className="cul-choices">{modes.map(item => <button key={item.id} type="button" style={{ background: culinaryModeColours[item.id] }} aria-pressed={mode === item.id} onClick={() => setMode(item.id)}>{item.label}<small>{item.meaning}</small></button>)}</div>
        <p aria-live="polite">{chosen ? `Your preference: ${chosen.label}. Your host will confirm arrangements when you book.` : "Choose your preferred way to experience Gambian food culture."}</p></section>
      <section className="cul-box cul-green"><h2>A Welcoming Culinary Experience</h2>
        <p>Discover the warmth of Gambian hospitality through local food, shared knowledge and meaningful encounters. Ask your host before taking photographs.</p>
        <a href="#booking" className="cul-primary">Book This Experience <ArrowRight aria-hidden="true" /></a></section>
      <section className="cul-box cul-green"><h2>My NaTAA Gambia Challenge</h2>
        <p>Have you experienced this? Add it to your personal journey through The Gambia. It is saved on this device.</p>
        <div className="cul-actions"><ChallengeButton itemKey={expKey(e.id)} kind="experience" /><Link to="/challenge" className="cul-link">My NaTAA Gambia Challenge <ArrowRight aria-hidden="true" /></Link></div></section>
      <section className="cul-box cul-booking" id="booking"><h2>Your Gambian culinary experience starts here</h2>
        <p>Request your preferred date and participation style. Availability and pricing are confirmed by the host.</p>
        <p><strong>Availability &amp; access:</strong> {e.access}</p>
        <BookingRequest key={e.id} experience={e} mode={mode} notesLabel="Dietary needs, allergies & special requests" /></section>
      <nav className="cul-nav" aria-label="More culinary experiences">
        {prev ? <Link to="/experience/$id" params={{ id: expSlug(prev.id) }}><ArrowLeft aria-hidden="true" />{prev.title}</Link> : <span />}
        <Link to="/experience/traditional/$collection" params={{ collection: "b" }} search={{}}>All culinary experiences</Link>
        {next ? <Link to="/experience/$id" params={{ id: expSlug(next.id) }}>{next.title}<ArrowRight aria-hidden="true" /></Link> : <span />}
      </nav>
    </div>
  </ImmersiveShell>;
}
