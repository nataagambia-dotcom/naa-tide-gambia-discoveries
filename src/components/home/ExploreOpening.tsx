import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { DiscoverySearch } from "@/components/DiscoverySearch";
import { tourismSites } from "@/lib/tourism";
import "./ExploreOpening.css";

const stats = [
  { value: `${Math.floor(tourismSites.length / 10) * 10}+`, lines: ["Verified Sites", "& Attractions"], to: "/tourism-sites" },
  { value: "130+", lines: ["Immersive", "Experiences"], to: "/experience/cultural-immersive" },
  { value: "30+", lines: ["Living", "Cultures"], to: "/culture-heritage" },
  { value: "600+", lines: ["Bird", "Species"], to: "/birds" },
  { value: "3", lines: ["UNESCO", "Designations"], to: "/unesco" },
] as const;

/** The five highlights: inside the cover on wider screens, a swipeable row below it on phones (CSS shows one). */
function Highlights({ place }: { place: "inline" | "row" }) {
  return <section className={`twr-highlights twr-highlights--${place}`} aria-label="NaTAA highlights">
    <h2>One Nation. Endless Discoveries.</h2>
    <div className="twr-stats">
      {stats.map((s, i) => <Link key={s.lines[0]} to={s.to} className="twr-stat">
        <i className="twr-thumb" style={{ backgroundPosition: `${-42 * i}px 0` }} />
        <strong>{s.value}</strong><span>{s.lines[0]}<br />{" "}{s.lines[1]}</span>
      </Link>)}
    </div>
  </section>;
}

/** Homepage cover, laid out as the owner-supplied Twilight River design: Makasutu photograph across the whole cover with a soft local light behind the text. */
export function ExploreOpening({ children }: { children?: ReactNode }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  const label = paused ? "Play photo motion" : "Pause photo motion";
  return <>
    <section className={`twr-hero ${paused ? "motion-paused" : "motion-playing"}`} aria-label="Explore The Gambia">
      <div className="twr-copy">
        <div className="twr-kicker">YOUR GATEWAY TO</div>
        <h1>Explore <em>The Gambia</em></h1>
        <DiscoverySearch twilight />
        <Highlights place="inline" />
      </div>
      <div className="twr-visual" aria-hidden="true"><img className="twr-visual-image" src="/home/makasutu.jpg" alt="" width={2400} height={1435} fetchPriority="high" /></div>
      {children}
    </section>
    <div className="twr-footnote">
      <a href="https://www.pexels.com/photo/scenic-floating-lodges-in-the-gambia-river-32882856/" target="_blank" rel="noopener noreferrer">Makasutu · Photo: The Gambia / Pexels</a>
      <button type="button" aria-label={label} title={label} onClick={() => setPaused(p => !p)}>{paused ? "▶" : "Ⅱ"}</button>
    </div>
    <Highlights place="row" />
  </>;
}
