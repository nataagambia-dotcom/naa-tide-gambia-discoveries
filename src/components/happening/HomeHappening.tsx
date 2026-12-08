import { useRef, useState } from "react";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Sparkles } from "lucide-react";
import { HappeningCard } from "./HappeningCard";
import { upcomingFrom, happeningStatus, happeningDate, happeningShareCard } from "@/lib/happenings";
import { photoCredit } from "@/lib/experience";
import { homeMonthVisuals } from "@/lib/home-visuals";
import { SocialShareButton } from "@/components/sharing/SocialShareButton";

export function HomeHappening() {
  const nowMonth = new Date().getUTCMonth();
  const upcoming = upcomingFrom(nowMonth);
  const day = new Date().toISOString().slice(0, 10);
  const now = upcoming.filter(h => happeningStatus(h, day) === "Happening now");
  const trackEvents = now.length ? now : upcoming.filter(h => h.id !== upcoming[0]?.id).slice(0, 12);
  const later = upcoming.filter(h => happeningStatus(h, day) === "Upcoming event");
  const feature = later[0] ?? upcoming[0];
  const highlights = later.slice(1).length ? later.slice(1) : upcoming.filter(h => h.id !== feature?.id);
  const [active, setActive] = useState(0);
  const n = highlights.length;
  const cur = highlights[active];
  const at = (o: number) => highlights[(active + o + n) % n];
  const visual = feature && !feature.source ? homeMonthVisuals[feature.monthIndex] : undefined;
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="hap-home" aria-labelledby="home-happening-title">
      <div className="hap-home-head">
        <div>
          <p className="section-kicker">Through the year</p>
          <h2 id="home-happening-title">What’s Happening</h2>
          <p>A living calendar of festivals, wildlife, culture and coastal life across The Gambia.</p>
        </div>
        <Link to="/whats-happening" search={{ theme: undefined, month: undefined, page: undefined }} className="hap-all-link">All events <ArrowRight size={16} /></Link>
      </div>

      {feature && (
        <div className="hap-spot">
          <span className="hap-spot-media">
            {(visual?.url ?? feature.photo?.url) && (
              <img src={visual?.url ?? feature.photo?.url} alt={visual?.alt ?? feature.title} loading="lazy" width={1200} height={800} />
            )}
            {(visual || feature.photo) && <span className="hap-spot-credit">{(visual?.credit ?? photoCredit(feature.photo)) + (feature.source ? " · Representative scene, not an event photograph" : "")}</span>}
          </span>
          <span className="hap-spot-panel">
            <span className="hap-spark s1" aria-hidden>✦</span><span className="hap-spark s2" aria-hidden>✧</span>
            <span className="hap-spark s3" aria-hidden>✦</span><span className="hap-spark s4" aria-hidden>✧</span>
            <span className="hap-spot-badge"><Sparkles size={13} />{feature.startDate ? "Next upcoming event" : "Seasonal inspiration"}</span>
            <span className="hap-spot-date"><CalendarDays size={15} />{happeningDate(feature)}</span>
            <strong>{feature.title}</strong>
            <span className="hap-spot-place"><MapPin size={14} />{feature.place}</span>
            <Link to="/whats-happening" search={{ theme: undefined, month: feature.monthIndex + 1, page: undefined }} hash={feature.id} className="hap-spot-cta"><Sparkles size={15} />Explore the event <ArrowRight size={15} /></Link>
            {feature.source && <span className="hap-card-source"><a href={feature.source} target="_blank" rel="noreferrer">{feature.sourceLabel}</a> · {feature.verification}</span>}
            <SocialShareButton card={{ ...happeningShareCard(feature), photoUrl: visual?.url ?? feature.photo?.url, credit: `${visual?.credit ?? photoCredit(feature.photo)} · Representative scene` }} />
          </span>
        </div>
      )}

      {cur && (
        <div className="hap-hl">
          <div className="hap-hl-text">
            <h3>Highlight Events</h3>
            <p className="hap-hl-title">{cur.title}</p>
            <p className="hap-hl-date">{happeningDate(cur)} · {cur.place}</p>
            <Link to="/whats-happening" search={{ theme: undefined, month: cur.monthIndex + 1, page: undefined }} className="hap-hl-more">View More</Link>
            <SocialShareButton card={happeningShareCard(cur)} />
          </div>
          <div className="hap-hl-stage">
            {n > 1 && <button type="button" className="hap-hl-card side left" aria-label={`Show ${at(-1)!.title}`} onClick={() => setActive((active - 1 + n) % n)}><ExpFigure photo={at(-1)!.photo} alt="" className="hap-figure" /></button>}
            <div className="hap-hl-card main"><ExpFigure photo={cur.photo} alt={cur.title} className="hap-figure" /></div>
            {n > 1 && <button type="button" className="hap-hl-card side right" aria-label={`Show ${at(1)!.title}`} onClick={() => setActive((active + 1) % n)}><ExpFigure photo={at(1)!.photo} alt="" className="hap-figure" /></button>}
            <button type="button" className="hap-hl-next" aria-label="Next highlight event" onClick={() => setActive((active + 1) % n)}><ChevronRight size={22} /></button>
          </div>
        </div>
      )}

      {now.length === 0 && <p className="hap-note">No sourced dated event is listed as happening today. Browse upcoming events and seasonal experiences below.</p>}
      {trackEvents.length > 0 && <>
      <div className="hap-up-head">
        <h3>{now.length ? <><span className="hap-now-tag"><span className="hap-live-dot" />Happening now</span> Dated events taking place today</> : "Upcoming events & seasonal experiences"}</h3>
        <div className="hap-up-nav">
          <button type="button" aria-label="Previous events" onClick={() => scroll(-1)}><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next events" onClick={() => scroll(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div className="hap-up-track" ref={track}>
        {trackEvents.map(h => <div className="hap-up-item" key={h.id}><HappeningCard h={h} /></div>)}
      </div>
      </>}
    </section>
  );
}
