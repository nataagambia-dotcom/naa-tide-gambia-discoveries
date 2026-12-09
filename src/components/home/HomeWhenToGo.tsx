import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Sun } from "lucide-react";
import { CardLabels } from "@/components/tourism/CardLabels";
import { months, photoCredit } from "@/lib/experience";
import { homeMonthVisuals } from "@/lib/home-visuals";

export function HomeWhenToGo() {
  const [active, setActive] = useState(() => new Date().getUTCMonth());
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const current = new Date().getUTCMonth();
    const track = trackRef.current;
    const card = track?.children[current] as HTMLElement | undefined;
    if (track && card) track.scrollLeft = card.offsetLeft - 16;
    const tab = tabRefs.current[current];
    const tabs = tab?.parentElement;
    if (tab && tabs && tabs.scrollWidth > tabs.clientWidth) {
      tabs.scrollLeft = tab.offsetLeft - (tabs.clientWidth - tab.clientWidth) / 2;
    }
  }, []);

  const scrollTab = (index: number) => {
    tabRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };
  const select = (index: number) => {
    setActive(index);
    scrollTab(index);
  };
  const scrollCard = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section className="when-to-go" aria-labelledby="when-to-go-title">
      <div className="when-to-go-head">
        <div>
          <p className="section-kicker">The Smiling Coast, month by month</p>
          <h2 id="when-to-go-title">When to <em>go</em></h2>
          <p>Choose a month and see the colour, culture and conditions waiting for you.</p>
        </div>
        <Link to="/experience/smiling-coast" className="when-all-link">
          Full 12-month guide <ArrowRight size={16} />
        </Link>
      </div>

      <div className="when-month-tabs" role="tablist" aria-label="Choose a month">
        {months.map((m, i) => (
          <button
            key={m.num}
            ref={el => { tabRefs.current[i] = el; }}
            type="button"
            role="tab"
            data-month={i}
            id={`month-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`month-panel-${i}`}
            aria-label={`Select ${m.name}`}
            className="when-month-tab"
            onClick={() => { select(i); scrollCard(i); }}
          >
            <span>{m.short.slice(0, 3)}</span>
            {active === i && <small>{m.theme}</small>}
          </button>
        ))}
      </div>

      <div className="when-track" ref={trackRef}>
        {months.map((m, i) => {
          const leadItem = i === 1 ? m.items[2] : m.items[0];
          const photo = leadItem?.photo;
          const visual = homeMonthVisuals[i];
          const imageUrl = visual?.url ?? photo?.url;
          const imageAlt = visual?.alt ?? leadItem?.title ?? `The Gambia in ${m.name}`;
          const credit = visual?.credit ?? (photo ? photoCredit(photo) : "");
          return (
            <article
              key={m.num}
              data-month={i}
              id={`month-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`month-tab-${i}`}
              aria-current={active === i ? "true" : undefined}
              className="when-card"
              onClick={() => { select(i); scrollCard(i); }}
            >
              <div className="when-photo">
                {imageUrl && <img src={imageUrl} alt={imageAlt} loading={Math.abs(i - active) <= 2 ? "eager" : "lazy"} width={900} height={620} />}
                <span className="when-photo-wash" />
                <span className="when-photo-month">{m.short}</span>
                {leadItem && <CardLabels label={m.theme} />}
              </div>
              {credit && <p className="when-photo-credit" title={photo?.file}>{credit}</p>}
              <div className="when-card-body">
                <p className="when-card-theme">{m.theme}</p>
                <h3>The Gambia in <em>{m.name}</em></h3>
                <div className="when-climate">
                  <span><Sun size={13} />{m.season}</span>
                  <span><CalendarDays size={13} />Month {m.num}</span>
                </div>
                <p className="when-summary">{m.summary}</p>
                <ul className="when-event-list">
                  {m.items.slice(0, 3).map(item => <li key={item.title}><ArrowRight size={13} aria-hidden="true" />{item.title}</li>)}
                </ul>
                <Link to="/experience/smiling-coast" search={{ month: Number(m.num) }} className="when-card-link" onClick={event => event.stopPropagation()}>
                  <CalendarDays size={14} /> Visit {m.name} <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <p className="when-swipe-note">Swipe or scroll to explore all twelve months</p>
    </section>
  );
}
