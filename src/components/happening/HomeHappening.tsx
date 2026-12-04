import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Sparkles } from "lucide-react";
import { HappeningCard } from "./HappeningCard";
import { upcomingFrom } from "@/lib/happenings";
import { months, photoCredit } from "@/lib/experience";
import { homeMonthVisuals } from "@/lib/home-visuals";

export function HomeHappening() {
  const upcoming = upcomingFrom(new Date().getUTCMonth());
  const feature = upcoming[0];
  const rest = upcoming.slice(1);
  const visual = feature ? homeMonthVisuals[feature.monthIndex] : undefined;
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
        <Link to="/experience/smiling-coast" search={{ month: months[feature.monthIndex]?.num }} className="hap-spot">
          <span className="hap-spot-media">
            {(visual?.url ?? feature.photo?.url) && (
              <img src={visual?.url ?? feature.photo?.url} alt={visual?.alt ?? feature.title} loading="lazy" width={1200} height={800} />
            )}
            {(visual || feature.photo) && <span className="hap-spot-credit">{visual?.credit ?? photoCredit(feature.photo)}</span>}
          </span>
          <span className="hap-spot-panel">
            <span className="hap-spark s1" aria-hidden>✦</span><span className="hap-spark s2" aria-hidden>✧</span>
            <span className="hap-spark s3" aria-hidden>✦</span><span className="hap-spark s4" aria-hidden>✧</span>
            <span className="hap-spot-badge"><span className="hap-live-dot" />Happening now</span>
            <span className="hap-spot-date"><CalendarDays size={15} />{feature.monthName} · {feature.season}</span>
            <strong>{feature.title}</strong>
            <span className="hap-spot-place"><MapPin size={14} />{feature.place}</span>
            <span className="hap-spot-cta"><Sparkles size={15} />Celebrate with us <ArrowRight size={15} /></span>
          </span>
        </Link>
      )}

      <div className="hap-up-head">
        <h3>Upcoming Events</h3>
        <div className="hap-up-nav">
          <button type="button" aria-label="Previous events" onClick={() => scroll(-1)}><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next events" onClick={() => scroll(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div className="hap-up-track" ref={track}>
        {rest.map(h => <div className="hap-up-item" key={h.id}><HappeningCard h={h} /></div>)}
      </div>
    </section>
  );
}
