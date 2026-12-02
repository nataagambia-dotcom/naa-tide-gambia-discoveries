import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import outlines from "@/data/discover-outlines.json";
import cityOutlines from "@/data/discover-city-outlines.json";
import { discoverRegions } from "@/lib/discover-regions";
import type { Town } from "@/lib/discover";

/** Photo bubble positions (spread out so pins never sit on top of each other); a leader line joins each to the real town point. */
const bubbles: Record<string, [number, number]> = {
  bakau: [60, 150], banjul: [150, 140], barra: [240, 140], kerewan: [330, 140], farafenni: [440, 130],
  wassu: [620, 100], janjanbureh: [730, 120], kololi: [32, 220], tanji: [32, 300],
  gunjur: [35, 420], sanyang: [110, 420], kartong: [70, 505], brikama: [215, 410], juffureh: [310, 300], niumi: [390, 215], tendaba: [430, 370],
  soma: [535, 380], abuko: [190, 265], kafuta: [230, 490], kanilai: [355, 475], fatoto: [1000, 330], bansang: [760, 360], basse: [880, 400], serrekunda: [155, 335],
};
const cityShapes = new Map(cityOutlines.cities.map(c => [c.slug, c.path]));
const R = 26;
const MAP_PIXELS_PER_DEGREE = 305;
const pt = (t: Town): [number, number] => [(t.lng + 16.85) * MAP_PIXELS_PER_DEGREE + 42, (13.88 - t.lat) * MAP_PIXELS_PER_DEGREE + 120];
const short = (n: string) => n.split(" & ")[0] ?? n;

export function DiscoverMap({ towns }: { towns: Town[] }) {
  const navigate = useNavigate();
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const open = (slug: string) => navigate({ to: "/discover/$slug", params: { slug } });
  const choose = (slug: string) => selected === slug ? open(slug) : setSelected(slug);
  const active = region ? null : hover ?? selected;
  const on = (slug: string) => ({
    onMouseEnter: () => setHover(slug), onFocus: () => setHover(slug),
    onMouseLeave: () => setHover(null), onBlur: () => setHover(null),
  });
  return <>
    <div className="dg-region-second">
      <p className="dg-region-intro">Gambia has 6 administrative regions each offering a distinct blend of Culture, Heritage, Natural landscapes and Lifestyle experiences.</p>
      <div className="dg-region-row">
        {discoverRegions.map(r => {
          const shape = outlines.regions.find(s => s.slug === r.slug);
          return <Link key={r.slug} to="/discover/$slug" params={{ slug: r.slug }} className={`dg-region-option ${region === r.slug ? "is-active" : ""}`}
            onMouseEnter={() => setRegion(r.slug)} onFocus={() => setRegion(r.slug)} onMouseLeave={() => setRegion(null)} onBlur={() => setRegion(null)}>
            <svg viewBox={shape?.viewBox ?? "0 100 1100 360"} className="dg-region-mini" aria-hidden>{shape && <path d={shape.path} />}</svg>
            <span className="min-w-0"><strong>{r.name}</strong><small>{r.panel.sites.length} places to explore</small></span>
          </Link>;
        })}
      </div>
    </div>
    <div className="dg-atlas-layout">
      <div className="dg-atlas">
        <svg viewBox="0 0 1100 550" className="dg-country-map" role="group" aria-label="Map of The Gambia’s towns and cities">
          <defs>{towns.map(t => <clipPath key={t.slug} id={`dgc-${t.slug}`}><circle cx={bubbles[t.slug]?.[0] ?? pt(t)[0]} cy={bubbles[t.slug]?.[1] ?? pt(t)[1]} r={R} /></clipPath>)}</defs>
          <text x="45" y="55" className="dg-ocean-label">ATLANTIC OCEAN</text>
          <text x="620" y="500" className="dg-neighbour-label">SENEGAL</text>
          {outlines.regions.map(r => <path key={r.slug} d={r.path} className={`dg-region-shape is-static ${region === r.slug ? "is-active" : ""}`} aria-hidden />)}
          {towns.map(t => {
            const [x, y] = pt(t); const [bx, by] = bubbles[t.slug] ?? [x, y]; const photo = t.photos[0];
            const cityShape = cityShapes.get(t.slug);
            return <g key={t.slug} className={`dg-pin ${active === t.slug ? "is-active" : ""}`} role="button" tabIndex={0}
              aria-label={`${selected === t.slug ? "Open" : "Show"} ${t.name}${selected === t.slug ? " full page" : " area on map"}`}
              aria-pressed={selected === t.slug} {...on(t.slug)} onClick={() => choose(t.slug)}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(t.slug); } }}>
              {cityShape && <path d={cityShape} className="dg-pin-area" fillRule="evenodd" aria-hidden />}
              <line x1={x} y1={y} x2={bx} y2={by} className="dg-pin-leader" />
              {photo ? <image href={photo.url} x={bx - R} y={by - R} width={R * 2} height={R * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#dgc-${t.slug})`} /> : null}
              <circle cx={bx} cy={by} r={R} className="dg-pin-ring" />
              <text x={bx} y={by + R + 14} textAnchor="middle" className="dg-pin-name">{short(t.name)}</text>
              <g className="dg-pin-tag" aria-hidden>
                <rect x={bx - short(t.name).length * 4.6 - 14} y={by + R + 1} width={short(t.name).length * 9.2 + 28} height={26} rx={3} />
                <text x={bx} y={by + R + 19} textAnchor="middle">{short(t.name)}</text>
              </g>
            </g>;
          })}
        </svg>
        <p className="dg-map-instruction">Select a city to highlight its area in green. Select it again to open its full page.</p>
        <div className="dg-map-credit">
          <a href={outlines.source} target="_blank" rel="noreferrer">{outlines.credit}</a> · <a href={cityOutlines.source} target="_blank" rel="noreferrer">{cityOutlines.credit}</a> · City photos credited on each city page
        </div>
      </div>
      <nav className="dg-city-list" aria-label="Towns and cities">
        <p className="dg-kicker">Towns & cities</p>
        {towns.map(t => <Link key={t.slug} to="/discover/$slug" params={{ slug: t.slug }} className={`dg-city ${active === t.slug ? "is-active" : ""}`} {...on(t.slug)}>
          {t.photos[0] && <img src={t.photos[0].url} alt="" loading="lazy" referrerPolicy="no-referrer" />}
          <span className="min-w-0"><strong>{t.name}</strong><small>{t.sites.length} places · {t.region}</small></span>
          <ArrowUpRight className="size-4 shrink-0" aria-hidden />
        </Link>)}
      </nav>
    </div>
  </>;
}
