import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, LayoutGrid } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { months, photoCredit } from "@/lib/experience";
import { CardLabels } from "@/components/tourism/CardLabels";
import { EventsCalendar } from "@/components/happening/EventsCalendar";
import { calendarSearch, type CalendarSelection } from "@/lib/events-calendar";

export const Route = createFileRoute("/experience/smiling-coast")({
  validateSearch: (s: Record<string, unknown>): CalendarSelection & { view?: string | undefined } => ({ ...calendarSearch(s), view: typeof s["view"] === "string" ? s["view"] : undefined }),
  head: () => ({ meta: [
    { title: "Smiling Coast Experience | NaTAA Gambia" },
    { name: "description", content: "Twelve months of festivals, living traditions, migratory wildlife, river expeditions and coastal retreats across The Gambia." },
    { property: "og:title", content: "Smiling Coast Experience | NaTAA Gambia" },
    { property: "og:description", content: "Twelve months of festivals, living traditions, wildlife and coastal retreats across The Gambia." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SmilingCoast,
});

const pillars = [
  ["The Warmth of Our People", "Hospitality is part of everyday Gambian life. From open doors and shared conversations to three unhurried rounds of Attaya or a communal plate of Domoda, human connection is at the heart of the experience."],
  ["The River That Shapes Our Heritage", "The River Gambia is the country’s defining geographical and cultural lifeline. Its winding waterways connect mangrove creeks, stone circles, historic trading towns, and centuries of shared history."],
  ["Peace, Belonging & Open Arms", "The Gambia’s welcoming spirit is reflected in its diverse communities, peaceful coexistence, and the immediate sense of belonging that visitors encounter from coastal villages to upriver towns."],
];

function SmilingCoast() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/experience" className="editorial-back"><ArrowLeft />Experience The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">03 · Smiling Coast Experience</p>
      <h1>Smiling Coast Experience</h1>
      <p className="directory-lede">Discover the living spirit of The Gambia—shaped by the gentle curve of the River Gambia, centuries of peaceful coexistence, and the everyday generosity of communities from the Atlantic shore to the Upper River.</p>
    </div>
    <section className="exp-story">
      <p className="exp-eyebrow">Our national identity</p>
      <blockquote>“Look at a map of West Africa, and you will see the River Gambia tracing a gentle curve through the land, like an open smile across the continent.”</blockquote>
      <p>Yet the true smile of The Gambia is not drawn on a map. It is lived.</p>
      <p>It is found in the warmth of a neighbour’s greeting, a mother’s invitation to share Attaya tea, the generosity of a shared meal, and the effortless connections between people. It is woven into the social fabric of communities that have welcomed the world for generations without losing their identity.</p>
      <p>The Smiling Coast is more than a slogan; it is our national signature—an expression of a way of life. Its meaning comes alive through three defining characteristics that shape every journey across the country.</p>
      <h2 className="ttd-h2">What Makes the Smile Real</h2>
      <div className="exp-pillars">{pillars.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      <blockquote>“The smile is our national signature: a reflection of a people whose doors, hearts and arms remain open to the world.”</blockquote>
    </section>
    <h2 className="ttd-h2" id="calendar">A Year on the Smiling Coast</h2>
    <p className="exp-sub">Explore twelve months of festivals, living traditions, migratory wildlife, river expeditions, and coastal retreats across The Gambia. Dates are not confirmed yet — check with organisers before travelling.</p>
    <MonthCalendar />
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}

const monthColors = ["#c0392b", "#d35400", "#e1a21b", "#7a9a1e", "#1e8449", "#138d75", "#1f7fb8", "#2e4fa3", "#6c3fa0", "#a93279", "#8e5a2b", "#0f2a4a"];

function MonthCard({ m, color }: { m: (typeof months)[number]; color: string }) {
  return <section className="sc-month" style={{ ["--mc" as string]: color }}>
    <header className="sc-month-head">
      <span className="sc-month-num">{m.num}</span>
      <div className="min-w-0"><p className="sc-month-name">{m.name}</p><h3>{m.headline}</h3><p className="sc-month-meta">{m.theme} · {m.season}</p></div>
    </header>
    <p className="sc-month-summary">{m.summary}</p>
    <Link className="social-share-trigger" to="/events" search={{ month: Number(m.num), year: 2026 }}>View {m.name} events & dates <ArrowRight size={16} /></Link>
    <div className="sc-photos">{m.items.map(it => <div className="sc-photo-item" key={it.title}><button type="button" key={it.title} className="sc-photo">
      <div className="labelled-media"><ExpFigure photo={it.photo} alt={it.title} /><CardLabels label={m.theme.replace(/^Theme:\s*/, "")} /></div>
      <strong>{it.title}</strong><span>{it.place}</span>
    </button><SocialShareButton card={{ title: it.title, when: `${m.name} · Seasonal experience; exact dates not confirmed`, place: it.place, label: "Smiling Coast experience", photoUrl: it.photo?.url, credit: photoCredit(it.photo), pageUrl: `/experience/smiling-coast?month=${m.num}` }} /></div>)}</div>
  </section>;
}

function MonthCalendar() {
  const selection = Route.useSearch(); const navigate = Route.useNavigate();
  const active = (selection.month ?? 12) - 1;
  const fullYear = selection.view === "year";
  const eventView = selection.view === "events";
  const set = (value: Partial<typeof selection>) => { void navigate({ to: ".", search: prev => ({ ...prev, ...value }), resetScroll: false }); };
  const m = months[active]!;
  return <div className="sc-cal">
    <div className="sc-views">
      <button type="button" className={!fullYear && !eventView ? "active" : ""} onClick={() => set({ view: undefined })}><CalendarDays />Month Spotlight</button>
      <button type="button" className={fullYear ? "active" : ""} onClick={() => set({ view: "year" })}><LayoutGrid />View Full Year (12 Months)</button>
      <button type="button" className={eventView ? "active" : ""} onClick={() => set({ view: "events" })}><CalendarDays />Events Calendar</button>
    </div>
    {eventView ? <EventsCalendar embedded selection={selection} onChange={value => set(value)} /> : <>
    <div className="sc-pills" role="tablist" aria-label="Months">{months.map((mm, i) => <button key={mm.num} type="button" role="tab" aria-selected={!fullYear && i === active}
      className={!fullYear && i === active ? "sc-pill active" : "sc-pill"} style={{ ["--mc" as string]: monthColors[i] }}
      onClick={() => set({ month: i + 1, view: undefined, day: undefined })}><b>{mm.short}</b><small>{mm.num}</small></button>)}</div>
    {fullYear ? months.map((mm, i) => <MonthCard key={mm.num} m={mm} color={monthColors[i]!} />) : <>
      <MonthCard key={m.num} m={m} color={monthColors[active]!} />
      <div className="sc-nav">
        <button type="button" onClick={() => set({ month: (active + 11) % 12 + 1, day: undefined })}><ArrowLeft />{months[(active + 11) % 12]!.name}</button>
        <button type="button" onClick={() => set({ month: (active + 1) % 12 + 1, day: undefined })}>{months[(active + 1) % 12]!.name}<ArrowRight /></button>
      </div>
    </>}
    </>}
  </div>;
}
