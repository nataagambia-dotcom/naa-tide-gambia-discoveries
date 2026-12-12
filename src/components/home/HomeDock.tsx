import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Share2, Route as RouteIcon, X, Copy, Instagram, Facebook, Grid2X2, LocateFixed } from "lucide-react";
import "./HomeDock.css";
import { NearMe } from "./NearMe";

type Panel = "time" | "map" | "share" | "plan" | "near";
const cities = [
  ["Los Angeles", "America/Los_Angeles"], ["New York", "America/New_York"], ["Toronto", "America/Toronto"],
  ["São Paulo", "America/Sao_Paulo"], ["London", "Europe/London"], ["Paris", "Europe/Paris"], ["Berlin", "Europe/Berlin"],
  ["Stockholm", "Europe/Stockholm"], ["Madrid", "Europe/Madrid"], ["Lagos", "Africa/Lagos"], ["Dakar", "Africa/Dakar"],
  ["Accra", "Africa/Accra"], ["Cairo", "Africa/Cairo"], ["Johannesburg", "Africa/Johannesburg"], ["Dubai", "Asia/Dubai"],
  ["Riyadh", "Asia/Riyadh"], ["Mumbai", "Asia/Kolkata"], ["Beijing", "Asia/Shanghai"], ["Hong Kong", "Asia/Hong_Kong"],
  ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney"],
] as const;
const towns = [
  { name: "Banjul", x: 30, y: 52 }, { name: "Serrekunda", x: 26, y: 60 }, { name: "Brikama", x: 36, y: 68 },
  { name: "Gunjur", x: 14, y: 72 }, { name: "Juffureh", x: 60, y: 46 }, { name: "Farafenni", x: 130, y: 50 },
  { name: "Soma", x: 132, y: 66 }, { name: "Janjanbureh", x: 205, y: 58 }, { name: "Basse", x: 262, y: 62 },
];

function offsetMinutes(zone: string, at: Date) {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" }).formatToParts(at).find(p => p.type === "timeZoneName")?.value ?? "GMT";
  const m = /GMT([+-])(\d{2}):?(\d{2})?/.exec(part);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}
function diffLabel(min: number) {
  if (min === 0) return "Same time";
  const h = Math.abs(min) / 60;
  return `${min > 0 ? "+" : "−"}${Number.isInteger(h) ? h : h.toFixed(1)} hours`;
}

