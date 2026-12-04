import { useRef, useState } from "react";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Share2, CalendarDays, ChevronLeft, ChevronRight, MapPin, Sparkles } from "lucide-react";
import { HappeningCard } from "./HappeningCard";
import { upcomingFrom } from "@/lib/happenings";
import { months, photoCredit } from "@/lib/experience";
import { homeMonthVisuals } from "@/lib/home-visuals";
import { downloadEventCard, shareEventCard, type ShareEvent } from "@/lib/event-share-card";

export function HomeHappening() {
  const nowMonth = new Date().getUTCMonth();
  const upcoming = upcomingFrom(nowMonth);
  const now = upcoming.filter(h => h.monthIndex === nowMonth);
  const later = upcoming.filter(h => h.monthIndex !== nowMonth);
  const feature = later[0] ?? upcoming[0];
  const highlights = later.slice(1);
  const [active, setActive] = useState(0);
  const n = highlights.length;
  const cur = highlights[active];
  const at = (o: number) => highlights[(active + o + n) % n];
  const visual = feature ? homeMonthVisuals[feature.monthIndex] : undefined;
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  const featureCard: ShareEvent | undefined = feature && { title: feature.title, when: `${feature.monthName} · ${feature.season}`, place: feature.place, label: "Next upcoming event", photoUrl: visual?.url ?? feature.photo?.url };
  const stop = (fn: () => unknown) => (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); void Promise.resolve(fn()).catch(() => {}); };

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
            <span className="hap-spot-badge"><Sparkles size={13} />Next upcoming event</span>
            <span className="hap-spot-date"><CalendarDays size={15} />{feature.monthName} · {feature.season}</span>
            <strong>{feature.title}</strong>
            <span className="hap-spot-place"><MapPin size={14} />{feature.place}</span>
            <span className="hap-spot-cta"><Sparkles size={15} />Celebrate with us <ArrowRight size={15} /></span>
            {featureCard && <span className="hap-share">
              <button type="button" onClick={stop(() => downloadEventCard(featureCard))}><Download size={15} />Download</button>
              <button type="button" onClick={stop(() => shareEventCard(featureCard))}><Share2 size={15} />Share</button>
            </span>}
          </span>
        </Link>
      )}

      {cur && (
        <div className="hap-hl">
          <div className="hap-hl-text">
            <h3>Highlight Events</h3>
            <p className="hap-hl-title">{cur.title}</p>
            <p className="hap-hl-date">{cur.monthName} · {cur.place}</p>
            <Link to="/whats-happening" search={{ theme: undefined, month: cur.monthIndex + 1, page: undefined }} className="hap-hl-more">View More</Link>
            <button type="button" className="hap-hl-share" onClick={() => void downloadEventCard({ title: cur.title, when: cur.monthName, place: cur.place, label: "Highlight event", photoUrl: cur.photo?.url }).catch(() => {})}><Download size={15} />Download</button>
          </div>
          <div className="hap-hl-stage">
            {n > 1 && <button type="button" className="hap-hl-card side left" aria-label={`Show ${at(-1)!.title}`} onClick={() => setActive((active - 1 + n) % n)}><ExpFigure photo={at(-1)!.photo} alt="" className="hap-figure" /></button>}
            <div className="hap-hl-card main"><ExpFigure photo={cur.photo} alt={cur.title} className="hap-figure" /></div>
            {n > 1 && <button type="button" className="hap-hl-card side right" aria-label={`Show ${at(1)!.title}`} onClick={() => setActive((active + 1) % n)}><ExpFigure photo={at(1)!.photo} alt="" className="hap-figure" /></button>}
            <button type="button" className="hap-hl-next" aria-label="Next highlight event" onClick={() => setActive((active + 1) % n)}><ChevronRight size={22} /></button>
          </div>
        </div>
      )}

      {now.length > 0 && <>
      <div className="hap-up-head">
        <h3><span className="hap-now-tag"><span className="hap-live-dot" />Happening now</span> This month in The Gambia</h3>
        <div className="hap-up-nav">
          <button type="button" aria-label="Previous events" onClick={() => scroll(-1)}><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next events" onClick={() => scroll(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div className="hap-up-track" ref={track}>
        {now.map(h => <div className="hap-up-item" key={h.id}><HappeningCard h={h} /></div>)}
      </div>
      </>}
    </section>
  );
}
