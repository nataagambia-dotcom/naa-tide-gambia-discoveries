import { useEffect, useState } from "react";
import { Link, useSearch, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { months, photoCredit } from "@/lib/experience";
import { homeMonthVisuals } from "@/lib/home-visuals";
import { monthSlides } from "@/lib/month-presentation";

export function HomeWhenToGo() {
  const selection = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const [currentMonth, setCurrentMonth] = useState(0);
  const active = (selection.month ?? currentMonth + 1) - 1;
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const m = months[active]!;
  const items = monthSlides(active);
  const item = items[slide % Math.max(1, items.length)];
  const visual = homeMonthVisuals[active];
  const url = item?.photo?.url ?? visual?.url;
  useEffect(() => { setCurrentMonth(new Date().getUTCMonth()); setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => { if (!playing || items.length < 2) return; const id = window.setInterval(() => setSlide(i => (i + 1) % items.length), 4500); return () => window.clearInterval(id); }, [playing, active, items.length]);
  const move = (d: number) => { setPlaying(false); setSlide(i => (i + d + items.length) % Math.max(1, items.length)); };
  return <section className="when-to-go month-spotlight" aria-labelledby="when-to-go-title">
    <div className="when-to-go-head"><div><p className="section-kicker">The Smiling Coast, month by month</p><h2 id="when-to-go-title">Twelve months. <em>Endless possibilities.</em></h2><p>Choose your month. Discover its moments.</p></div><Link to="/experience/smiling-coast" className="when-all-link">Full 12-month guide <ArrowRight size={16} /></Link></div>
    <div className="when-month-tabs" role="tablist" aria-label="Choose a month">{months.map((month, i) => <button key={month.num} type="button" role="tab" data-month={i} id={`month-tab-${i}`} aria-label={`Select ${month.name}`} aria-selected={active === i} aria-controls="selected-month-panel" className="when-month-tab" onClick={() => { void navigate({ to: "/", search: { month: i + 1 }, resetScroll: false }); setSlide(0); }}><span>{month.short.slice(0, 3)}</span></button>)}</div>
    <article id="selected-month-panel" className="month-slide" role="tabpanel" aria-labelledby={`month-tab-${active}`} data-month={active}>
      <div className="month-slide-media">{url && <img key={`${active}-${slide}`} src={url} alt={item?.title ?? `The Gambia in ${m.name}`} loading="lazy" width={900} height={620} />}<span className="month-slide-imprint">The Gambia in <strong>{m.name}</strong></span><div className="month-slide-controls"><button type="button" aria-label="Previous monthly event" onClick={() => move(-1)}><ChevronLeft /></button><span>{slide % Math.max(1, items.length) + 1} / {items.length}</span><button type="button" aria-label={playing ? "Pause monthly slideshow" : "Play monthly slideshow"} onClick={() => setPlaying(p => !p)}>{playing ? <Pause /> : <Play />}</button><button type="button" aria-label="Next monthly event" onClick={() => move(1)}><ChevronRight /></button></div></div>
      <div className="month-slide-copy"><p className="section-kicker">{m.theme}</p><h3>{item?.title ?? `The Gambia in ${m.name}`}</h3><p>{item ? `${item.title} — ${item.place}, ${item.dateLabel ?? `${m.name}; exact dates to confirm`}.` : m.summary}</p><small>{m.season}</small><Link to="/events" search={{ month: active + 1, year: 2026 }}>Explore {m.name} <ArrowRight size={16} /></Link></div>
    </article><p className="when-photo-credit">{item?.photo ? photoCredit(item.photo) : visual?.credit}</p><Link className="when-all-link month-all" to="/experience/smiling-coast">Explore all months <ArrowRight size={16} /></Link>
  </section>;
}
