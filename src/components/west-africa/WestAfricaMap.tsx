import { lazy, Suspense, useId, type KeyboardEvent } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { waCountries, waNumber, type WaCountry, type WaRoute } from "@/lib/west-africa";

const ZoomSurface = lazy(() => import("@/components/west-africa/ZoomSurface"));
const R = 12;
function Node({ country, point, clip, active, dim, onSelect }: { country: WaCountry; point: { x: number; y: number }; clip: string; active: boolean; dim: boolean; onSelect: (id: string) => void }) {
  const r = country.id === "gambia" || country.id === "cameroon" ? R + 2 : R;
  const stripe = (n: number) => country.stripes === "h"
    ? <rect x={point.x - r} y={point.y - r + (n * 2 * r) / 3} width={2 * r} height={(2 * r) / 3 + 0.5} className={`twa-f${n + 1}`} />
    : <rect x={point.x - r + (n * 2 * r) / 3} y={point.y - r} width={(2 * r) / 3 + 0.5} height={2 * r} className={`twa-f${n + 1}`} />;
  const key = (event: KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(country.id); } };
  return <g className="twa-node" data-flag={country.id} data-active={active || undefined} data-dim={dim || undefined} role="button" tabIndex={0} aria-label={`${waNumber(country)}. ${country.name}`} aria-pressed={active} onClick={() => onSelect(country.id)} onKeyDown={key}>
    <clipPath id={clip}><circle cx={point.x} cy={point.y} r={r} /></clipPath>
    {active && <circle cx={point.x} cy={point.y} r={r + 7} className="twa-node-halo" />}
    <g clipPath={`url(#${clip})`}>{stripe(0)}{stripe(1)}{stripe(2)}</g>
    <circle cx={point.x} cy={point.y} r={r} className="twa-node-ring" />
  </g>;
}

/** Corridor schematic from The Gambia to Cameroon; every country stop is a button painted in its flag colours. */
export function WestAfricaMap({ selected, route, onSelect }: { selected: string; route?: WaRoute | undefined; onSelect: (id: string) => void }) {
  const uid = useId().replace(/:/g, "");
  const map = <svg viewBox="0 0 1060 415" className="twa-map" role="group" aria-label="Corridor map from The Gambia at the westernmost tip across West Africa to Cameroon. Select a country stop.">
    <path d="M0 108 L64 108 C84 160, 128 216, 202 266 C292 314, 438 310, 598 294 C724 284, 814 282, 882 290 C902 314, 908 354, 912 415 L0 415 Z" className="twa-map-sea" />
    <path d="M64 108 C84 160, 128 216, 202 266 C292 314, 438 310, 598 294 C724 284, 814 282, 882 290 C902 314, 908 354, 912 415" className="twa-map-coast" />
    <text x="30" y="350" className="twa-map-water">ATLANTIC OCEAN</text>
    <text x="615" y="372" className="twa-map-water">GULF OF GUINEA</text>
    <text x="405" y="36" className="twa-map-belt" data-route="b">ROUTE B: SAHELIAN &amp; SAVANNA EXPRESS</text>
    <text x="330" y="338" className="twa-map-belt" data-route="a">ROUTE A: ATLANTIC &amp; GULF ARC</text>
    <line x1="876" y1="62" x2="876" y2="392" className="twa-map-bloc" />
    <rect x="814" y="64" width="126" height="24" rx="6" className="twa-map-bloc-tag" />
    <text x="877" y="80" textAnchor="middle" className="twa-map-bloc-text">ECOWAS → CEMAC</text>
    <path d="M82 115 L204 110 L330 92 L465 92 L585 268 L680 264 L745 262 L830 268 L956 292" className="twa-map-line" data-route="b" data-dim={route === "a" || undefined} />
    <path d="M82 115 L110 154 L136 188 L188 224 L248 258 L328 282 L450 276 L585 268 L680 264 L745 262 L830 268 L956 292" className="twa-map-line" data-route="a" data-dim={route === "b" || undefined} />
    <path d="M52 115 L128 114" className="twa-map-spine" />
    {waCountries.map(country => {
      const active = country.id === selected, dim = !!route && !country.routes.includes(route);
      const box = country.id === "gambia" ? <rect x="10" y="66" width="148" height="30" rx="7" className="twa-map-box" data-flag="gambia" /> : country.id === "cameroon" ? <rect x="892" y="232" width="148" height="30" rx="7" className="twa-map-box" data-flag="cameroon" /> : null;
      return <g key={country.id} data-dim={dim || undefined} className="twa-stop">
        {box}
        <text x={country.label.x} y={country.label.y} textAnchor={country.label.anchor} className="twa-map-label" data-boxed={box ? true : undefined} data-active={active || undefined} onClick={() => onSelect(country.id)}>{country.mapLabel ?? `${waNumber(country)}. ${country.name}`}</text>
        {!(route === "b" && country.nodeB) && <Node country={country} point={country.node} clip={`${uid}-${country.id}`} active={active} dim={dim} onSelect={onSelect} />}
        {country.nodeB && route !== "a" && <Node country={country} point={country.nodeB} clip={`${uid}-${country.id}-b`} active={active} dim={dim} onSelect={onSelect} />}
      </g>;
    })}
  </svg>;
  return <ClientOnly fallback={<div className="twa-map-scroll">{map}</div>}><Suspense fallback={<div className="twa-map-scroll">{map}</div>}><ZoomSurface>{map}</ZoomSurface></Suspense></ClientOnly>;
}

export function WaLegend() {
  return <p className="twa-legend"><span data-route="a">Route A: Atlantic &amp; Gulf Arc</span><span data-route="b">Route B: Sahelian &amp; Savanna Express</span><span data-route="bloc">ECOWAS → CEMAC boundary</span><small>Illustrative schematic, not to scale. Each stop wears its country’s flag colours.</small></p>;
}

/** Credited photo, or the country's flag colours when no photo is held. */
export function WaPhotoPanel({ country, priority = false }: { country: WaCountry; priority?: boolean }) {
  if (!country.photo) return <div className="twa-flagcard" data-flag={country.id} data-stripes={country.stripes} role="img" aria-label={`Flag colours of ${country.name}`}><span>{country.name}</span></div>;
  return <figure className="twa-photo"><img src={country.photo.url} alt={country.photo.alt} width={1200} height={800} {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} /><figcaption><a href={country.photo.source} target="_blank" rel="noopener noreferrer">{country.photo.credit}</a></figcaption></figure>;
}

/** Row of flag-coloured country stops, in travel order. */
export function WaStopStrip({ stops, selected, onSelect }: { stops: WaCountry[]; selected: string; onSelect: (id: string) => void }) {
  return <ol className="twa-strip" aria-label="Country stops">{stops.map(country => <li key={country.id}><button type="button" data-flag={country.id} data-stripes={country.stripes} aria-pressed={country.id === selected} onClick={() => onSelect(country.id)}><i aria-hidden /><span>{waNumber(country)}</span>{country.name}</button></li>)}</ol>;
}
