import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SeeMore } from "@/components/SeeMore";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { HappeningCard } from "@/components/happening/HappeningCard";
import { months } from "@/lib/experience";
import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { MonthlyEventsDownload } from "@/components/sharing/MonthlyEventsDownload";
import { happeningDate, happeningShareCard, datedHappenings, filterHappenings, happeningThemes, happenings, upcomingFrom } from "@/lib/happenings";

const BATCH = 9;

export const Route = createFileRoute("/whats-happening")({ staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>) => ({
    theme: typeof s["theme"] === "string" ? (s["theme"] as string) : undefined,
    month: Number(s["month"]) >= 1 && Number(s["month"]) <= 12 ? Number(s["month"]) : undefined,
    page: Number(s["page"]) >= 1 ? Math.floor(Number(s["page"])) : undefined,
  }),
  head: () => ({ meta: [
    { title: "What's Happening in The Gambia | NaTAA Gambia" },
    { name: "description", content: "Festivals, culture, music, food, wildlife and river experiences across The Gambia, month by month, with a themed calendar." },
    { property: "og:title", content: "What's Happening in The Gambia | NaTAA Gambia" },
    { property: "og:description", content: "Festivals and experiences across The Gambia from January to December." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: WhatsHappening,
});

function WhatsHappening() {
  const { theme = "all", month, page = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();
  const monthIdx = month ? month - 1 : null;
  const key = upcomingFrom(new Date().getMonth()).slice(0, 5);
  const [slide, setSlide] = useState(0);
  const k = key[slide % key.length]!;
  const list = filterHappenings(theme, monthIdx);
  const shown = list.slice(0, page * BATCH);
  const counts = months.map((_, i) => happenings.filter(h => h.monthIndex === i && (theme === "all" || h.themes.includes(theme))).length);
  const set = (p: { theme?: string | undefined; month?: number | undefined }) => navigate({ to: ".", search: (prev) => ({ ...prev, ...p, page: undefined }), resetScroll: false });

  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <section className="hap-hero">
      {k.photo && <img src={k.photo.url} alt="" aria-hidden />}
      <div className="hap-hero-inner">
        <nav className="hap-crumb"><Link to="/">Home</Link> / What's Happening</nav>
        <h1 className="font-display">What's Happening</h1>
        <p>There is always something to look forward to on the Smiling Coast — from Independence Day and Kankurang masquerades to the arrival of migratory birds and the cashew harvest. Explore the top happenings from January to December.</p>
      </div>
    </section>

    <section className="hap-key" aria-labelledby="hap-key-title">
      <div className="hap-key-text">
        <h2 id="hap-key-title" className="font-display">Key Upcoming Happenings</h2>
        <p className="hap-key-name">{k.title}</p>
        <p className="hap-date">{happeningDate(k)}</p>
        <p>{k.place}</p>
        <SocialShareButton card={happeningShareCard(k)} />
        <Link to="." search={{ month: k.monthIndex + 1 }} className="hap-link">Find out more</Link>
      </div>
      <div className="hap-key-media">
        <ExpFigure photo={k.photo} alt={k.title} eager />
        <div className="hap-key-nav">
          <button type="button" aria-label="Previous happening" onClick={() => setSlide((slide - 1 + key.length) % key.length)}><ChevronLeft /></button>
          <button type="button" aria-label="Next happening" onClick={() => setSlide((slide + 1) % key.length)}><ChevronRight /></button>
        </div>
      </div>
    </section>

    <section className="hap-browse" aria-labelledby="hap-browse-title">
      <h2 id="hap-browse-title" className="font-display">Upcoming Happenings</h2>
      <Link className="social-share-trigger" to="/events" search={{ month: month ?? 12, year: 2026, theme: theme === "all" ? undefined : theme }}>Open Events Calendar</Link>
      <div className="hap-chips" role="group" aria-label="Filter by theme">
        <button type="button" aria-pressed={theme === "all"} onClick={() => set({ theme: undefined })}>All</button>
        {happeningThemes.map(t => <button key={t.slug} type="button" aria-pressed={theme === t.slug} onClick={() => set({ theme: t.slug })}>{t.label}</button>)}
      </div>
      <div className="hap-cal" role="group" aria-label="Filter by month">
        <button type="button" className="hap-cal-all" aria-pressed={monthIdx === null} onClick={() => set({ month: undefined })}><strong>All</strong><span>{counts.reduce((a, b) => a + b, 0)}</span></button>
        {months.map((m, i) => <button key={m.short} type="button" className={`hap-cal-m m${i}`} data-month={i} aria-pressed={monthIdx === i} disabled={counts[i] === 0} onClick={() => set({ month: i + 1 })} aria-label={`${m.name}: ${counts[i]} happenings`}>
          <strong>{m.short}</strong><span>{counts[i]}</span>
        </button>)}
      </div>
      {(month === 12 || month === undefined) && <p className="hap-note">December 2026 research: {datedHappenings.filter(h => h.startDate).length} listings publish year-specific dates; {datedHappenings.filter(h => !h.startDate).length} further listings need their year or programme confirmed. Sources checked 8 December 2026. This is a curated selection, not a complete national count. Confirm details with organisers before travelling.</p>}
      <p className="hap-result">{list.length} happening{list.length === 1 ? "" : "s"}{monthIdx !== null ? ` in ${months[monthIdx]!.name}` : " through the year"}</p>
      {monthIdx !== null ? <MonthlyEventsDownload key={`${monthIdx}-${theme}`} month={months[monthIdx]!.name} items={list} /> : <p className="hap-note">Choose a month above to download its branded carousel images and captions.</p>}
      <div className="hap-grid">{shown.map(h => <HappeningCard key={h.id} h={h} />)}</div>
      {list.length === 0 && <p className="hap-result">Nothing listed for this choice yet — try another month or theme.</p>}
      {shown.length < list.length && <SeeMore shown={shown.length} total={list.length}
        onMore={() => navigate({ to: ".", search: (prev) => ({ ...prev, page: page + 1 }), resetScroll: false })}
        onAll={() => navigate({ to: ".", search: (prev) => ({ ...prev, page: Math.ceil(list.length / BATCH) }), resetScroll: false })} />}
      <p className="hap-note">Sourced events show their published dates and verification notes. Seasonal experiences are month-level inspiration, not confirmed live events. See the full month-by-month story in the <Link to="/experience/smiling-coast">Smiling Coast Experience</Link>.</p>
    </section>
  </main></div>;
}
