import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getLanguage, getLanguageStatus, getServerLanguage, getServerLanguageStatus, languageLabel, setLanguage, siteLanguages, startLanguage, subscribeLanguage } from "@/lib/site-language";
import { useRouterState } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Sparkles, Clock, Globe, Menu, Search, User, X, ChevronDown, ChevronLeft } from "lucide-react";
import logo from "@/assets/nataa-logo.png.asset.json";
import { leftTabs, rightTabs, allTabs, type NavTab } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { MenuPanel } from "@/components/MenuPanel";

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/nataa.gambia/", d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm9 9.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4ZM17.5 6.5h0", stroke: true },
  { name: "Facebook", href: "https://www.facebook.com", d: "M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.03 24 18.06 24 12.07z" },
  { name: "TikTok", href: "https://www.tiktok.com", d: "M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.81-2.47V9.68a5.68 5.68 0 1 0 4.9 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" },
  { name: "YouTube", href: "https://www.youtube.com", d: "M23.5 6.19a3 3 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3 3 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3 3 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3 3 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" },
  { name: "Pinterest", href: "https://www.pinterest.com", d: "M12 0a12 12 0 0 0-4.37 23.17c-.1-.95-.2-2.4.04-3.44l1.4-5.97s-.35-.71-.35-1.78c0-1.67.97-2.91 2.17-2.91 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 4-.28 1.19.6 2.17 1.78 2.17 2.13 0 3.77-2.25 3.77-5.5 0-2.87-2.06-4.88-5-4.88-3.42 0-5.42 2.56-5.42 5.2 0 1.04.4 2.14.9 2.74.1.12.1.23.08.35l-.33 1.35c-.05.22-.18.27-.4.16-1.5-.69-2.43-2.88-2.43-4.64 0-3.78 2.74-7.26 7.92-7.26 4.16 0 7.39 2.97 7.39 6.93 0 4.13-2.6 7.46-6.23 7.46-1.22 0-2.36-.63-2.76-1.38l-.75 2.85c-.27 1.04-1 2.35-1.5 3.15A12 12 0 1 0 12 0Z" },
];

