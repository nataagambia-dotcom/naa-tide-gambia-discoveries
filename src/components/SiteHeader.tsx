import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Globe, Menu, Search, User, X, ChevronDown } from "lucide-react";
import logo from "@/assets/nataa-logo.png.asset.json";
import { leftTabs, rightTabs, allTabs, slugify, type NavTab } from "@/lib/navigation";

const socials = [
  { name: "Instagram", href: "https://www.instagram.com", d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm9 9.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4ZM17.5 6.5h0", stroke: true },
  { name: "Facebook", href: "https://www.facebook.com", d: "M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.03 24 18.06 24 12.07z" },
  { name: "TikTok", href: "https://www.tiktok.com", d: "M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.81-2.47V9.68a5.68 5.68 0 1 0 4.9 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" },
  { name: "YouTube", href: "https://www.youtube.com", d: "M23.5 6.19a3 3 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3 3 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3 3 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3 3 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" },
  { name: "Pinterest", href: "https://www.pinterest.com", d: "M12 0a12 12 0 0 0-4.37 23.17c-.1-.95-.2-2.4.04-3.44l1.4-5.97s-.35-.71-.35-1.78c0-1.67.97-2.91 2.17-2.91 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 4-.28 1.19.6 2.17 1.78 2.17 2.13 0 3.77-2.25 3.77-5.5 0-2.87-2.06-4.88-5-4.88-3.42 0-5.42 2.56-5.42 5.2 0 1.04.4 2.14.9 2.74.1.12.1.23.08.35l-.33 1.35c-.05.22-.18.27-.4.16-1.5-.69-2.43-2.88-2.43-4.64 0-3.78 2.74-7.26 7.92-7.26 4.16 0 7.39 2.97 7.39 6.93 0 4.13-2.6 7.46-6.23 7.46-1.22 0-2.36-.63-2.76-1.38l-.75 2.85c-.27 1.04-1 2.35-1.5 3.15A12 12 0 1 0 12 0Z" },
];

const languages = ["English", "Français", "Deutsch", "Español", "العربية", "Wolof"];

function LanguageSelect({ compact = false }: { compact?: boolean }) {
  return (
    <label className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-semibold text-brand-navy">
      <Globe className="size-3.5 shrink-0" aria-hidden />
      <span className="sr-only">Language</span>
      <select defaultValue="English" className="cursor-pointer bg-transparent outline-hidden">
        {languages.map((l) => (
          <option key={l} value={l}>{compact ? l.slice(0, 2).toUpperCase() : l}</option>
        ))}
      </select>
    </label>
  );
}

function VisitButton({ className = "" }: { className?: string }) {
  return (
    <a href="#visit" className={`visit-cta inline-flex items-center justify-center whitespace-nowrap rounded-md font-extrabold text-primary-foreground ${className}`}>
      Visit The Gambia
    </a>
  );
}

function DesktopTab({ tab, side }: { tab: NavTab; side: "left" | "right" }) {
  return (
    <div className="group/tab static">
      <button
        className={`nav-tab relative flex h-16 items-center gap-1 whitespace-nowrap px-1 text-[clamp(10px,0.78vw,14px)] font-extrabold ${side === "left" ? "text-brand-blue" : "text-brand-green"}`}
        aria-haspopup="true"
      >
        {tab.label}
        <ChevronDown className="hidden size-3 opacity-60 transition-transform xl:block group-hover/tab:rotate-180" aria-hidden />
      </button>
      <div className="invisible absolute inset-x-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-200 group-hover/tab:visible group-hover/tab:translate-y-0 group-hover/tab:opacity-100 group-focus-within/tab:visible group-focus-within/tab:translate-y-0 group-focus-within/tab:opacity-100">
        <div className="mx-auto max-w-[1500px] px-6 pb-6">
          <div className="rounded-b-xl border border-t-0 border-border bg-card p-8 shadow-elegant">
            <div className="mb-6 flex items-baseline justify-between border-b border-border pb-4">
              <h2 className="font-display text-2xl text-brand-navy">{tab.label}</h2>
              <span className="font-display text-sm italic text-gold">Come. Experience. Belong.</span>
            </div>
            <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${Math.min(tab.groups.length, 6)}, minmax(0, 1fr))` }}>
              {tab.groups.map((g, i) => (
                <div key={i} className="min-w-0">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-brand-navy">{g.title}</h3>
                  <ul className="space-y-2">
                    {g.items.map((it) => (
                      <li key={it}>
                        <a href={`#${slugify(it)}`} className="text-sm text-foreground/80 transition-colors hover:text-brand-red">{it}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40 border-b-4 border-brand-green bg-card">
      <div className="flag-band h-3 xl:h-7" aria-hidden />

      {/* Desktop */}
      <div className="hidden xl:block">
        <div className="flex items-center justify-end gap-5 px-7 py-2 text-xs font-semibold text-brand-navy">
          <nav aria-label="Social media" className="flex items-center gap-3.5">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="transition-colors hover:text-brand-red">
                <svg viewBox="0 0 24 24" className="size-4" fill={s.stroke ? "none" : "currentColor"} stroke={s.stroke ? "currentColor" : "none"} strokeWidth={2} strokeLinecap="round"><path d={s.d} /></svg>
              </a>
            ))}
          </nav>
          <a href="#sign-in" className="flex items-center gap-1.5 hover:text-brand-red"><User className="size-3.5" />Sign in</a>
          <LanguageSelect />
        </div>

        {/* Symmetric gutters keep the logo on the true viewport centre */}
        <div className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-[clamp(192px,12.5vw,240px)] pb-5">
          <nav aria-label="Primary left" className="flex items-center justify-evenly gap-2 border-y-2 border-brand-blue">
            {leftTabs.map((t) => <DesktopTab key={t.slug} tab={t} side="left" />)}
          </nav>
          <Link to="/" aria-label="NaTAA Gambia home" className="-mt-10 px-4">
            <img src={logo.url} alt="NaTAA — Let's Go2 Gambia" width={1254} height={1254} className="block aspect-square w-[clamp(110px,10vw,170px)] mix-blend-multiply" />
          </Link>
          <nav aria-label="Primary right" className="flex items-center justify-evenly gap-2 border-y-2 border-brand-green">
            {rightTabs.map((t) => <DesktopTab key={t.slug} tab={t} side="right" />)}
          </nav>
          <div className="absolute right-[clamp(10px,1.2vw,24px)] top-[calc(50%-2.5rem)] -translate-y-1/2">
            <VisitButton className="px-[clamp(10px,1vw,18px)] py-3 text-[clamp(11px,0.9vw,14px)]" />
          </div>
        </div>
      </div>

      {/* Mobile & tablet */}
      <div className="xl:hidden">
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 px-3 pt-2">
          <div className="justify-self-start pt-3"><LanguageSelect compact /></div>
          <Link to="/" aria-label="NaTAA Gambia home">
            <img src={logo.url} alt="NaTAA — Let's Go2 Gambia" width={1254} height={1254} className="block aspect-square w-[clamp(88px,22vw,120px)] mix-blend-multiply" />
          </Link>
          <div className="justify-self-end pt-1"><VisitButton className="px-2.5 py-2 text-[11px] sm:px-4 sm:text-sm" /></div>
        </div>
        <div className="flex items-center justify-between border-t border-border px-3 py-1.5">
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-bold text-brand-navy">
            {open ? <X className="size-5" /> : <Menu className="size-5" />} Menu
          </button>
          <button aria-label="Search" className="rounded-md p-2 text-brand-navy"><Search className="size-5" /></button>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="max-h-[75vh] overflow-y-auto border-t border-border px-4 pb-6">
            {allTabs.map((t, i) => (
              <details key={t.slug} className="group border-b border-border">
                <summary className={`flex cursor-pointer list-none items-center justify-between py-3.5 font-extrabold ${i < 3 ? "text-brand-blue" : "text-brand-green"}`}>
                  {t.label}
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 pb-4 pl-2">
                  {t.groups.map((g, gi) => (
                    <div key={gi}>
                      {g.title.trim() && <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">{g.title}</p>}
                      <ul className="space-y-1.5">
                        {g.items.map((it) => <li key={it}><a href={`#${slugify(it)}`} onClick={() => setOpen(false)} className="text-sm text-foreground/80">{it}</a></li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
            <div className="mt-5 flex items-center justify-between">
              <a href="#sign-in" className="flex items-center gap-1.5 text-sm font-semibold text-brand-navy"><User className="size-4" />Sign in</a>
              <div className="flex gap-3 text-brand-navy">
                {socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                    <svg viewBox="0 0 24 24" className="size-5" fill={s.stroke ? "none" : "currentColor"} stroke={s.stroke ? "currentColor" : "none"} strokeWidth={2}><path d={s.d} /></svg>
                  </a>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
