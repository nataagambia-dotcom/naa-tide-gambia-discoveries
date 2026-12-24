import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Car, ChevronDown, Clock, ExternalLink, MapPin, Plane, Ship } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SeeMore } from "@/components/SeeMore";
import { SenegambiaPhoto } from "@/components/senegambia/SenegambiaPhoto";
import { banjulPoint, corridorFilters, corridorsFor, dakarPoint, essentials, gambiaPhoto, isCorridorFilter, mapPoint, rationale, senegalDestinations, senegalPhoto, senegambiaNews, travelModes } from "@/lib/senegambia";
import { newsDate } from "@/lib/travel-news";

const title = "Nearby Escapes: Senegambia — Start in The Gambia, Continue to Senegal | NaTAA Gambia";
const description = "Explore two countries in one trip. Begin your journey in The Gambia, then continue to Dakar, Gorée, the Saloum Delta, Casamance and the Lompoul Desert by sea, air or road.";
const BATCH = 8;

export const Route = createFileRoute("/beyond/senegambia")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): { corridor?: string; page?: number } => {
    const page = Number(raw["page"]);
    return { ...(typeof raw["corridor"] === "string" ? { corridor: raw["corridor"] } : {}), ...(Number.isInteger(page) && page > 1 ? { page } : {}) };
  },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Senegambia,
});

const modeIcons = { sea: Ship, air: Plane, road: Car };
const pts = (coords: [number, number][]) => coords.map(([lat, lng]) => { const p = mapPoint(lat, lng); return `${p.x},${p.y}`; }).join(" ");
const land = pts([[16.5, -16.45], [16.03, -16.51], [15.4, -16.78], [14.9, -17.2], [14.75, -17.52], [14.66, -17.43], [14.45, -17.0], [14.15, -16.83], [13.85, -16.75], [13.6, -16.6], [13.47, -16.7], [13.3, -16.8], [13.06, -16.75], [12.6, -16.78], [12.33, -16.76], [11.9, -16.7], [11.9, -11.8], [16.5, -11.8]]);
const river = pts([[13.5, -16.62], [13.45, -16.2], [13.5, -15.6], [13.56, -15.2], [13.65, -14.9], [13.45, -14.5], [13.4, -14.0], [13.3, -13.8]]);
const road = pts([[13.4549, -16.579], [13.49, -16.545], [13.6, -16.42], [14.15, -16.07], [14.79, -16.93], [14.693, -17.447]]);
const labelled = new Set(["lompoul-desert", "saint-louis", "fathala-wildlife-reserve", "saloum-delta", "cap-skirring", "kafountine"]);

function GatewayMap() {
  const b = banjulPoint, d = dakarPoint;
  return <figure className="sgb-map">
    <svg viewBox="0 0 1000 754" role="img" aria-label="Map of the Senegambia region showing sea, air and road routes from Banjul to Dakar and the Nearby Escapes destinations in Senegal">
      <rect width="1000" height="754" className="sgb-map-sea" />
      <polygon points={land} className="sgb-map-land" />
      <polyline points={river} className="sgb-map-gambia" />
      <polyline points={river} className="sgb-map-river" />
      <path d={`M${b.x - 6},${b.y} C${b.x - 110},${b.y - 40} ${d.x - 70},${d.y + 120} ${d.x - 6},${d.y + 6}`} className="sgb-map-route" data-mode="sea" />
      <path d={`M${b.x},${b.y} Q${(b.x + d.x) / 2 + 40},${(b.y + d.y) / 2 - 30} ${d.x},${d.y}`} className="sgb-map-route" data-mode="air" />
      <polyline points={road} className="sgb-map-route" data-mode="road" />
      {senegalDestinations.map(place => { const p = mapPoint(place.lat, place.lng); return <g key={place.id}><circle cx={p.x} cy={p.y} r="7" className="sgb-map-dot" />{labelled.has(place.id) && <text x={p.x + 12} y={p.y + 5} className="sgb-map-label">{place.name.split(" – ")[0]}</text>}</g>; })}
      <circle cx={d.x} cy={d.y} r="12" className="sgb-map-capital" data-country="senegal" /><text x={d.x + 4} y={d.y - 22} className="sgb-map-city">Dakar &amp; Gorée</text>
      <circle cx={b.x} cy={b.y} r="12" className="sgb-map-capital" data-country="gambia" /><text x={b.x + 4} y={b.y + 42} className="sgb-map-city">Banjul · start here</text>
      <text x={mapPoint(13.95, -14.5).x} y={mapPoint(13.95, -14.5).y} className="sgb-map-country">THE GAMBIA</text>
      <text x={mapPoint(15.2, -14.9).x} y={mapPoint(15.2, -14.9).y} className="sgb-map-country">SENEGAL</text>
      <text x={mapPoint(12.75, -15.6).x} y={mapPoint(12.75, -15.6).y} className="sgb-map-country">CASAMANCE</text>
      <text x="22" y="640" className="sgb-map-ocean">ATLANTIC</text>
    </svg>
    <figcaption><span data-mode="sea">Sea link</span><span data-mode="air">Flight</span><span data-mode="road">Road trip</span><small>Illustrative map, not to scale; routes are simplified.</small></figcaption>
  </figure>;
}

