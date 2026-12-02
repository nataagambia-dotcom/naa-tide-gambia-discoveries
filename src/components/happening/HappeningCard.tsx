import { ExpFigure } from "@/components/experience/ExpFigure";
import { themeLabel, type Happening } from "@/lib/happenings";

export function HappeningCard({ h }: { h: Happening }) {
  return <article className="hap-card">
    <ExpFigure photo={h.photo} alt={h.title} />
    <div className="hap-card-body">
      <p className="hap-date">All of {h.monthName}</p>
      <h3 className="font-display">{h.title}</h3>
      <p className="hap-place">{h.place}</p>
      <div className="hap-tags">{h.themes.slice(0, 2).map(t => <span key={t}>{themeLabel(t)}</span>)}</div>
    </div>
  </article>;
}
