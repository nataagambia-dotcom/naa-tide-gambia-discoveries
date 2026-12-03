import { useMemo, type KeyboardEvent } from "react";
import geography from "@/data/discover-geo.json";
import { townRegion } from "@/lib/discover-regions";
import type { Town } from "@/lib/discover";
import { assignJogs, geometryPath, makeProjection, packLabels, pillWidth, type Bounds, type Geometry, type Rect } from "./atlas-layout";

type Props = {
  variant: "country" | "coast";
  towns: Town[];
  active: string | null;
  region: string | null;
  onHover: (slug: string | null) => void;
  onChoose: (slug: string) => void;
};

/** Area enlarged in the coast panel; towns inside it are labelled there instead of on the country view. */
export const COAST: Bounds = { west: -16.84, east: -16.5, south: 13.06, north: 13.51 };
const COUNTRY: Bounds = { west: -16.86, east: -13.77, south: 13.04, north: 13.84 };
const inCoast = (town: Town) => town.lng >= COAST.west && town.lng < COAST.east && town.lat >= COAST.south && town.lat <= COAST.north;

const PILL_H = 28;
const config = {
  country: { view: [1200, 640] as const, rect: { x: 40, y: 150, width: 1120, height: 330 } as Rect, bounds: COUNTRY },
  coast: { view: [680, 480] as const, rect: { x: 190, y: 20, width: 300, height: 440 } as Rect, bounds: COAST },
};

type Label = { town: Town; dot: [number, number]; box: { x: number; y: number; w: number }; leader: string };