export function HomeDock() {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<Panel | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  const tools = useRef<HTMLDivElement>(null);
  useEffect(() => { setNow(new Date()); const t = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(t); }, []);
  useEffect(() => {
    const close = () => { setExpanded(false); setOpen(null); };
    const keydown = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    const pointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !tools.current?.contains(event.target)) close();
    };
    window.addEventListener("keydown", keydown);
    window.addEventListener("pointerdown", pointerDown);
    return () => { window.removeEventListener("keydown", keydown); window.removeEventListener("pointerdown", pointerDown); };
  }, []);

  const url = typeof window === "undefined" ? "https://nataagambia.com" : window.location.origin;
  const text = "Discover The Gambia with NaTAA — Come. Experience. Belong.";
  const copy = async () => { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2000); };
  const nativeShare = () => { if (navigator.share) void navigator.share({ title: "NaTAA Gambia", text, url }); else void copy(); };

  const items: { id: Panel; label: string; icon: React.ReactNode }[] = [
    { id: "time", label: "Gambia time", icon: <Clock /> },
    { id: "map", label: "Map of The Gambia", icon: <MapPin /> },
    { id: "share", label: "Share NaTAA Gambia", icon: <Share2 /> },
    { id: "plan", label: "Plan your trip", icon: <RouteIcon /> },
  ];

  return <div className="home-dock-shell" ref={tools}>
    <nav className="home-dock" aria-label="Quick tools">
      <button type="button" className="home-dock-toggle" aria-label="Open or close Quick Tools" aria-expanded={expanded} onClick={() => { setExpanded(value => !value); setOpen(null); }}>{expanded ? <X /> : <Grid2X2 />}</button>
      {expanded && <div className="home-dock-menu">
        {items.map(i => <button key={i.id} type="button" className="home-dock-item" aria-label={i.label} title={i.label} aria-expanded={open === i.id} data-active={open === i.id} onClick={() => { setOpen(current => current === i.id ? null : i.id); setExpanded(false); }}><span className="home-dock-label">{i.label}</span><span className="home-dock-symbol">{i.icon}</span></button>)}
        <button type="button" className="home-dock-item" aria-label="What's near me" title="What's near me" aria-expanded={open === "near"} data-active={open === "near"} onClick={() => { setOpen("near"); setExpanded(false); }}><span className="home-dock-label">What’s near me?</span><span className="home-dock-symbol"><LocateFixed /></span></button>
      </div>}
    </nav>
    <NearMe trigger={false} open={open === "near"} onOpenChange={value => setOpen(value ? "near" : null)} />
    {open && open !== "near" && <div className="home-dock-panel" role="dialog" aria-label={items.find(i => i.id === open)?.label}>
      <button type="button" className="home-dock-close" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
      {open === "time" && now && <div>
        <p className="hd-kicker">Local time in The Gambia</p>
        <p className="hd-date">{new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Banjul", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now)}</p>
        <p className="hd-clock">{new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Banjul", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now)}</p>
        <dl className="hd-facts">
          <div><dt>Time zone</dt><dd>Africa/Banjul</dd></div>
          <div><dt>Offset</dt><dd>GMT+0 · Greenwich Mean Time</dd></div>
          <div><dt>Daylight saving</dt><dd>Not observed</dd></div>
          <div><dt>Your time zone</dt><dd>{Intl.DateTimeFormat().resolvedOptions().timeZone}</dd></div>
        </dl>
        <p className="hd-sub">Time difference with world cities</p>
        <ul className="hd-cities">{cities.map(([n, z]) => <li key={z}><span>{n}</span><span>{new Intl.DateTimeFormat("en-GB", { timeZone: z, hour: "2-digit", minute: "2-digit" }).format(now)}</span><strong>{diffLabel(offsetMinutes(z, now))}</strong></li>)}</ul>
      </div>}
      {open === "map" && <div>
        <p className="hd-kicker">The Smiling Coast</p><h2 className="hd-title">Map of The Gambia</h2>
        <svg viewBox="0 0 300 120" className="hd-map" role="img" aria-label="Outline map of The Gambia with main towns">
          <rect width="300" height="120" className="hd-sea" />
          <path className="hd-land" d="M8 44 L40 42 L70 36 L110 38 L150 34 L190 40 L230 42 L270 46 L292 50 L292 64 L268 70 L230 68 L196 72 L160 74 L120 78 L80 76 L50 82 L10 80 Z" />
          <path className="hd-river" d="M24 56 C60 54 80 60 110 58 S170 56 200 60 S260 58 292 57" />
          {towns.map(t => <g key={t.name}><circle cx={t.x} cy={t.y} r="2.6" className="hd-pin" /><text x={t.x} y={t.y - 5} className="hd-label">{t.name}</text></g>)}
        </svg>
        <div className="hd-actions"><Link to="/map" className="hd-btn">Open the tourism map</Link><a href="#discover-gambia" className="hd-btn hd-btn-ghost" onClick={() => setOpen(null)}>Discover towns</a></div>
      </div>}
      {open === "share" && <div>
        <p className="hd-kicker">Spread the word</p><h2 className="hd-title">Share NaTAA Gambia</h2>
        <div className="hd-share">
          <a href="https://www.instagram.com/nataa.gambia/" target="_blank" rel="noreferrer"><Instagram />Instagram</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer"><Facebook />Facebook</a>
          <a href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">X</a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">TikTok</a>
          <button type="button" onClick={() => void copy()}><Copy />{copied ? "Link copied" : "Copy link"}</button>
        </div>
        <p className="hd-note">Instagram and TikTok don't accept web links directly — copy the link, then paste it into your story or bio.</p>
        <button type="button" className="hd-btn" onClick={nativeShare}>Share from this device</button>
      </div>}
      {open === "plan" && <div>
        <p className="hd-kicker">Your journey starts here</p><h2 className="hd-title">Plan your trip</h2>
        <p className="hd-body">Build your own list of places and experiences, or answer a few questions and let us suggest a journey.</p>
        <div className="hd-actions"><Link to="/trip-planner" className="hd-btn">Open my trip planner</Link><Link to="/let-us-choose" className="hd-btn hd-btn-ghost">Get recommendations</Link><Link to="/visit" className="hd-btn hd-btn-ghost">Travel essentials</Link></div>
      </div>}
    </div>}
  </div>;
}