/** Schematic from the owner's file: The Gambia in the middle, Senegal's north and Casamance to the south. */
function CorridorSchematic() {
  return <figure className="sgb-schema">
    <figcaption><strong>Regional Gateway Map</strong><span>ECOWAS Corridor</span></figcaption>
    <svg viewBox="0 0 500 300" role="img" aria-label="Schematic: Banjul and Barra in the middle, with Dakar, Gorée, Sine-Saloum and Fathala to the north, Abéné, Kafountine and Cap Skirring in Casamance to the south, and Wassu and Sine Ngayène inland">
      <path d="M0 0 H136 C128 60 118 110 122 150 C128 200 140 250 150 300 H0 Z" className="sgb-schema-sea" />
      <path d="M136 0 C128 60 118 110 122 150 C128 200 140 250 150 300" className="sgb-schema-coast" />
      <text x="20" y="158" className="sgb-schema-ocean">ATLANTIC</text>
      <path d="M124 150 C230 140 340 156 460 146" className="sgb-schema-river" /><path d="M124 150 C230 140 340 156 460 146" className="sgb-schema-road" />
      <path d="M146 150 L182 88 L162 44" className="sgb-schema-line" data-dir="north" />
      <path d="M146 150 L170 214 L164 262" className="sgb-schema-line" data-dir="south" />
      <path d="M346 150 L346 96" className="sgb-schema-line" data-dir="inland" />
      <circle cx="162" cy="44" r="8" data-dir="north" /><text x="180" y="49">Dakar &amp; Gorée</text>
      <circle cx="182" cy="88" r="8" data-dir="north" /><text x="200" y="93">Sine-Saloum &amp; Fathala</text>
      <circle cx="346" cy="96" r="7" data-dir="inland" /><text x="360" y="101">Sine Ngayène</text>
      <circle cx="346" cy="150" r="7" data-dir="gambia" /><text x="362" y="170" className="sgb-schema-gm">Wassu &amp; CRR</text>
      <circle cx="146" cy="150" r="10" data-dir="gambia" /><text x="164" y="176" className="sgb-schema-gm">Banjul / Barra</text>
      <circle cx="170" cy="214" r="8" data-dir="south" /><text x="188" y="219">Abéné &amp; Kafountine</text>
      <circle cx="164" cy="262" r="8" data-dir="south" /><text x="182" y="267">Cap Skirring (Casamance)</text>
    </svg>
    <p><span>North: Karang Border</span><i aria-hidden>•</i><span>South: Giboro / Seleti</span></p>
  </figure>;
}

