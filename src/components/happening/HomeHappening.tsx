import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { HappeningCard } from "./HappeningCard";
import { upcomingFrom } from "@/lib/happenings";
import { months, photoCredit } from "@/lib/experience";
import { homeMonthVisuals } from "@/lib/home-visuals";

export function HomeHappening() {
  const upcoming = upcomingFrom(new Date().getUTCMonth());
  const feature = upcoming[0];
  const rest = upcoming.slice(1, 5);
  const visual = feature ? homeMonthVisuals[feature.monthIndex] : undefined;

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
        <Link
          to="/experience/smiling-coast"
          search={{ month: months[feature.monthIndex]?.num }}
          className="hap-feature"
        >
          {(visual?.url ?? feature.photo?.url) && (
            <img
              src={visual?.url ?? feature.photo?.url}
              alt={visual?.alt ?? feature.title}
              className="hap-feature-img"
              loading="lazy"
              width={1600}
              height={900}
            />
          )}
          <span className="hap-feature-shade" />
          <span className="hap-feature-date"><CalendarDays size={15} />{feature.monthName} · {feature.season}</span>
          <span className="hap-feature-content">
            <span className="hap-feature-kicker">Featured this month</span>
            <strong>{feature.title}</strong>
            <span className="hap-feature-place"><MapPin size={15} />{feature.place}</span>
            <span className="hap-feature-cta">Find out more <ArrowRight size={17} /></span>
          </span>
          {(visual || feature.photo) && (
            <span className="hap-feature-credit">{visual?.credit ?? photoCredit(feature.photo)}</span>
          )}
        </Link>
      )}

      <div className="hap-grid">
        {rest.map(h => <HappeningCard key={h.id} h={h} />)}
      </div>
    </section>
  );
}
