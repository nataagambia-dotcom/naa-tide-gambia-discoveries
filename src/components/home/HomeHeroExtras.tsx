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
    <div className="hero-time-display"><svg className="gambia-analog" viewBox="0 0 100 100" role="img" aria-label="Analog clock showing Gambia time"><circle cx="50" cy="50" r="46" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="9" x2="50" y2="15" transform={`rotate(${i * 30} 50 50)`} />)}<line className="analog-hour" x1="50" y1="50" x2="50" y2="27" transform={`rotate(${now ? (now.getUTCHours() % 12) * 30 + now.getUTCMinutes() / 2 : 0} 50 50)`} /><line className="analog-minute" x1="50" y1="50" x2="50" y2="18" transform={`rotate(${now ? now.getUTCMinutes() * 6 : 0} 50 50)`} /><line className="analog-second" x1="50" y1="55" x2="50" y2="16" transform={`rotate(${now ? now.getUTCSeconds() * 6 : 0} 50 50)`} /><circle cx="50" cy="50" r="3" /></svg><p className="hero-time-clock"><strong>{t}</strong><span>{s}</span></p></div>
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
