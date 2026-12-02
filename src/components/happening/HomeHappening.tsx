import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { HappeningCard } from "@/components/happening/HappeningCard";
import { upcomingFrom } from "@/lib/happenings";

export function HomeHappening() {
  const list = upcomingFrom(new Date().getMonth());
  const [feature, ...rest] = list;
  if (!feature) return null;
  return <section className="hap-home" aria-labelledby="hap-home-title">
    <div className="hap-home-head">
      <div><p className="hw-kicker">Through the year</p><h2 id="hap-home-title" className="font-display">What's Happening</h2></div>
      <Link to="/whats-happening" search={{ theme: undefined, month: undefined, page: undefined }} className="hap-link">See the full calendar<ArrowRight aria-hidden /></Link>
    </div>
    <div className="hap-feature">
      <ExpFigure photo={feature.photo} alt={feature.title} eager />
      <div className="hap-feature-text">
        <div className="hap-feature-date"><strong>{feature.monthShort}</strong><span>{feature.season}</span></div>
        <h3 className="font-display">{feature.title}</h3>
        <p>{feature.place}</p>
        <Link to="/whats-happening" search={{ theme: undefined, month: feature.monthIndex + 1, page: undefined }} className="hap-link">Find out more<ArrowRight aria-hidden /></Link>
      </div>
    </div>
    <div className="hap-grid hap-grid-4">{rest.slice(0, 4).map(h => <HappeningCard key={h.id} h={h} />)}</div>
  </section>;
}
