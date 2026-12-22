import { useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { discoverySuggestions, type DiscoveryResult } from "@/lib/discovery-search";

function ResultLink({ result }: { result: DiscoveryResult }) {
  const children = <><strong>{result.title}</strong><span>{result.detail}</span></>;
  if (result.kind === "page") return <Link to={result.to}>{children}</Link>;
  if (result.kind === "site") return <Link to="/sites/$siteId" params={{ siteId: result.id }}>{children}</Link>;
  if (result.kind === "experience") return <Link to="/experience/$id" params={{ id: result.id }}>{children}</Link>;
  if (result.kind === "activity") return <Link to="/things-to-do/$collection" params={{ collection: result.id }}>{children}</Link>;
  if (result.kind === "event") return <Link to="/events" search={{ month: result.month, year: result.year }} hash={result.id}>{children}</Link>;
  return null;
}
export function DiscoverySearch({ twilight = false }: { twilight?: boolean }) {
  const [q, setQ] = useState(""); const [open, setOpen] = useState(false);
  const results = discoverySuggestions(q); const list = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  return <div className="discovery-search-wrap" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <form role="search" className={twilight ? "twr-search" : "home-search"} onSubmit={e => {
      e.preventDefault();
      const first = list.current?.querySelector<HTMLAnchorElement>("a");
      if (first && results.length) first.click();
      else void navigate({ to: "/tourism-sites", search: q.trim() ? { q: q.trim() } : {} });
    }}>
      {twilight && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1b4580" strokeWidth="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></svg>}
      <input value={q} onChange={e => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={e => {
        if (e.key === "Escape") setOpen(false);
        if (e.key === "ArrowDown") { e.preventDefault(); list.current?.querySelector<HTMLAnchorElement>("a")?.focus(); }
      }} placeholder={twilight ? "Search events, places, experiences..." : "Search events, places, experiences…"} aria-label="Search The Gambia" aria-expanded={open && Boolean(q.trim())} aria-controls="discovery-suggestions" autoComplete="off" />
      <button type="submit">Search</button>
    </form>
    {open && q.trim() && <div id="discovery-suggestions" className="discovery-suggestions" ref={list}>
      <p role="status">{results.length ? "Suggested pages & discoveries" : "No close match yet. Try events, a place name or a NaTAA ID."}</p>
      <nav aria-label="Search suggestions">{results.map(r => <ResultLink key={`${r.kind}-${r.title}`} result={r} />)}
        <Link to="/tourism-sites" search={{ q: q.trim() }} className="discovery-search-all">Search all places for “{q.trim()}”</Link>
      </nav>
    </div>}
  </div>;
}