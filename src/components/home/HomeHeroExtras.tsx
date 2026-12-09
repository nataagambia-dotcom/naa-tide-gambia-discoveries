import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Landmark, Drama, CircleDot } from "lucide-react";

/** Live Banjul time (GMT, no daylight saving) in a premium square. */
export function HeroGambiaTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const id = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(id); }, []);
  const t = now ? new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Banjul", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now) : "--:--";
  const s = now ? new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Banjul", second: "2-digit" }).format(now).padStart(2, "0") : "--";
  const d = now ? new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Banjul", weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(now) : "";
  return <div className="hero-time" aria-label="Current time in The Gambia" role="timer">
    <p className="hero-time-head"><span className="hero-time-flag" aria-hidden><i /><i /><i /><i /><i /></span>The Gambia · Banjul</p>
    <p className="hero-time-clock"><strong>{t}</strong><span>{s}</span></p>
    <p className="hero-time-foot"><span>{d}</span><b>GMT +0</b></p>
  </div>;
}

const unesco = [
  { icon: Landmark, title: "Kunta Kinteh Island & Related Sites", kind: "World Heritage · 2003", to: "/tourism-sites" },
  { icon: CircleDot, title: "Senegambian Stone Circles", kind: "World Heritage · 2006", to: "/tourism-sites" },
  { icon: Drama, title: "The Kankurang, Manding initiatory rite", kind: "Intangible Heritage · 2008", to: "/culture-heritage" },
] as const;

export function HeroUnesco() {
  return <section className="hero-unesco" aria-label="UNESCO designations in The Gambia">
    <p className="hero-unesco-title">3 UNESCO designations</p>
    <ul>{unesco.map(({ icon: Icon, ...u }) => <li key={u.title}><Link to={u.to}><Icon aria-hidden /><span><strong>{u.title}</strong><small>{u.kind}</small></span></Link></li>)}</ul>
  </section>;
}