function LanguageSelect({ compact = false }: { compact?: boolean }) {
  const code = useSyncExternalStore(subscribeLanguage, getLanguage, getServerLanguage);
  const status = useSyncExternalStore(subscribeLanguage, getLanguageStatus, getServerLanguageStatus);
  useEffect(() => { startLanguage(); }, []);
  return (
    <label translate="no" aria-busy={status === "loading"} className={`header-language notranslate relative inline-flex items-center gap-1 ${compact ? "header-language-compact" : ""}`}>
      <span aria-hidden>{languageLabel(code)}{status === "loading" ? "…" : ""}</span><ChevronDown className="size-3" aria-hidden />
      <span className="sr-only">Language</span>
      <select value={code} onChange={e => setLanguage(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0">
        {siteLanguages.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
      </select>
      <span role="status" className={status === "error" ? "header-language-note" : "sr-only"}>
        {status === "error" ? "Translation could not load. Please check your connection and try again." : status === "loading" ? "Translating this page" : ""}
      </span>
    </label>
  );
}

function VisitButton({ className = "", expanded, onClick }: { className?: string; expanded: boolean; onClick: () => void }) {
  return (
    <Button variant="visit" aria-expanded={expanded} aria-controls="menu-visit" onClick={onClick} className={`visit-cue ${className ?? ""}`}>
      Visit The Gambia
    </Button>
  );
}

function DesktopTab({ tab, side, expanded, onClick }: { tab: NavTab; side: "left" | "right"; expanded: boolean; onClick: () => void }) {
  return (
    <div className="static">
      <Button variant="navigation"
        className={`nav-tab ${side === "left" ? "menu-trigger-left" : "menu-trigger-right"}`}
        aria-expanded={expanded} aria-controls={`menu-${tab.slug}`} onClick={onClick}
      >
        {tab.label}
        <ChevronDown aria-hidden />
      </Button>
    </div>
  );
}

export function BanjulClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Banjul", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const [h = 0, m = 0, sec = 0] = (time ?? "00:00:00").split(":").map(Number);
  const hand = (deg: number, cls: string) => <span className={`clock-hand ${cls}`} style={{ transform: `translateX(-50%) rotate(${deg}deg)` }} />;
  return <span className="home-clock" aria-label="Current time in Banjul">
    <span className="clock-face" aria-hidden>{hand((h % 12) * 30 + m * 0.5, "is-h")}{hand(m * 6, "is-m")}{hand(sec * 6, "is-s")}</span>
    <span className="clock-text"><small><Clock className="size-3" />Banjul · GMT</small><strong>{time ?? "--:--:--"}</strong></span>
  </span>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const activeTab = allTabs.find(tab => tab.slug === active);
  const pathname = useRouterState({ select: st => st.location.pathname + st.location.searchStr });
  useEffect(() => { setActive(null); setOpen(false); }, [pathname]);
  const close = () => { setActive(null); triggerRef.current?.focus(); };
  const closeMobile = () => { setActive(null); setOpen(false); triggerRef.current?.focus(); };
  const toggle = (slug: string) => {
    if (document.activeElement instanceof HTMLElement) triggerRef.current = document.activeElement;
    setActive(current => current === slug ? null : slug);
  };
  const toggleMobile = (slug: string) => {
    if (document.activeElement instanceof HTMLElement) triggerRef.current = document.activeElement;
    if (open && active === slug) { setActive(null); setOpen(false); }
    else { setOpen(true); setActive(slug); }
  };
  const exploreMark = (mobile = false) => <Button variant="ghost" className="header-explore-mark" aria-label="Explore The Gambia" aria-expanded={active === "explore"} aria-controls={mobile ? "menu-mobile-explore" : "menu-explore"} onClick={() => mobile ? toggleMobile("explore") : toggle("explore")}><span>Explore <strong>The Gambia</strong></span><sup translate="no" className="notranslate">GM</sup><span className="header-gambia-flag" role="img" aria-label="Gambian flag" /><ChevronDown aria-hidden /></Button>;
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) { setActive(null); setOpen(false); }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActive(null); setOpen(false); triggerRef.current?.focus(); }
    };
    const measure = () => document.documentElement.style.setProperty("--header-height", `${headerRef.current?.offsetHeight ?? 160}px`);
    const desktopViewport = window.matchMedia("(min-width: 960px)");
    const resetMenu = () => { setActive(null); setOpen(false); };
    measure();
    desktopViewport.addEventListener("change", resetMenu);
    window.addEventListener("resize", measure);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { desktopViewport.removeEventListener("change", resetMenu); window.removeEventListener("resize", measure); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);

  return (
    <header ref={headerRef} className="site-header relative z-40 border-b border-border bg-card shadow-sm">
      
      {/* Desktop */}
      <div className="header-desktop">
        <div className="header-utility text-xs font-semibold text-brand-navy">
          <Link to="/let-us-choose" className="header-reco"><Sparkles aria-hidden /><span className="header-reco-rule" aria-hidden />Get recommendations</Link>
          <div className="header-utility-actions">
          <VisitButton expanded={active === "visit"} onClick={() => toggle("visit")} className="px-5 py-2.5 text-xs" />
          <nav aria-label="Social media" className="header-socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="transition-colors hover:text-brand-blue">
                <svg viewBox="0 0 24 24" className="size-3.5" fill={s.stroke ? "none" : "currentColor"} stroke={s.stroke ? "currentColor" : "none"} strokeWidth={2} strokeLinecap="round"><path d={s.d} /></svg>
              </a>
            ))}
          </nav>
          <LanguageSelect />
          <a href="#sign-in" className="header-signin"><User aria-hidden />Sign in</a>
          </div>
        </div>

        {/* Symmetric gutters keep the logo on the true viewport centre */}
        <div className="header-main relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-8 pb-3">
          <nav aria-label="Primary left" className="flex items-center justify-evenly gap-2">
            {leftTabs.map((t) => t.slug === "explore" ? <div key={t.slug}>{exploreMark()}</div> : <DesktopTab key={t.slug} tab={t} side="left" expanded={active === t.slug} onClick={() => toggle(t.slug)} />)}
          </nav>
          <Link to="/" aria-label="NaTAA Gambia home" className="-mt-8 px-6">
            <img src={logo.url} alt="NaTAA — Let's Go2 Gambia" width={1254} height={1254} className="block aspect-square w-[96px] mix-blend-multiply" />
          </Link>
          <nav aria-label="Primary right" className="flex items-center justify-evenly gap-2">
            {rightTabs.map((t) => <DesktopTab key={t.slug} tab={t} side="right" expanded={active === t.slug} onClick={() => toggle(t.slug)} />)}
          </nav>
        </div>
      </div>

      {/* Mobile & tablet */}
      <div className="header-mobile">
        <div className="header-utility header-utility-mobile">
          <Link to="/let-us-choose" className="header-reco"><Sparkles aria-hidden /><span className="header-reco-rule" aria-hidden />Get recommendations</Link>
          <nav aria-label="Social media" className="header-socials">
            {socials.map(s => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}><svg viewBox="0 0 24 24" fill={s.stroke ? "none" : "currentColor"} stroke={s.stroke ? "currentColor" : "none"} strokeWidth={2} strokeLinecap="round"><path d={s.d} /></svg></a>)}
          </nav>
          <LanguageSelect compact />
          <a href="#sign-in" className="header-signin"><User aria-hidden />Sign in</a>
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 px-3 pt-2">
          <div />
          <Link to="/" aria-label="NaTAA Gambia home">
            <img src={logo.url} alt="NaTAA — Let's Go2 Gambia" width={1254} height={1254} className="block aspect-square w-[clamp(88px,22vw,120px)] mix-blend-multiply" />
          </Link>
          <div className="justify-self-end pt-1"><VisitButton expanded={open && active === "visit"} onClick={() => toggleMobile("visit")} className="px-2.5 py-2 text-[11px] sm:px-4 sm:text-sm" /></div>
        </div>
        <div className="flex items-center justify-between border-t border-border px-3 py-1.5">
          <Button variant="ghost" onClick={() => { setOpen(o => !o); setActive(null); }} aria-expanded={open} aria-controls="mobile-menu" className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-bold text-brand-navy">
            {open ? <X className="size-5" /> : <Menu className="size-5" />} Menu
          </Button>
          {exploreMark(true)}
          <Link to="/tourism-sites" onClick={() => { setActive(null); setOpen(false); }} aria-label="Search tourism sites" className="inline-flex size-10 items-center justify-center rounded-md text-brand-navy hover:bg-accent"><Search className="size-5" /></Link>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="mobile-photo-navigation">
            {allTabs.map((t, i) => (
              <div key={t.slug} className="border-b border-border">
                <Button variant="navigation" aria-expanded={active === t.slug} aria-controls={`menu-mobile-${t.slug}`} onClick={() => toggle(t.slug)} className={`mobile-menu-trigger ${i < 3 ? "menu-trigger-left" : i === 6 ? "menu-trigger-visit" : "menu-trigger-right"}`}>
                  {t.label}
                  <ChevronDown aria-hidden />
                </Button>
                {active === t.slug && <button type="button" className="mobile-menu-back" onClick={() => setActive(null)}><ChevronLeft aria-hidden /><span>All menu sections</span><strong className="ml-auto text-xs font-semibold text-muted-foreground">{t.label}</strong></button>}
                {active === t.slug && <MenuPanel key={t.slug} tab={t} onClose={closeMobile} idPrefix="menu-mobile-" />}
              </div>
            ))}
          </nav>
        )}
      </div>
      {activeTab && <div className="desktop-photo-dropdown"><MenuPanel key={activeTab.slug} tab={activeTab} onClose={close} /></div>}
    </header>
  );
}
