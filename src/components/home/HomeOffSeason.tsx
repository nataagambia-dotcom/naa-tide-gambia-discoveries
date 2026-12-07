import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Leaf, Sun } from "lucide-react";
import { seasons, offSeasonCredit } from "@/lib/off-season";
import { ImageCredits } from "@/components/ImageCredits";

export function SeasonCarousel({ initial = "green" }: { initial?: "green" | "dry" }) {
  const [active, setActive] = useState(initial);
  const track = useRef<HTMLDivElement>(null);
  const season = (seasons.find(s => s.id === active) ?? seasons[0])!;
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: "smooth" });
  return <div className="offs-carousel">
    <div className="offs-tabs" role="tablist" aria-label="Choose a season">
      {seasons.map(s => <button key={s.id} role="tab" aria-selected={s.id === active} onClick={() => { setActive(s.id); track.current?.scrollTo({ left: 0 }); }}>
        {s.id === "green" ? <Leaf aria-hidden /> : <Sun aria-hidden />}{s.name}<small>{s.months}</small>
      </button>)}
    </div>
    <p className="offs-summary">{season.summary}</p>
    <div className="offs-track-wrap">
      <div className="offs-track" ref={track}>
        {season.cards.map(c => <article key={c.title} className="offs-card">
          <img src={c.photo} alt={c.title} loading="lazy" />
          <span className="offs-badge">{season.id === "green" ? <Leaf aria-hidden /> : <Sun aria-hidden />}{c.label}</span>
          <div><strong className="font-display">{c.title}</strong><p>{c.text}</p></div>
        </article>)}
      </div>
      <div className="offs-arrows">
        <button onClick={() => scroll(-1)} aria-label="Previous"><ChevronLeft /></button>
        <button onClick={() => scroll(1)} aria-label="Next"><ChevronRight /></button>
      </div>
    </div>
  </div>;
}

export function HomeOffSeason() {
  return <section className="offs" aria-labelledby="offs-title">
    <div className="offs-head">
      <span className="offs-ghost" aria-hidden>Visit</span>
      <p className="hw-kicker">The Gambia · All year round</p>
      <h2 id="offs-title" className="font-display">Off season</h2>
      <p>The seasons change. The magic remains. Come for the winter sunshine, fall in love with the summer greenery.</p>
    </div>
    <SeasonCarousel />
    <div className="offs-cta"><Link to="/off-season">Discover the off season <ArrowRight aria-hidden /></Link></div>
    <ImageCredits entries={[{ label: "Off-season imagery", credit: offSeasonCredit }]} />
  </section>;
}
