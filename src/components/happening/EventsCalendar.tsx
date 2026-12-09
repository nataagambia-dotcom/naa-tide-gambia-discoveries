import { Link } from "@tanstack/react-router";
import { months } from "@/lib/experience";
import { happeningThemes } from "@/lib/happenings";
import { calendarItems, calendarISO, calendarTotals, occursOn, type CalendarSelection } from "@/lib/events-calendar";
import { HappeningCard } from "./HappeningCard";
import { MonthlyEventsDownload } from "@/components/sharing/MonthlyEventsDownload";

export function EventsCalendar({ selection, onChange, embedded = false }: { selection: CalendarSelection; onChange: (value: CalendarSelection) => void; embedded?: boolean }) {
  const { month = 12, year = 2026, theme = "all", day } = selection;
  const items = calendarItems(month, year, theme);
  const total = calendarTotals(calendarItems(month, year));
  const dated = items.filter(h => h.startDate && h.endDate);
  const undated = items.filter(h => !h.startDate || !h.endDate);
  const shown = day ? dated.filter(h => occursOn(h, calendarISO(year, month, day))) : dated;
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const name = months[month - 1]!.name;
  return <section className="events-calendar" aria-labelledby="events-calendar-heading">
    <header className="events-calendar-head"><div><p className="section-kicker">Plan your time on the Smiling Coast</p><h2 id="events-calendar-heading">Events Calendar</h2><p>Choose a month, then click a highlighted day. All added listings appear below, with their sources and date status.</p></div>
      {embedded && <Link className="social-share-trigger" to="/events" search={{ month, year, theme }}>Open Events page</Link>}
    </header>
    <div className="hap-chips" role="group" aria-label="Events theme filter">
      <button aria-pressed={theme === "all"} onClick={() => onChange({ theme: undefined, day: undefined })}>All themes</button>
      {happeningThemes.map(t => <button key={t.slug} aria-pressed={theme === t.slug} onClick={() => onChange({ theme: t.slug, day: undefined })}>{t.label}</button>)}
    </div>
    <div className="events-months" role="group" aria-label="Events months">{months.map((m, i) => <button key={m.num} data-month={i} aria-pressed={month === i + 1} onClick={() => onChange({ month: i + 1, day: undefined })}>{m.name}</button>)}</div>
    <div className="events-calendar-toolbar"><h3>{name} {year}</h3><div className="events-total" aria-label={`${name}: ${total.events} event listings`}><strong>{total.events}</strong><span>EVENT LISTINGS IN {name.toUpperCase()}<small>{total.dated} dated · {total.pending} dates to confirm</small></span></div><label>Calendar year <select aria-label="Calendar year" value={year} onChange={e => onChange({ year: Number(e.target.value), day: undefined })}>{[...new Set([2026, 2027, year])].sort().map(y => <option key={y} value={y}>{y}</option>)}</select></label><MonthlyEventsDownload month={`${name} ${year}`} items={items} /></div>
    <p className="hap-note">Plus {total.seasonal} seasonal experiences. Total counts unique listings across all themes, not event-days or a complete national total.{theme !== "all" ? ` Your theme matches ${items.filter(h => h.source).length} event listings.` : ""}</p>
    <p className="hap-note">{dated.length} dated listings · {undated.filter(h => h.source).length} listings with dates to confirm · {undated.filter(h => !h.source).length} seasonal experiences. Published dates are not a guarantee: check each organiser’s confirmation note.</p>
    <div className="events-days" role="group" aria-label={`${name} ${year} event days`}>
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(w => <span className="events-weekday" key={w}>{w}</span>)}
      {Array.from({ length: offset }, (_, i) => <span key={`blank-${i}`} />)}
      {Array.from({ length: count }, (_, i) => { const d = i + 1; const matches = dated.filter(h => occursOn(h, calendarISO(year, month, d))); return <button key={d} disabled={!matches.length} aria-pressed={day === d} aria-label={`${d} ${name} ${year}: ${matches.length} events`} onClick={() => onChange({ day: d })}><strong>{d}</strong>{matches.length > 0 && <span>{matches.length} <span className="events-day-word">event{matches.length === 1 ? "" : "s"}</span></span>}</button>; })}
    </div>
    {day && <button className="social-share-trigger" onClick={() => onChange({ day: undefined })}>Show all {name} listings</button>}
    <h3 className="ttd-h2">{day ? `Events on ${day} ${name} ${year}` : `Dated events in ${name} ${year}`}</h3>
    {!shown.length && <p>No dated events listed for this choice. This does not mean no events are taking place.</p>}
    <div className="hap-grid">{shown.map(h => <HappeningCard key={h.id} h={h} />)}</div>
    {!day && <><h3 className="ttd-h2">Dates to confirm & seasonal experiences</h3><p className="hap-note">These have no confirmed day for {year}, so they are not pinned to a calendar date.</p><div className="hap-grid">{undated.map(h => <HappeningCard key={h.id} h={h} />)}</div></>}
  </section>;
}