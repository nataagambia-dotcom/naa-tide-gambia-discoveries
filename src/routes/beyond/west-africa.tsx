import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { WaLegend, WaPhotoPanel, WaStopStrip, WestAfricaMap } from "@/components/west-africa/WestAfricaMap";
import { enbicSources, findWaCountry, guideRequest, isWaGroup, isWaRoute, waCountries, waCountriesFor, waCurrencies, waGroups, waGuideFocus, waGuideServices, waNumber, waPillars, waRoutes, waSnapshot, waStops, type WaCountry } from "@/lib/west-africa";

const title = "The Gambia: West Africa’s Launchpad — Overland to Cameroon | NaTAA Gambia";
const description = "Begin your West Africa adventure in The Gambia. Follow two overland routes country by country from Banjul to Cameroon, with borders, transport, currencies and the 2027 ECOWAS ID card.";

type Search = { route?: string; group?: string; country?: string };
export const Route = createFileRoute("/beyond/west-africa")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): Search => {
    const out: Search = {};
    for (const key of ["route", "group", "country"] as const) { const value = raw[key]; if (typeof value === "string" && value) out[key] = value; }
    return out;
  },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: WestAfrica,
});

function Dossier({ country }: { country: WaCountry }) {
  return <dl className="twa-dossier">
    <div><dt>Key hubs</dt><dd>{country.hubs}</dd></div>
    <div><dt>Getting around</dt><dd>{country.transit}</dd></div>
    <div><dt>Borders</dt><dd>{country.borders}</dd></div>
    <div><dt>Currency</dt><dd>{country.currencyNotes}</dd></div>
    <div><dt>Traveller tip</dt><dd>{country.tips}</dd></div>
    <div><dt>Estimated daily budget</dt><dd>{country.budget}</dd></div>
  </dl>;
}

function GuideRequest() {
  const [focus, setFocus] = useState<string>(waGuideFocus[0]);
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(guideRequest(focus)); setCopied(true); } catch { setCopied(false); } };
  return <div className="twa-request">
    <label htmlFor="twa-focus">Your route focus</label>
    <select id="twa-focus" value={focus} onChange={event => { setFocus(event.target.value); setCopied(false); }}>{waGuideFocus.map(item => <option key={item}>{item}</option>)}</select>
    <pre>{guideRequest(focus)}</pre>
    <button type="button" className="twa-button twa-button--dark" onClick={() => void copy()}>{copied ? <Check aria-hidden /> : <Copy aria-hidden />}{copied ? "Request copied" : "Copy my request"}</button>
    <p className="twa-small" role="status">{copied ? "Copied. Paste it into your message to NaTAA Gambia." : "Nothing is sent from this page. Copy your request and send it to NaTAA Gambia yourself."} <Link to="/contact">Contact NaTAA Gambia</Link></p>
  </div>;
}

