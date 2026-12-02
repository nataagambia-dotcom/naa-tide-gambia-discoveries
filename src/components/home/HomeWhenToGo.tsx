import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Sun, CloudRain, Thermometer } from "lucide-react";
import { months } from "@/lib/experience";

// Approximate Banjul climate averages (°C high / mm rain).
const climate = [
  [31, 0], [33, 0], [34, 0], [33, 0], [32, 1], [32, 70], [31, 180], [30, 270], [31, 200], [32, 80], [32, 2], [31, 1],
] as const;
const accents = ["--brand-blue", "--brand-green", "--brand-red"];

export function HomeWhenToGo() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(new Date().getMonth());
  const go = (i: number) => {
    const n = (i + 12) % 12;
    setActive(n);
    track.current?.children[n]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };
  return (
    <section className="py-16" aria-labelledby="when-to-go">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Best time to visit</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="when-to-go" className="font-display text-3xl md:text-5xl">When to go to The Gambia</h2>
            <p className="mt-3 text-muted-foreground">Sunshine from November to May, lush green rains from June to October. Every month on the Smiling Coast has its own festivals, flavours and experiences.</p>
          </div>
          <div className="flex gap-2">
            <button aria-label="Previous month" onClick={() => go(active - 1)} className="rounded-full border p-3 hover:bg-muted"><ChevronLeft className="h-5 w-5" /></button>
            <button aria-label="Next month" onClick={() => go(active + 1)} className="rounded-full border p-3 hover:bg-muted"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Months">
          {months.map((m, i) => (
            <button key={m.short} role="tab" aria-selected={i === active} onClick={() => go(i)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${i === active ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-accent"}`}>
              {m.short}
            </button>
          ))}
        </div>
      </div>
      <div ref={track} className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 md:px-[max(1rem,calc((100vw-80rem)/2+1rem))]">
        {months.map((m, i) => {
          const [hi, rain] = climate[i] ?? [31, 0];
          const p = m.items[0]?.photo;
          const wet = rain > 50;
          return (
            <article key={m.short} onClick={() => setActive(i)}
              style={{ borderTopColor: `var(${accents[i % 3]})` }}
              className={`group w-[85vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-2xl border border-t-8 bg-card shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl ${i === active ? "ring-2 ring-primary" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                {p && <img src={p.url} alt={m.items[0]?.title ?? m.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold">{m.num} · {m.short}</span>
              </div>
              {p && <p className="px-4 pt-1 text-[10px] text-muted-foreground">Photo: {p.artist} · {p.license} · Wikimedia Commons</p>}
              <div className="p-5">
                <h3 className="font-display text-2xl">The Gambia in {m.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{m.theme.replace(/^Theme:\s*/, "")}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">{wet ? <CloudRain className="h-4 w-4" /> : <Sun className="h-4 w-4" />}{m.season}</span>
                  <span className="inline-flex items-center gap-1"><Thermometer className="h-4 w-4" />~{hi}°C · {rain} mm rain</span>
                </div>
                <p className="mt-3 line-clamp-3 text-sm">{m.summary}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {m.items.slice(0, 3).map((it) => <li key={it.title} className="truncate">• {it.title}</li>)}
                </ul>
                <Link to="/experience/smiling-coast" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">See {m.name} in the calendar →</Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
