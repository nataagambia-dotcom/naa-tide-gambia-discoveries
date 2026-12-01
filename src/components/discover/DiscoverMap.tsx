import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import outlines from "@/data/discover-outlines.json";
import { discoverRegions, townRegion } from "@/lib/discover-regions";
import type { Town } from "@/lib/discover";

const labels: Record<string, { x: number; y: number; title: string }> = {
  "greater-banjul": { x: 115, y: 92, title: "Banjul & Kanifing" },
  "west-coast": { x: 155, y: 490, title: "West Coast" },
  "north-bank": { x: 370, y: 92, title: "North Bank" },
  "lower-river": { x: 460, y: 490, title: "Lower River" },
  "central-river": { x: 700, y: 92, title: "Central River" },
  "upper-river": { x: 970, y: 490, title: "Upper River" },
};
const anchors: Record<string, [number, number]> = {
  "greater-banjul": [98, 251], "west-coast": [128, 320],
  "north-bank": [370, 208], "lower-river": [460, 264],
  "central-river": [700, 205], "upper-river": [910, 264],
};

export function DiscoverMap({ towns, onSelect, onRegionSelect }: {
  towns: Town[]; onSelect: (slug: string) => void; onRegionSelect: (slug: string) => void;
}) {
  const [highlight, setHighlight] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const active = discoverRegions.find(r => r.slug === highlight);
  const peek = towns.find(t => t.slug === preview);
  const photo = peek?.photos[0] ?? active?.panel.photos[0];
  const choose = (slug: string) => { setHighlight(slug); onRegionSelect(slug); };
  return <>
    <div className="dg-atlas-layout">
      <div className="dg-atlas">
        <svg viewBox="0 0 1100 550" className="dg-country-map" role="group" aria-label="Map of The Gambia’s six tourism regions">
          <text x="45" y="55" className="dg-ocean-label">ATLANTIC OCEAN</text>
          <text x="525" y="420" className="dg-neighbour-label">SENEGAL</text>
          {outlines.regions.map(region => <path key={region.slug} d={region.path}
            className={`dg-region-shape ${highlight === region.slug ? "is-active" : ""}`}
            role="button" tabIndex={0} aria-label={`Explore ${discoverRegions.find(r => r.slug === region.slug)?.name ?? region.slug}`}
            onMouseEnter={() => { setHighlight(region.slug); setPreview(null); }}
            onFocus={() => { setHighlight(region.slug); setPreview(null); }}
            onClick={() => choose(region.slug)}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(region.slug); } }} />)}
          {towns.map(t => <circle key={t.slug} cx={(t.lng + 16.85) * 305 + 42} cy={(13.88 - t.lat) * 305 + 120} r="4"
            className={`dg-town-dot ${preview === t.slug ? "is-active" : ""}`}
            role="button" tabIndex={0} aria-label={`Explore ${t.name}`}
            onMouseEnter={() => { setPreview(t.slug); setHighlight(townRegion(t.slug) ?? null); }}
            onFocus={() => { setPreview(t.slug); setHighlight(townRegion(t.slug) ?? null); }}
            onClick={() => onSelect(t.slug)}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(t.slug); } }} />)}
          {outlines.regions.map(region => {
            const label = labels[region.slug]; const anchor = anchors[region.slug];
            if (!label || !anchor) return null;
            return <g key={region.slug} className={`dg-map-label ${highlight === region.slug ? "is-active" : ""}`}
              role="button" tabIndex={0} aria-label={`Open ${label.title}`}
              onMouseEnter={() => { setHighlight(region.slug); setPreview(null); }}
              onFocus={() => { setHighlight(region.slug); setPreview(null); }}
              onClick={() => choose(region.slug)}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(region.slug); } }}>
              <line x1={label.x} y1={label.y + (label.y < 200 ? 22 : -22)} x2={anchor[0]} y2={anchor[1]} />
              <rect x={label.x - 102} y={label.y - 23} width="204" height="46" rx="23" />
              <text x={label.x} y={label.y + 5} textAnchor="middle">{label.title}</text>
            </g>;
          })}
        </svg>
        <div className="dg-map-credit"><a href={outlines.source} target="_blank" rel="noreferrer">{outlines.credit}</a></div>
      </div>
      <aside className="dg-region-nav" aria-label="Explore by region">
        <p className="dg-kicker">Coast to river country</p>
        {discoverRegions.map(r => {
          const shape = outlines.regions.find(s => s.slug === r.slug);
          return <Button key={r.slug} variant="ghost" className={`dg-region-option ${highlight === r.slug ? "is-active" : ""}`}
            onMouseEnter={() => { setHighlight(r.slug); setPreview(null); }}
            onFocus={() => { setHighlight(r.slug); setPreview(null); }} onClick={() => choose(r.slug)}>
            <svg viewBox={shape?.viewBox ?? "0 100 1100 360"} className="dg-region-mini" aria-hidden>{shape && <path d={shape.path} />}</svg>
            <span className="min-w-0"><strong>{labels[r.slug]?.title ?? r.name}</strong><small>{r.panel.sites.length} places to explore</small></span>
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </Button>;
        })}
      </aside>
    </div>
    <div className="dg-destination-strip">
      {photo && <figure className="dg-atlas-preview"><img src={photo.url} alt={photo.alt} referrerPolicy="no-referrer" /><figcaption>{photo.credit}</figcaption><strong>{peek?.name ?? active?.name}</strong></figure>}
      <nav className="dg-town-directory" aria-label="Towns and cities">
        {towns.map(t => <Button key={t.slug} variant="ghost" className={`dg-town-option ${preview === t.slug ? "is-active" : ""}`}
          onMouseEnter={() => { setPreview(t.slug); setHighlight(townRegion(t.slug) ?? null); }}
          onFocus={() => { setPreview(t.slug); setHighlight(townRegion(t.slug) ?? null); }} onClick={() => onSelect(t.slug)}>
          <MapPin className="size-4 shrink-0" aria-hidden /><span className="min-w-0">{t.name}</span><ArrowUpRight className="size-3 shrink-0" aria-hidden />
        </Button>)}
      </nav>
    </div>
  </>;
}