function Senegambia() {
  const search = Route.useSearch();
  const selected = isCorridorFilter(search.corridor) ? search.corridor : undefined;
  const results = corridorsFor(selected);
  const navigate = Route.useNavigate();
  const shown = Math.min((search.page ?? 1) * BATCH, senegalDestinations.length);
  const pageSearch = search.page ? { page: search.page } : {};
  const showMore = (page: number) => void navigate({ to: ".", search: { ...(selected ? { corridor: selected } : {}), page }, resetScroll: false, replace: true });
  return <div className="sgb"><SiteHeader /><main>
    <section className="sgb-hero"><div className="sgb-wrap sgb-hero-grid">
      <div>
        <p className="sgb-trail"><Link to="/beyond">Gambia Beyond</Link> / <Link to="/beyond/$collection" params={{ collection: "nearby-escapes" }}>Nearby Escapes</Link> / Senegambia</p>
        <p className="sgb-eyebrow">Cross-Border &amp; Regional Corridor</p>
        <h1>Nearby Escapes: <em>Senegambia</em></h1>
        <p className="sgb-hero-line">Start in The Gambia. Continue to Senegal. Explore two countries in one trip.</p>
        <p>Positioned at the geographic heart of West Africa’s Atlantic coast, The Gambia serves as the natural gateway to the wider Senegambia region. Connected by shared Mandinka, Wolof, Fula, and Jola heritage, seamless corridors link Gambian river hubs north into the mangrove waterways of the Sine-Saloum Delta &amp; Dakar, and south into the sacred forests and palm-lined shores of Casamance.</p>
        <div className="sgb-actions"><a href="#ways" className="sgb-button">Three Ways to Reach Dakar <ArrowRight aria-hidden /></a><a href="#corridors" className="sgb-button sgb-button--ghost">See the Corridors</a></div>
      </div>
      <div className="sgb-hero-photos"><div><span>Begin · The Gambia</span><SenegambiaPhoto photo={gambiaPhoto} priority /></div><div><span>Continue · Senegal</span><SenegambiaPhoto photo={senegalPhoto} /></div></div>
    </div></section>

    <section className="sgb-section" id="ways"><div className="sgb-wrap">
      <div className="sgb-heading"><p className="sgb-eyebrow">Banjul to Dakar</p><h2>Three Ways to Continue Your Journey</h2><p>Your Senegal adventure doesn’t have to begin in Senegal. Arrive on the Smiling Coast, enjoy The Gambia first, then choose how you travel on to our sister country.</p></div>
      <div className="sgb-ways">{travelModes.map(mode => { const Icon = modeIcons[mode.id]; return <article key={mode.id} data-mode={mode.id}><Icon aria-hidden /><p className="sgb-way-time">{mode.time}</p><h3>{mode.title}</h3><p className="sgb-way-route">{mode.route}</p><p>{mode.text}</p></article>; })}</div>
      <p className="sgb-caution">Travel times are indicative and can change with sailing days, flight schedules, the Banjul–Barra ferry, border posts and road conditions. Confirm before you travel.</p>
    </div></section>

    <section className="sgb-section sgb-band" id="rationale"><div className="sgb-wrap sgb-gateway">
      <GatewayMap />
      <div><p className="sgb-eyebrow">Why begin here</p><h2>Begin in The Gambia. Discover Senegal.</h2>
        <p>Begin in The Gambia, where warm hospitality, vibrant markets, rich heritage and unforgettable experiences welcome you to West Africa. Then continue beyond the border — to walk with lions, explore tropical islands, discover ancient cultures and experience Senegal’s remarkable landscapes.</p>
        <p className="sgb-strong">Stay in The Gambia. Explore both countries. Make every journey count.</p>
        <div className="sgb-actions"><Link to="/tourism-sites" className="sgb-button sgb-button--dark">Gambia Sites &amp; Attractions <ArrowRight aria-hidden /></Link><Link to="/let-us-choose" className="sgb-text-link">Let Us Choose For You <ArrowRight aria-hidden /></Link></div>
      </div>
    </div>
    <div className="sgb-wrap sgb-rationale">{rationale.map((item, i) => <article key={item.title} data-tone={i}><span>{item.tag}</span><h3>{i + 1}. {item.title}</h3><p>{item.text}</p></article>)}</div></section>

    <section className="sgb-section" id="corridors"><div className="sgb-wrap">
      <div className="sgb-corridor-intro"><div className="sgb-heading"><p className="sgb-eyebrow">Curated Cross-Border Directory</p><h2>Nearby Escape: Senegambia Corridors</h2><p>The Gambia sits in the middle: Senegal’s north lies one border away, and Casamance one border south. Filter regional extensions by direction or trip length, and open any corridor for day-by-day pacing, border crossing requirements and currency notes.</p></div><CorridorSchematic /></div>
      <nav className="sgb-filters" aria-label="Corridor filters"><Link to="/beyond/senegambia" search={pageSearch} hash="corridors" resetScroll={false} aria-current={!selected ? "page" : undefined}>All Escapes ({corridorsFor().length})</Link>{corridorFilters.map(item => <Link key={item.id} to="/beyond/senegambia" search={{ ...pageSearch, corridor: item.id }} hash="corridors" resetScroll={false} aria-current={selected === item.id ? "page" : undefined}>{item.label}</Link>)}</nav>
      <p className="sgb-count" aria-live="polite">{results.length} {results.length === 1 ? "corridor" : "corridors"} to explore</p>
      <div className="sgb-corridors">{results.map(route => <article key={route.id} aria-label={route.title} className="sgb-corridor" data-tone={route.tone}>
        <SenegambiaPhoto photo={route.photo} />
        <div className="sgb-corridor-body">
          <div className="sgb-corridor-top"><strong>{route.duration}</strong><span>{route.tag}</span></div>
          <h3>{route.title}</h3>
          <p className="sgb-border"><MapPin aria-hidden />Border Crossing: {route.border}</p>
          <p>{route.summary}</p>
          <div className="sgb-highlights"><p>Corridor Highlights</p><ul>{route.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>
          {(route.places.length > 0 || route.sites.length > 0) && <p className="sgb-places">{route.places.map(place => <Link key={place.id} to="/beyond/$collection" params={{ collection: "nearby-escapes" }} hash={place.id}>{place.name}</Link>)}{route.sites.map(site => <Link key={site.key} to="/sites/$siteId" params={{ siteId: site.key }}>{site.title}</Link>)}</p>}
          <details><summary>Day-by-day, border &amp; currency notes <ChevronDown aria-hidden /></summary>
            <dl><div><dt>Primary Border Post</dt><dd>{route.border}</dd></div><div><dt>Estimated Daily Budget</dt><dd>{route.budget}</dd></div></dl>
            <h4>Day-by-Day Itinerary Breakdown</h4><ol>{route.itinerary.map(step => <li key={step}>{step}</li>)}</ol>
            <h4>Border Crossing Checklist (ECOWAS &amp; Health)</h4><ul className="sgb-check">{route.checklist.map(item => <li key={item}>{item}</li>)}</ul>
            <h4>Currency Exchange Tip (GMD → XOF CFA)</h4><p>{route.currency}</p>
            <p className="sgb-note">Budgets are estimates, not quotes. Confirm fees, transport and entry rules before you go.</p>
          </details>
        </div>
      </article>)}</div>
    </div></section>

    <section className="sgb-section sgb-band" id="destinations"><div className="sgb-wrap">
      <div className="sgb-heading"><p className="sgb-eyebrow">Across the border</p><h2>Where Senegal Takes You Next</h2><p>From Dakar and Gorée Island to the orange-gold dunes of the Lompoul Desert, every destination below is part of Nearby Escapes.</p></div>
      <div className="sgb-places-grid">{senegalDestinations.slice(0, shown).map(place => <article key={place.id} aria-label={place.name} className="sgb-place"><SenegambiaPhoto photo={place.photo} /><div><h3>{place.name}</h3><p>{place.summary}</p>{place.time && <p className="sgb-time"><Clock aria-hidden />{place.time}</p>}<Link to="/beyond/$collection" params={{ collection: "nearby-escapes" }} hash={place.id}>Read more <ArrowRight aria-hidden /></Link></div></article>)}</div>
      {shown < senegalDestinations.length && <SeeMore shown={shown} total={senegalDestinations.length} onMore={() => showMore((search.page ?? 1) + 1)} onAll={() => showMore(Math.ceil(senegalDestinations.length / BATCH))} />}
      <p className="sgb-center"><Link to="/beyond/$collection" params={{ collection: "nearby-escapes" }} className="sgb-button sgb-button--dark">Open the Nearby Escapes Map <ArrowRight aria-hidden /></Link></p>
    </div></section>

    <section className="sgb-section" id="essentials"><div className="sgb-wrap">
      <div className="sgb-heading"><p className="sgb-eyebrow">Cross-Border Readiness</p><h2>Senegambia Border &amp; Transit Essentials</h2></div>
      <div className="sgb-essentials">{essentials.map(item => <article key={item.title}><span>{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </div></section>

    <section className="sgb-section sgb-news" id="news"><div className="sgb-wrap">
      <div className="sgb-heading"><p className="sgb-eyebrow">Senegambia in the news</p><h2>Two Countries Working as One Destination</h2><p>The new Banjul–Dakar sea link and a year of joint tourism agreements are bringing The Gambia and Senegal closer for travellers.</p></div>
      <div className="sgb-news-grid">{senegambiaNews.map(article => <article key={article.slug} aria-label={article.title}>
        <p className="sgb-news-meta">{article.category} · {newsDate(article.date)}</p><h3>{article.title}</h3><p>{article.summary}</p>
        <Link to="/travel-news/$slug" params={{ slug: article.slug }} className="sgb-text-link">Read the full update <ArrowRight aria-hidden /></Link>
        <h4>Published reports</h4><ul>{article.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink aria-hidden /></a></li>)}</ul>
      </article>)}</div>
    </div></section>

    <section className="sgb-wrap sgb-final"><div><h2>One Holiday. Two Countries.</h2><p>Plan your days in The Gambia first, then add Senegal to the same journey.</p></div><div className="sgb-actions"><Link to="/let-us-choose" className="sgb-button sgb-button--dark">Let Us Choose For You <ArrowRight aria-hidden /></Link><Link to="/trip-planner" className="sgb-button sgb-button--outline">Open Your Trip Planner</Link><Link to="/beyond/west-africa" className="sgb-text-link">Going further? West Africa Overland <ArrowRight aria-hidden /></Link></div></section>
  </main><HomeFooter /></div>;
}