function WestAfrica() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const route = isWaRoute(search.route) ? search.route : undefined;
  const group = isWaGroup(search.group) ? search.group : undefined;
  const stops = waStops(route);
  const country = stops.find(item => item.id === search.country) ?? findWaCountry("gambia") ?? waCountries[0];
  if (!country) return null;
  const base = { ...(route ? { route } : {}), ...(group ? { group } : {}) };
  const select = (id: string) => void navigate({ to: ".", search: { ...base, country: id }, resetScroll: false, replace: true });
  const index = stops.findIndex(item => item.id === country.id);
  const previous = stops[index - 1], next = stops[index + 1];
  const listed = waCountriesFor(group);
  const gambia = findWaCountry("gambia"), cameroon = findWaCountry("cameroon");
  return <div className="twa"><SiteHeader /><main>
    <section className="twa-hero"><div className="twa-wrap twa-hero-grid">
      <div>
        <p className="twa-trail"><Link to="/beyond">Gambia Beyond</Link> / West Africa Overland</p>
        <p className="twa-eyebrow">Where West Africa Begins • Westernmost Edge to Cameroon</p>
        <h1>The Gambia: <em>West Africa’s Launchpad</em></h1>
        <p className="twa-hero-line">The perfect starting point for a Trans-West Africa overland adventure to Cameroon.</p>
        <p>Situated on the Atlantic coast where the River Gambia carves a fertile corridor into the heart of the region, The Gambia stands at mainland West Africa’s westernmost edge. Rather than dropping straight into high-pressure mega-cities or complex multi-language borders on day one, overland travelers can begin in a compact, welcoming, English-speaking setting—finding their footing along Atlantic shores, mangrove <i>bolongs</i>, and river towns before heading roughly <strong>4,800–5,200 km</strong> across West Africa into <strong>Cameroon</strong>.</p>
        <div className="twa-actions"><a href="#map" className="twa-button">Explore the Route Map <ArrowRight aria-hidden /></a><a href="#countries" className="twa-button twa-button--ghost">Country by Country</a></div>
      </div>
      <div className="twa-hero-side">
        <div className="twa-hero-photos">{gambia && <div><span>Start · The Gambia</span><WaPhotoPanel country={gambia} priority /></div>}{cameroon && <div><span>Finale · Cameroon</span><WaPhotoPanel country={cameroon} priority /></div>}</div>
        <dl className="twa-snapshot">{waSnapshot.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </div></section>

    <section className="twa-section" id="why"><div className="twa-wrap">
      <div className="twa-heading"><p className="twa-eyebrow">Why start here</p><h2>Four Reasons The Gambia Is the Starting Line</h2><p><strong>Welcoming, Supported &amp; Region-Ready:</strong> whether you are setting out on a multi-country overland expedition toward Central Africa or starting with a regional escape, The Gambia pairs warm everyday Gambian hospitality with NaTAA-vetted tour guides who accompany travelers along key legs, border crossings, and cultural routes.</p></div>
      <div className="twa-pillars">{waPillars.map((item, i) => <article key={item.title} data-tone={i}><span>Pillar 0{i + 1} • {item.tag}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </div></section>

    <section className="twa-section twa-band" id="map"><div className="twa-wrap">
      <div className="twa-heading"><p className="twa-eyebrow">Interactive Corridor Map</p><h2>From The Gambia to Cameroon</h2><p>Switch between the two main overland routes, then select any country stop on the map to see its borders, transport and currency.</p></div>
      <nav className="twa-filters" aria-label="Overland routes"><Link to="/beyond/west-africa" search={group ? { group } : {}} hash="map" resetScroll={false} aria-current={!route ? "page" : undefined}>All Corridors</Link>{waRoutes.map(item => <Link key={item.id} to="/beyond/west-africa" search={{ ...(group ? { group } : {}), route: item.id }} hash="map" resetScroll={false} data-route={item.id} aria-current={route === item.id ? "page" : undefined}>{item.label}</Link>)}</nav>
      <div className="twa-mapcard"><WestAfricaMap selected={country.id} route={route} onSelect={select} /><WaLegend /></div>
      <WaStopStrip stops={stops} selected={country.id} onSelect={select} />
      <article className="twa-selected" data-flag={country.id} aria-live="polite" aria-label={`Selected stop: ${country.name}`}>
        <WaPhotoPanel country={country} />
        <div className="twa-selected-body">
          <p className="twa-step">Country {waNumber(country)} • {country.step}</p>
          <h3>{country.name}</h3>
          <p className="twa-tags"><span>{country.routeLabel}</span><span>{country.currency}</span><span>{country.bloc}</span></p>
          <p>{country.summary}</p>
          <Dossier country={country} />
          <div className="twa-steps">
            {previous ? <button type="button" onClick={() => select(previous.id)}><ArrowLeft aria-hidden />Previous: {previous.name}</button> : <span />}
            {next ? <button type="button" data-next onClick={() => select(next.id)}>Next stop: {next.name}<ArrowRight aria-hidden /></button> : <span className="twa-end">Journey’s end — welcome to Central Africa.</span>}
          </div>
        </div>
      </article>
    </div></section>

    <section className="twa-section" id="countries"><div className="twa-wrap">
      <div className="twa-heading"><p className="twa-eyebrow">Country-by-Country Progression</p><h2>Overland Route Directory: The Gambia to Cameroon</h2><p>Explore every country along the route—including Mali and Burkina Faso on the Sahelian branch—and open any card for overland transit, border notes, and currency guidance.</p></div>
      <nav className="twa-filters" aria-label="Country groups"><Link to="/beyond/west-africa" search={route ? { route } : {}} hash="countries" resetScroll={false} aria-current={!group ? "page" : undefined}>All ({waCountries.length})</Link>{waGroups.map(item => <Link key={item.id} to="/beyond/west-africa" search={{ ...(route ? { route } : {}), group: item.id }} hash="countries" resetScroll={false} aria-current={group === item.id ? "page" : undefined}>{item.label} ({waCountriesFor(item.id).length})</Link>)}</nav>
      <p className="twa-count" aria-live="polite">{listed.length} {listed.length === 1 ? "country" : "countries"} on this view</p>
      <div className="twa-cards">{listed.map(item => <article key={item.id} className="twa-card" data-flag={item.id} aria-label={item.name}>
        <i className="twa-card-flag" data-stripes="v" aria-hidden />
        <p className="twa-step">Country {waNumber(item)} • {item.step}</p>
        <h3>{item.name}</h3>
        <p className="twa-tags"><span>{item.routeLabel}</span><span>{item.currency}</span></p>
        <p>{item.summary}</p>
        <details><summary>Transit, borders &amp; currency <ChevronDown aria-hidden /></summary><Dossier country={item} /></details>
        <Link to="/beyond/west-africa" search={{ ...(group ? { group } : {}), country: item.id }} hash="map" className="twa-text-link">Show on the map <ArrowRight aria-hidden /></Link>
      </article>)}</div>
      <p className="twa-caution">Budgets are estimates, not quotes. Border posts, visas, road conditions and security can change quickly — check official travel advisories and entry rules for every country, especially the Sahelian branch, before you travel.</p>
    </div></section>

    <section className="twa-section twa-band" id="law"><div className="twa-wrap">
      <div className="twa-heading"><p className="twa-eyebrow">2027 Mobility Framework &amp; Guided Support</p><h2>2027 ECOWAS Biometric ID Card &amp; Accompanied Tour Guides</h2><p>Practical context for West African border crossings alongside human-guided overland support starting from The Gambia.</p></div>
      <div className="twa-law">
        <article>
          <span>Effective January 1, 2027 • Regional Mobility</span>
          <h3>ECOWAS National Biometric Identity Card (ENBIC)</h3>
          <p>Building on the <strong>Freetown Declaration</strong>, ECOWAS leaders meeting in Abuja on 13 December 2026 confirmed that a valid <strong>ENBIC</strong> will be accepted as a travel document at official air, land and sea border crossings between member states from <strong>January 1, 2027</strong>.</p>
          <p><strong>On this route:</strong> reports name The Gambia, Senegal, Guinea-Bissau, Sierra Leone, Ghana, Benin and Nigeria among the countries already issuing the card.</p>
          <p><strong>What travelers should keep in mind:</strong> rollout readiness and procedures can vary by border post; always check current official immigration guidance before departure and carry backup documentation.</p>
          <p className="twa-warn"><strong>Important border &amp; health reminders:</strong> non-ECOWAS citizens still require a valid passport and applicable visas/e-visas. Crossing from Nigeria into Cameroon moves from ECOWAS into CEMAC, where ECOWAS free movement does not apply and a Cameroon visa/e-visa is required. Always carry a physical WHO Yellow Fever vaccination certificate, and check entry and transit rules for Sahelian states outside ECOWAS.</p>
          <h4>Published reports</h4>
          <ul className="twa-sources">{enbicSources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink aria-hidden /></a></li>)}</ul>
        </article>
        <article>
          <span>NaTAA-Vetted Field Support</span>
          <h3>Accompanied Tour Guides &amp; Overland Coordinators</h3>
          <p>Starting in The Gambia gives you direct access to local guides and overland route coordinators who help make multi-country travel smooth, culturally grounded, and well-paced.</p>
          <ul className="twa-services">{waGuideServices.map(item => <li key={item.title}><strong>{item.title}</strong>{item.text}</li>)}</ul>
          <GuideRequest />
        </article>
      </div>
      <div className="twa-money"><h3>Overland Currency Progression Along the Route</h3><ol>{waCurrencies.map(item => <li key={item}>{item}</li>)}</ol><p className="twa-small">West African XOF and Central African XAF share the same peg to the Euro but are distinct currencies — exchange before Cameroon.</p></div>
    </div></section>

    <section className="twa-wrap twa-final"><div><h2>Start Small. Go Far.</h2><p>Spend your first days discovering The Gambia, add a Senegambia escape, then follow the road east.</p></div><div className="twa-actions"><Link to="/let-us-choose" className="twa-button twa-button--dark">Let Us Choose For You <ArrowRight aria-hidden /></Link><Link to="/beyond/senegambia" className="twa-button twa-button--outline">Nearby Escapes: Senegambia</Link><Link to="/things-to-do/backpacking" className="twa-button twa-button--outline">Backpacking Trails</Link></div></section>
  </main><HomeFooter /></div>;
}
