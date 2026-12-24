import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Backpack, Bus, CalendarDays, MapPin, Wallet } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { backpackingFieldNotes, backpackingMetrics, backpackingPillars, backpackingRoutes, backpackingStyles, backpackingTrailFilters, filterBackpackingRoutes, findBackpackingRoute, isBackpackingStyle, isBackpackingTrailFilter, type BackpackingRoute, type BackpackingStyle, type BackpackingTrailFilter } from "@/lib/backpacking";

const title = "Backpacking The Gambia: Beyond the Smiling Coast | NaTAA Gambia";
const description = "Soft adventure, river travel and community stays: four overland backpacking trails across The Gambia with stops, transport, packing tips and field notes.";
const sharePhoto = backpackingRoutes[1]?.photo?.url;

export const Route = createFileRoute("/things-to-do/backpacking")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { trail?: BackpackingTrailFilter; style?: BackpackingStyle; route?: string } => {
    const trail = search["trail"];
    const style = search["style"];
    const route = search["route"];
    return {
      ...(isBackpackingTrailFilter(trail) ? { trail } : {}),
      ...(isBackpackingStyle(style) ? { style } : {}),
      ...(typeof route === "string" && findBackpackingRoute(route) ? { route } : {}),
    };
  },
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: "Backpacking The Gambia — NaTAA Gambia" }, { property: "og:description", content: description },
    { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: BackpackingPage,
});

function RouteCard({ route, trail, style }: { route: BackpackingRoute; trail: BackpackingTrailFilter | undefined; style: BackpackingStyle | undefined }) {
  return <article className="bkp-route" data-tone={route.tone}>
    <figure className="bkp-route-photo">
      {route.photo && <img src={route.photo.url} alt={route.photo.alt} width={640} height={300} loading="lazy" decoding="async" />}
      <figcaption>{route.photo ? <a href={route.photo.source} target="_blank" rel="noopener noreferrer">{route.photo.credit}</a> : "Photo coming soon"}</figcaption>
    </figure>
    <div className="bkp-route-body">
      <div className="bkp-route-tags"><span className="bkp-badge">{route.styleLabel}</span><span className="bkp-days"><CalendarDays aria-hidden />{route.duration}</span></div>
      <h3>{route.title}</h3>
      <p className="bkp-region"><MapPin aria-hidden />{route.region}</p>
      <p>{route.summary}</p>
      <ol className="bkp-stops">{route.stops.map(stop => <li key={stop.name}>{stop.name}</li>)}</ol>
      <Link to="." search={{ ...(trail ? { trail } : {}), ...(style ? { style } : {}), route: route.id }} resetScroll={false} className="bkp-open">View stops, transport & day plan <ArrowRight aria-hidden /></Link>
    </div>
  </article>;
}

function RouteDetail({ route }: { route: BackpackingRoute }) {
  return <div className="bkp-detail" data-tone={route.tone}>
    <p className="bkp-detail-tags"><span className="bkp-badge">{route.styleLabel}</span><span>{route.duration} · {route.region}</span></p>
    <DialogTitle className="bkp-detail-title">{route.title}</DialogTitle>
    <DialogDescription className="bkp-detail-summary">{route.summary}</DialogDescription>
    <h4>Stops along the way</h4>
    <ol className="bkp-detail-stops">{route.stops.map(stop => <li key={stop.name}><strong>{stop.name}</strong><span>{stop.detail}</span>
      {stop.sites.length > 0 && <span className="bkp-site-links">{stop.sites.map(site => <Link key={site.key} to="/sites/$siteId" params={{ siteId: site.key }}>{site.title} <ArrowRight aria-hidden /></Link>)}</span>}
    </li>)}</ol>
    <div className="bkp-facts">
      <div><Bus aria-hidden /><span>Getting around</span><strong>{route.transit}</strong></div>
      <div><Wallet aria-hidden /><span>Estimated daily budget</span><strong>{route.budget}</strong></div>
    </div>
    <h4>Suggested day plan</h4>
    <ul className="bkp-days-list">{route.itinerary.map(day => { const [label, ...rest] = day.split(": "); return <li key={day}><strong>{label}</strong>{rest.join(": ")}</li>; })}</ul>
    <p className="bkp-pack"><Backpack aria-hidden /><span><strong>Packing tip:</strong> {route.packingTip}</span></p>
    <p className="bkp-caution">Budgets and travel times are estimates, not quotes. Confirm fares, ferry times, park fees and overnight stays locally before you set off.</p>
  </div>;
}

