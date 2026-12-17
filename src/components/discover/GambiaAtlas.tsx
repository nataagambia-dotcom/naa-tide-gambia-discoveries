import { useMemo, type KeyboardEvent, type MouseEvent } from "react";
import geography from "@/data/discover-geo.json";
import type { Town } from "@/lib/discover";
import { townHero } from "@/lib/town-media";
import { geometryPath, makeProjection, nearestWithin, pillWidth, type Bounds, type Geometry, type Rect } from "./atlas-layout";

export type AtlasView = "country" | "coast";

type Props = {
  view: AtlasView;
  towns: Town[];
  active: string | null;
  region: string | null;
  onHover: (slug: string | null) => void;
  onChoose: (slug: string) => void;
};

const VIEW_W = 1200;
const VIEW_H = 560;
const RECT: Rect = { x: 40, y: 50, width: 1120, height: 460 };
export const VIEWS: Record<AtlasView, Bounds> = {
  country: { west: -16.86, east: -13.77, south: 13.04, north: 13.84 },
  coast: { west: -16.84, east: -16.5, south: 13.35, north: 13.51 },
};
const PILL_H = 26;
/** Screen pixels around a tap in which the nearest town dot is chosen. */
const TAP_REACH = 24;

export const inView = (town: Town, view: AtlasView) => {
  const b = VIEWS[view];
  return town.lng >= b.west && town.lng <= b.east && town.lat >= b.south && town.lat <= b.north;
};

type Box = { x: number; y: number; w: number; h: number };
const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Clean single-silhouette atlas: every town is a dot, names are placed only where they fit without overlap. */
export function GambiaAtlas({ view, towns, active, region, onHover, onChoose }: Props) {
  const layout = useMemo(() => {
    const project = makeProjection(VIEWS[view], RECT);
    const regions = geography.regions.map(item => ({ slug: item.slug, d: geometryPath(item.geometry as Geometry, project) }));
    const outlines = new Map(geography.towns.flatMap(item => item.geometry ? [[item.slug, geometryPath(item.geometry as Geometry, project)] as const] : []));
    const visible = towns.filter(town => inView(town, view)).map(town => ({ town, dot: project(town.lng, town.lat) }));
    // Busiest destinations claim label space first; the rest stay as dots and appear in the side list.
    const order = [...visible].sort((a, b) => (b.town.sites.length + b.town.beyond.length) - (a.town.sites.length + a.town.beyond.length));
    const taken: Box[] = visible.map(({ dot }) => ({ x: dot[0] - 5, y: dot[1] - 5, w: 10, h: 10 }));
    const labels = new Map<string, Box>();
    for (const { town, dot } of order) {
      const w = pillWidth(town.name) - 6;
      const tries: Box[] = [
        { x: dot[0] - w / 2, y: dot[1] - PILL_H - 9, w, h: PILL_H },
        { x: dot[0] - w / 2, y: dot[1] + 9, w, h: PILL_H },
        { x: dot[0] + 10, y: dot[1] - PILL_H / 2, w, h: PILL_H },
        { x: dot[0] - w - 10, y: dot[1] - PILL_H / 2, w, h: PILL_H },
      ];
      const fit = tries.find(box => box.x > 4 && box.x + box.w < VIEW_W - 4 && box.y > 4 && box.y + box.h < VIEW_H - 4 && !taken.some(other => overlaps({ x: box.x - 4, y: box.y - 3, w: box.w + 8, h: box.h + 6 }, other)));
      if (fit) { taken.push(fit); labels.set(town.slug, fit); }
    }
    return { regions, outlines, visible, labels };
  }, [towns, view]);

  const key = (slug: string) => (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onChoose(slug); }
  };
  // A tap that lands beside a small dot still picks the nearest town within a finger's reach.
  const chooseNearest = (event: MouseEvent<SVGSVGElement>) => {
    if ((event.target as Element).closest(".gx-place")) return;
    const frame = event.currentTarget.getBoundingClientRect();
    if (!frame.width || !frame.height) return;
    const scale = Math.max(VIEW_W / frame.width, VIEW_H / frame.height);
    const x = VIEW_W / 2 + (event.clientX - frame.left - frame.width / 2) * scale;
    const y = VIEW_H / 2 + (event.clientY - frame.top - frame.height / 2) * scale;
    const spot = nearestWithin(layout.visible, x, y, TAP_REACH * scale);
    if (spot) onChoose(spot.town.slug);
  };
  const activeSpot = layout.visible.find(item => item.town.slug === active);
  const hero = activeSpot ? townHero(activeSpot.town.slug) ?? (activeSpot.town.photos[0] ? { src: activeSpot.town.photos[0].url, alt: activeSpot.town.photos[0].alt } : undefined) : undefined;
  const activeOutline = active ? layout.outlines.get(active) : undefined;

  return <div className="gx-atlas">
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="gx-svg" role="group" onClick={chooseNearest}
      aria-label={view === "country" ? "Map of The Gambia with every town and city" : "Close-up map of Greater Banjul and the Atlantic coast"}>
      <defs>
        <filter id="gx-shadow" x="-5%" y="-10%" width="110%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" floodOpacity=".28" /></filter>
      </defs>
      {view === "country" ? <>
        <text x={VIEW_W / 2} y={40} className="gx-neighbour">SENEGAL</text>
        <text x={VIEW_W / 2} y={VIEW_H - 18} className="gx-neighbour">SENEGAL</text>
        <text x={14} y={300} className="gx-ocean">Atlantic Ocean</text>
      </> : <text x={RECT.x + 20} y={RECT.y + 30} className="gx-ocean">Atlantic Ocean</text>}
      <g filter="url(#gx-shadow)">
        {layout.regions.map(item => <path key={item.slug} d={item.d} className={`gx-land ${region === item.slug ? "is-active" : ""}`} />)}
      </g>
      {activeOutline && <path d={activeOutline} className="gx-outline" />}
      {layout.visible.map(({ town, dot }) => {
        const on = active === town.slug;
        const box = layout.labels.get(town.slug);
        return <g key={town.slug} className={`gx-place ${on ? "is-active" : ""}`} role="button" tabIndex={0}
          aria-label={`${town.name}. Press to locate, press again to open its guide.`} aria-pressed={on}
          onMouseEnter={() => onHover(town.slug)} onMouseLeave={() => onHover(null)} onFocus={() => onHover(town.slug)} onBlur={() => onHover(null)}
          onClick={() => onChoose(town.slug)} onKeyDown={key(town.slug)}>
          <circle cx={dot[0]} cy={dot[1]} r={14} className="gx-hit" />
          {on && <circle cx={dot[0]} cy={dot[1]} r={13} className="gx-halo" />}
          <circle cx={dot[0]} cy={dot[1]} r={on ? 7 : 5} className="gx-dot" />
          {box && !on && <>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={box.h / 2} className="gx-pill" />
            <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 4.5} className="gx-pill-text">{town.name}</text>
          </>}
          <title>{town.name}</title>
        </g>;
      })}
    </svg>
    {activeSpot && <div className={`gx-badge ${activeSpot.dot[1] < 170 ? "is-below" : ""}`} aria-hidden
      style={{ left: `${(activeSpot.dot[0] / VIEW_W) * 100}%`, top: `${(activeSpot.dot[1] / VIEW_H) * 100}%` }}>
      <span className="gx-badge-photo">{hero && <img src={hero.src} alt="" />}</span>
      <span className="gx-badge-name">{activeSpot.town.name}</span>
      <span className="gx-badge-pin" />
    </div>}
  </div>;
}
