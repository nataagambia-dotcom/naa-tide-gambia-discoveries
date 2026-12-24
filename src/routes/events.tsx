import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { EventsCalendar } from "@/components/happening/EventsCalendar";
import { calendarSearch } from "@/lib/events-calendar";

export const Route = createFileRoute("/events")({ staticData: { sitemap: true },
  validateSearch: calendarSearch,
  head: () => ({ meta: [
    { title: "Events Calendar | NaTAA Gambia" },
    { name: "description", content: "Explore Gambian events by month and day, with source references, date confirmation notes and downloadable NaTAA carousel images." },
    { property: "og:title", content: "Events Calendar | NaTAA Gambia" },
    { property: "og:description", content: "A month-by-month calendar of Gambian events and seasonal experiences." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EventsPage,
});
function EventsPage() {
  const selection = Route.useSearch(); const navigate = Route.useNavigate();
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/experience/smiling-coast" search={{ month: selection.month ?? 12, view: "events" }} className="editorial-back">Smiling Coast Experience</Link>
    <div className="directory-intro"><p className="section-number">The Gambia, through the year</p><h1>Events in The Gambia</h1><p className="directory-lede">Find published event dates, discover seasonal experiences and plan your visit. This is a sourced selection—not a claim to list every event nationwide.</p></div>
    <EventsCalendar selection={selection} onChange={value => { void navigate({ to: ".", search: prev => ({ ...prev, ...value }), resetScroll: false }); }} />
  </main></div>;
}