function BackpackingPage() {
  const { trail, style, route } = Route.useSearch();
  const navigate = Route.useNavigate();
  const routes = filterBackpackingRoutes({ trail, style });
  const open = findBackpackingRoute(route);
  const keep = { ...(trail ? { trail } : {}), ...(style ? { style } : {}) };
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="bkp">
      <section className="bkp-hero"><div className="bkp-wrap">
        <Link to="/things-to-do/soft-adventure" className="bkp-back"><ArrowLeft aria-hidden />Back to Soft Adventure</Link>
        <p className="bkp-pill"><i aria-hidden />Soft Adventure &amp; Overland Exploration</p>
        <h1>Backpacking The Gambia: Beyond the Smiling Coast</h1>
        <p className="bkp-lead">In The Gambia, backpacking is defined by <strong>soft adventure, river navigation, and community immersion</strong> rather than high-altitude trekking. Compact enough to cross from Atlantic surf to the eastern savanna frontier yet rich in biodiversity and living heritage, the country rewards independent travelers who trade coastal resorts for shared <em>gele-gele</em> minibuses, mangrove pirogues, and rural eco-camps.</p>
        <div className="bkp-metrics">{backpackingMetrics.map(item => <div key={item.label} data-tone={item.tone}><span>{item.label}</span><strong>{item.value}</strong><p>{item.note}</p></div>)}</div>
      </div></section>

      <section className="bkp-section bkp-section--soft" id="rationale"><div className="bkp-wrap">
        <div className="bkp-heading"><div><p className="bkp-eyebrow" data-tone="green">Destination Positioning</p><h2>Why The Gambia Excels at Overland &amp; Soft Adventure</h2></div><p>Structured around our river geography and community hospitality to channel independent travelers from the Kombo coast into inland regions.</p></div>
        <div className="bkp-pillars">{backpackingPillars.map((item, index) => <article key={item.title} data-tone={item.tone}><b>{String(index + 1).padStart(2, "0")}</b><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
      </div></section>

      <section className="bkp-section" id="trails"><div className="bkp-wrap">
        <div className="bkp-heading"><div><p className="bkp-eyebrow" data-tone="blue">Curated NaTAA Routes</p><h2>Backpacking &amp; Soft Adventure Trails</h2><p>Filter by trip duration, geography, or adventure style. Select any route to see its stops, transport and estimated daily budget.</p></div></div>
        <div className="bkp-filters">
          <nav aria-label="Filter trails by length">
            <Link to="." search={style ? { style } : {}} resetScroll={false} className={!trail ? "active" : ""} aria-current={!trail ? "true" : undefined}>All Trails ({backpackingRoutes.length})</Link>
            {backpackingTrailFilters.map(item => <Link key={item.id} to="." search={{ trail: item.id, ...(style ? { style } : {}) }} resetScroll={false} className={trail === item.id ? "active" : ""} aria-current={trail === item.id ? "true" : undefined}>{item.label}</Link>)}
          </nav>
          <nav aria-label="Filter trails by adventure style">
            <Link to="." search={trail ? { trail } : {}} resetScroll={false} className={!style ? "active" : ""} aria-current={!style ? "true" : undefined}>All Styles</Link>
            {backpackingStyles.map(item => <Link key={item.id} to="." search={{ ...(trail ? { trail } : {}), style: item.id }} resetScroll={false} className={style === item.id ? "active" : ""} aria-current={style === item.id ? "true" : undefined}>{item.label}</Link>)}
          </nav>
        </div>
        <p className="bkp-count" role="status">{routes.length} {routes.length === 1 ? "trail" : "trails"}</p>
        {routes.length ? <div className="bkp-routes">{routes.map(item => <RouteCard key={item.id} route={item} trail={trail} style={style} />)}</div> : <div className="bkp-empty"><h3>No routes match this exact filter combination.</h3><p>Try another adventure style or return to all trails.</p><Link to="." search={{}} resetScroll={false}>Reset Filters</Link></div>}
      </div></section>

      <section className="bkp-section bkp-section--warm" id="field-notes"><div className="bkp-wrap">
        <div className="bkp-heading"><div><p className="bkp-eyebrow" data-tone="gold">Traveler Readiness</p><h2>Practical Backpacker Field Notes</h2></div></div>
        <div className="bkp-notes">{backpackingFieldNotes.map(item => <article key={item.title} data-tone={item.tone}><header><h3>{item.title}</h3><span>{item.tag}</span></header>{item.notes.map(([label, copy]) => <p key={label}><strong>{label}</strong> {copy}</p>)}</article>)}</div>
      </div></section>

      <section className="bkp-section"><div className="bkp-wrap bkp-next">
        <div><h2>Prefer us to pick your stops?</h2><p>Tell us your time and interests and get a personal list of real NaTAA places.</p></div>
        <div><Link to="/let-us-choose" className="bkp-open">Let Us Choose For You <ArrowRight aria-hidden /></Link><Link to="/things-to-do/soft-adventure" className="bkp-open bkp-open--ghost">More Soft Adventure</Link></div>
      </div></section>
    </main>
    <Dialog open={Boolean(open)} onOpenChange={value => { if (!value) void navigate({ to: ".", search: keep, resetScroll: false }); }}>
      <DialogContent className="bkp-dialog">{open && <RouteDetail route={open} />}</DialogContent>
    </Dialog>
    <HomeFooter />
  </div>;
}