export function GambiaAtlas({ variant, towns, active, region, onHover, onChoose }: Props) {
  const { view, rect, bounds } = config[variant];
  const layout = useMemo(() => {
    const project = makeProjection(bounds, rect);
    const regions = geography.regions.map(item => ({ slug: item.slug, d: geometryPath(item.geometry as Geometry, project) }));
    const settlements = geography.towns.flatMap(item => item.geometry ? [{ slug: item.slug, d: geometryPath(item.geometry as Geometry, project) }] : []);
    const labelled = towns.filter(town => (variant === "coast") === inCoast(town));
    const labels: Label[] = [];

    if (variant === "country") {
      const north = (town: Town) => { const r = townRegion(town.slug); return r === "north-bank" || (r === "central-river" && town.lat > 13.5); };
      const rows = [
        { side: "above" as const, y: 62, near: 140, far: 92, items: labelled.filter(north) },
        { side: "below" as const, y: 590, near: 492, far: 560, items: labelled.filter(town => !north(town)) },
      ];
      for (const row of rows) {
        const inputs = row.items.map(town => ({ id: town.slug, ideal: project(town.lng, town.lat)[0], size: pillWidth(town.name) }));
        const centres = packLabels(inputs, 16, view[0] - 16, 8);
        const jogs = assignJogs(inputs.map(input => ({ id: input.id, dot: input.ideal, label: centres.get(input.id) ?? input.ideal })), row.far, row.near);
        for (const town of row.items) {
          const dot = project(town.lng, town.lat);
          const cx = centres.get(town.slug) ?? dot[0];
          const w = pillWidth(town.name);
          const jog = jogs.get(town.slug) ?? row.far;
          const edge = row.side === "above" ? row.y + PILL_H / 2 : row.y - PILL_H / 2;
          labels.push({ town, dot, box: { x: cx - w / 2, y: row.y - PILL_H / 2, w }, leader: `M${dot[0].toFixed(1)} ${dot[1].toFixed(1)}V${jog.toFixed(1)}H${cx.toFixed(1)}V${edge}` });
        }
      }
    } else {
      const columns = [
        { side: "left" as const, edge: 150, near: 186, far: 156, items: labelled.filter(town => town.lng < -16.69) },
        { side: "right" as const, edge: 530, near: 496, far: 524, items: labelled.filter(town => town.lng >= -16.69) },
      ];
      for (const column of columns) {
        const inputs = column.items.map(town => ({ id: town.slug, ideal: project(town.lng, town.lat)[1], size: PILL_H }));
        const centres = packLabels(inputs, 8, view[1] - 8, 6);
        const jogs = assignJogs(inputs.map(input => ({ id: input.id, dot: input.ideal, label: centres.get(input.id) ?? input.ideal })), column.far, column.near);
        for (const town of column.items) {
          const dot = project(town.lng, town.lat);
          const cy = centres.get(town.slug) ?? dot[1];
          const w = pillWidth(town.name);
          const jog = jogs.get(town.slug) ?? column.far;
          const x = column.side === "left" ? column.edge - w : column.edge;
          labels.push({ town, dot, box: { x, y: cy - PILL_H / 2, w }, leader: `M${dot[0].toFixed(1)} ${dot[1].toFixed(1)}H${jog.toFixed(1)}V${cy.toFixed(1)}H${column.edge}` });
        }
      }
    }
    const extras = variant === "country" ? towns.filter(inCoast).map(town => ({ town, dot: project(town.lng, town.lat) })) : [];
    const [cx0, cy0] = project(COAST.west, COAST.north);
    const [cx1, cy1] = project(COAST.east, COAST.south);
    return { regions, settlements, labels, extras, coastBox: { x: cx0, y: cy0, w: cx1 - cx0, h: cy1 - cy0 } };
  }, [bounds, rect, towns, variant, view]);

  const key = (slug: string) => (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onChoose(slug); }
  };
  const clipId = `ga-clip-${variant}`;
  const activeLabel = layout.labels.find(item => item.town.slug === active);
  const activeOutline = layout.settlements.find(item => item.slug === active);

  return <svg viewBox={`0 0 ${view[0]} ${view[1]}`} className={`ga-svg ga-${variant}`} role="group"
    aria-label={variant === "country" ? "Map of The Gambia with its towns and cities" : "Enlarged map of Greater Banjul and the Atlantic coast"}>
    <defs>
      <clipPath id={clipId}><rect x={rect.x} y={rect.y} width={rect.width} height={rect.height} rx={variant === "coast" ? 18 : 0} /></clipPath>
      <filter id={`ga-shadow-${variant}`} x="-5%" y="-5%" width="110%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity=".18" /></filter>
    </defs>
    {variant === "country" ? <>
      <text x={view[0] / 2} y={128} className="ga-neighbour">SENEGAL</text>
      <text x={view[0] / 2} y={530} className="ga-neighbour">SENEGAL</text>
      <text x={20} y={232} className="ga-ocean">Atlantic</text><text x={20} y={250} className="ga-ocean">Ocean</text>
    </> : <>
      <rect x={rect.x} y={rect.y} width={rect.width} height={rect.height} rx={18} className="ga-inset-frame" />
      <text x={rect.x + 16} y={rect.y + rect.height - 30} transform={`rotate(-90 ${rect.x + 16} ${rect.y + rect.height - 30})`} className="ga-ocean">Atlantic Ocean</text>
    </>}
    <g clipPath={`url(#${clipId})`}>
      <g filter={`url(#ga-shadow-${variant})`}>
        {layout.regions.map(item => <path key={item.slug} d={item.d} className={`ga-region ${region === item.slug ? "is-active" : ""}`} />)}
      </g>
      {activeOutline && <path d={activeOutline.d} className="ga-settlement is-active" />}
    </g>
    {variant === "country" && <g className="ga-coast-box" aria-hidden>
      <rect x={layout.coastBox.x} y={layout.coastBox.y} width={layout.coastBox.w} height={layout.coastBox.h} rx={6} />
      <text x={layout.coastBox.x + layout.coastBox.w / 2} y={layout.coastBox.y + layout.coastBox.h + 16}>Coast · enlarged below</text>
    </g>}
    {layout.extras.map(({ town, dot }) => <circle key={town.slug} cx={dot[0]} cy={dot[1]} r={active === town.slug ? 6 : 3.2}
      className={`ga-mini-dot ${active === town.slug ? "is-active" : ""}`} onMouseEnter={() => onHover(town.slug)} onMouseLeave={() => onHover(null)} onClick={() => onChoose(town.slug)}><title>{town.name}</title></circle>)}
    {layout.labels.map(({ town, dot, box, leader }) => {
      const on = active === town.slug;
      return <g key={town.slug} className={`ga-place ${on ? "is-active" : ""}`} role="button" tabIndex={0}
        aria-label={`${town.name}, ${town.sites.length} places. Press to locate, press again to open.`} aria-pressed={on}
        onMouseEnter={() => onHover(town.slug)} onMouseLeave={() => onHover(null)} onFocus={() => onHover(town.slug)} onBlur={() => onHover(null)}
        onClick={() => onChoose(town.slug)} onKeyDown={key(town.slug)}>
        <path d={leader} className="ga-leader" />
        <circle cx={dot[0]} cy={dot[1]} r={on ? 7 : 4.5} className="ga-dot" />
        <rect x={box.x} y={box.y} width={box.w} height={PILL_H} rx={PILL_H / 2} className="ga-pill" />
        <text x={box.x + box.w / 2} y={box.y + PILL_H / 2 + 4.5} className="ga-pill-text">{town.name}</text>
      </g>;
    })}
    {activeLabel && <g className="ga-place is-active ga-top" aria-hidden>
      <path d={activeLabel.leader} className="ga-leader" />
      <circle cx={activeLabel.dot[0]} cy={activeLabel.dot[1]} r={7} className="ga-dot" />
      <rect x={activeLabel.box.x} y={activeLabel.box.y} width={activeLabel.box.w} height={PILL_H} rx={PILL_H / 2} className="ga-pill" />
      <text x={activeLabel.box.x + activeLabel.box.w / 2} y={activeLabel.box.y + PILL_H / 2 + 4.5} className="ga-pill-text">{activeLabel.town.name}</text>
    </g>}
  </svg>;
}
