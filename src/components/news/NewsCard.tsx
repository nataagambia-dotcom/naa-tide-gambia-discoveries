import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";
import { newsDate, type NewsArticle } from "@/lib/travel-news";

export function NewsCard({ a }: { a: NewsArticle }) {
  return (
    <article className="tn-card">
      <Link to="/travel-news/$slug" params={{ slug: a.slug }} className="tn-card-media">
        <img src={a.photo} alt="" loading="lazy" width={600} height={400} />
        <span className="tn-chip"><Newspaper size={14} />{a.category}</span>
      </Link>
      <div className="tn-card-body">
        <p className="tn-date"><CalendarDays size={15} />{newsDate(a.date)}</p>
        <h3><Link to="/travel-news/$slug" params={{ slug: a.slug }}>{a.title}</Link></h3>
        <p className="tn-sum">{a.summary}</p>
        <Link to="/travel-news/$slug" params={{ slug: a.slug }} className="tn-read">Read article <ArrowUpRight size={16} /></Link>
      </div>
    </article>
  );
}
