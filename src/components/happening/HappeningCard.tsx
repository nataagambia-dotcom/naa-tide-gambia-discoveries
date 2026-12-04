import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { CardLabels } from "@/components/tourism/CardLabels";
import { themeLabel, type Happening } from "@/lib/happenings";

export function HappeningCard({ h, featured = false }: { h: Happening; featured?: boolean }) {
  return (
    <Link
      to="/whats-happening"
      search={{ theme: undefined, month: h.monthIndex + 1, page: undefined }}
      className={featured ? "hap-card hap-card-featured" : "hap-card"}
    >
      <div className="hap-card-media">
        <ExpFigure photo={h.photo} alt={h.title} className="hap-figure" />
        <span className="hap-card-month">{h.monthName}</span>
        <CardLabels label={themeLabel(h.themes[0] ?? "culture")} />
      </div>
      <div className="hap-card-body">
        <h3>{h.title}</h3>
        <p className="hap-card-place"><MapPin size={12} />{h.place}</p>
        <p className="hap-card-desc">{h.season}</p>
        <span className="hap-card-link">Explore {h.monthName} <ArrowRight size={13} /></span>
      </div>
    </Link>
  );
}
