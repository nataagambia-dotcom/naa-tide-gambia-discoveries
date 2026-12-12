import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Input } from "@/components/ui/input";
import { matchesSiteQuery, registryReservations, retiredSites, tourismSites, vacantKeys, vacantSlots } from "@/lib/tourism";

export const Route = createFileRoute("/classification/list")({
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
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/classification" className="editorial-back"><ArrowLeft />Explore by Classification</Link>
    <div className="directory-intro">
      <div className="directory-title-row"><div><h1>Full Numbered List</h1><p className="directory-lede">All {tourismSites.length} tourism sites in one list.</p></div></div>
      <p className="directory-copy">Type a number (for example 200), a NaTAA ID (for example P074 or NATAA ID-P074) or a name.</p>
    </div>
    <div className="numbered-search">
      <Search aria-hidden="true" />
      <Input type="search" inputMode="search" aria-label="Search by number, NaTAA ID or name" placeholder="Search by number, NaTAA ID or name" value={q} onChange={e => setQ(e.target.value)} />
      {q && <button type="button" aria-label="Clear search" onClick={() => setQ("")}><X /></button>}
    </div>
    <p className="numbered-count" aria-live="polite">{rows.length} of {tourismSites.length} places</p>
    {vacantSlots.length > 0 && <p className="directory-copy">Vacant, kept for future places: {vacantSlots.map(slot => `#${slot.number} (${slot.registryId} · ${slot.classification})`).join(", ")}.</p>}
    {retiredSites.some(site => !vacantKeys.has(site.key)) && <p className="directory-copy">List numbers {retiredSites.filter(site => !vacantKeys.has(site.key)).map(site => site.number).sort((a, b) => a - b).join(" and ")} are retired from separate listings. Their permanent IDs and numbers remain protected; searches and old links lead to the combined destination.</p>}
    {registryReservations.length > 0 && <p className="directory-copy">Reserved identities awaiting registration: {registryReservations.map(item => `${item.name} (${item.registryId}, list number ${item.number})`).join("; ")}.</p>}
    <ol className="numbered-list">
      {rows.map(s => <li key={s.key}>
        <Link to="/sites/$siteId" params={{ siteId: s.key }}>
          <span className="numbered-no">{s.number}</span>
          <span className="numbered-main"><strong>{s.title}</strong><small>{s.location}</small></span>
          <span className="numbered-id">{s.registryId ?? s.manuscriptId ?? "NaTAA ID needed — flagged"}</span>
          {s.classification && <span className="numbered-tier" data-tier={String(s.classification).toLowerCase()}>{s.classification}</span>}
        </Link>
      </li>)}
    </ol>
    {rows.length === 0 && <p className="numbered-empty">{registryReservations.some(item => String(item.number) === q.trim() || item.registryId.toLowerCase().includes(q.trim().toLowerCase())) ? "This identity is reserved and under review, not an active site registration." : `No place matches “${q}”. Try a number between 1 and ${Math.max(...tourismSites.map(site => site.number))}.`}</p>}
  </main></div>;
}
