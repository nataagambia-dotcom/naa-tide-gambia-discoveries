import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { ExpFigure } from "@/components/experience/ExpFigure";
import { CardLabels } from "@/components/tourism/CardLabels";
import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { happeningDate, happeningShareCard, themeLabel, type Happening } from "@/lib/happenings";

export function HappeningCard({ h, featured = false }: { h: Happening; featured?: boolean }) {
  return <article id={h.id} data-month={h.monthIndex} className={featured ? "hap-card hap-card-featured" : "hap-card"}>
    <Link to="/events" search={{ month: h.monthIndex + 1, year: h.startDate ? Number(h.startDate.slice(0, 4)) : 2026, day: h.startDate ? Number(h.startDate.slice(8, 10)) : undefined }} hash={h.id} className="hap-card-main">
      <div className="hap-card-media"><ExpFigure photo={h.photo} alt={h.source ? `${h.place} · representative area photograph` : h.title} className="hap-figure" />
        <span className="hap-card-month">{h.monthName}</span><CardLabels label={themeLabel(h.themes[0] ?? "culture")} /></div>
      <div className="hap-card-body"><h3>{h.title}</h3><p className="hap-card-place"><MapPin size={12} />{h.place}</p>
        <p className="hap-card-desc">{happeningDate(h)}</p><span className="hap-card-link">Explore {h.monthName} <ArrowRight size={13} /></span></div>
    </Link>
    {h.source && <p className="hap-card-source">{h.verification}<br />Organiser: {h.organiser}<br /><a href={h.source} target="_blank" rel="noreferrer">{h.sourceLabel}</a> · Checked {h.checkedOn}{h.officialWebsite && <><br /><a href={h.officialWebsite} target="_blank" rel="noreferrer">Official organiser / venue website</a><br />{h.officialCheck}</>}<br />Representative area photograph</p>}
    <SocialShareButton card={happeningShareCard(h)} />
  </article>;
}
