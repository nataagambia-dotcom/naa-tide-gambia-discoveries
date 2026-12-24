import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { matchesSiteQuery, registryReservations, tourismSites } from "@/lib/tourism";

export const Route = createFileRoute("/classification/list")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): { q?: string } => (raw["q"] !== undefined && raw["q"] !== "" ? { q: String(raw["q"]) } : {}),
  head: () => ({ meta: [
    { title: "Full Numbered List of Tourism Sites | NaTAA Gambia" },
    { name: "description", content: "Every NaTAA Gambia tourism site in one numbered list, searchable by number, NaTAA ID or name." },
    { property: "og:title", content: "Full Numbered List — NaTAA Gambia" },
    { property: "og:description", content: "Search every tourism site by number, NaTAA ID or name." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NumberedList,
});

function NumberedList() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const sorted = [...tourismSites].sort((a, b) => Number(a.number) - Number(b.number));
  const rows = sorted.filter(s => matchesSiteQuery(s, q, s.classification ?? ""));
  const setQ = (v: string) => void navigate({ search: v ? { q: v } : {}, replace: true, resetScroll: false });
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="cf-main cf-detail">
    <Link to="/classification" className="cf-back"><ArrowLeft />Explore by Classification</Link>
    <p className="cf-eyebrow">{tourismSites.length} PLACES IN THE REGISTER</p><h1>Full Numbered List</h1><h2>{tourismSites.length} places · One complete collection</h2><p className="cf-intro">Discover the complete collection across all three classifications.</p>
    <div className="cf-filters"><input type="search" aria-label="Search by number, NaTAA ID or name" placeholder="Search by number, NaTAA ID or name" value={q} onChange={e => setQ(e.target.value)} /></div>
    <p className="numbered-count" aria-live="polite">{rows.length} of {tourismSites.length} places</p>
    {registryReservations.length > 0 && <p className="directory-copy">Reserved identities awaiting registration: {registryReservations.map(item => `${item.name} (${item.registryId}, list number ${item.number})`).join("; ")}.</p>}
    <div>{rows.map(s => <article key={s.key} className="cf-result"><Link to="/sites/$siteId" params={{ siteId: s.key }}><h3><span className="cf-rownum">{s.number}. </span>{s.title}</h3><p>{s.description}</p><span className="cf-muted">{s.registryId ?? s.manuscriptId ?? "NaTAA ID needed — flagged"} · {s.location} · {s.classification}</span></Link></article>)}</div>
    {rows.length === 0 && <p className="numbered-empty">{registryReservations.some(item => String(item.number) === q.trim() || item.registryId.toLowerCase().includes(q.trim().toLowerCase())) ? "This identity is reserved and under review, not an active site registration." : `No place matches “${q}”. Try a number between 1 and ${Math.max(...tourismSites.map(site => site.number))}.`}</p>}
    <Link to="/classification" className="cf-back"><ArrowLeft size={18} />Discover another collection</Link><footer className="cf-footer">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main></div>;
}
