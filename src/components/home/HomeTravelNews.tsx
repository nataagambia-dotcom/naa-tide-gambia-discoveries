import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { HomeNewsTicker } from "./HomeNewsTicker";
import { NewsCard } from "@/components/news/NewsCard";
import { travelNews } from "@/lib/travel-news";

export function HomeTravelNews() {
  return (
    <section className="tn-home" aria-labelledby="tn-home-title">
      <HomeNewsTicker />
      <div className="tn-inner">
        <div className="tn-head">
          <div>
            <p className="tn-kicker"><Newspaper size={16} />Gambia Travel News</p>
            <h2 id="tn-home-title">Latest from <span>the Smiling Coast</span></h2>
            <p>Travel updates, destination guides and stories published by NaTAA Gambia.</p>
          </div>
          <Link to="/travel-news" className="tn-all">All articles <ArrowUpRight size={16} /></Link>
        </div>
        <div className="tn-grid">{travelNews.slice(0, 4).map(a => <NewsCard key={a.slug} a={a} />)}</div>
      </div>
    </section>
  );
}
