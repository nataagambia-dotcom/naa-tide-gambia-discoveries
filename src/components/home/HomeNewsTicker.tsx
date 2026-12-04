import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import news from "@/data/tourism-news.json";

/** Gambia Travel News ticker. Items live in src/data/tourism-news.json (NaTAA, Ministry of Tourism, GTBoard, industry). */
export function HomeNewsTicker() {
  const [paused, setPaused] = useState(false);
  return <section className={`gtn ${paused ? "is-paused" : ""}`} aria-label="Gambia Travel News">
    <Link to="/travel-news" className="gtn-label">Gambia Travel News</Link>
    <div className="gtn-viewport">
      <div className="gtn-track">
        {[0, 1].map(copy => <div className="gtn-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {news.map(n => <Link key={n.text} to={n.to} tabIndex={copy === 1 ? -1 : 0} className="gtn-item"><span className="gtn-source">{n.source}</span>{n.text}</Link>)}
        </div>)}
      </div>
    </div>
    <button type="button" className="gtn-control" onClick={() => setPaused(p => !p)} aria-label={paused ? "Play news" : "Pause news"} aria-pressed={paused}>{paused ? <Play /> : <Pause />}</button>
  </section>;
}
