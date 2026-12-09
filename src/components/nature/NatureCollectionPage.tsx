import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Bird, Leaf, MapPin, Users, Search } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import { EcoLabel } from '@/components/EcoLabel';
import { FurtherReadingSection } from '@/components/tourism/FurtherReading';
import { natureCollections, natureEntries, natureSite, natureReadings, filterNatureEntries, type NatureKind, type NatureEntry, type NatureFilters } from '@/lib/nature-collections';

function Entry({ entry }: { entry: NatureEntry }) {
  const site = natureSite(entry);
  const exact = entry.status === 'Registered place';
  return <article className="nature-entry">
    <div className="nature-entry-top"><span>{entry.region}</span><span className={exact ? 'nature-status nature-status-registered' : 'nature-status'}>{entry.status}</span></div>
    <h3>{entry.name}</h3><p className="nature-locality"><MapPin aria-hidden="true" />{entry.location}</p>
    <dl><div><dt>Historical area</dt><dd>{/^\d/.test(entry.area) ? `${entry.area} ha` : 'To confirm'}</dd></div>{entry.year && <div><dt>Inventory year</dt><dd>{entry.year}</dd></div>}</dl>
    {entry.note && <p className="nature-entry-note">{entry.note}</p>}
    {site ? <div className="nature-registry"><small>{exact ? 'Permanent registry identity' : 'Related reference — not a new registration'}</small><strong>{site.registryId} · {site.classification}</strong><span>{site.title}</span><Link to="/sites/$siteId" params={{ siteId: site.key }}>{exact ? 'Open registered profile' : 'View related registered place'} <ArrowRight aria-hidden="true" /></Link></div> : <p className="nature-id-pending">Permanent NaTAA ID required — not registered as a new site.</p>}
    <details><summary>Research location &amp; access notes</summary><p>{entry.mapNote}</p>{entry.gps && <p>Archived research coordinate: {entry.gps.join(', ')}. Not directions to an entrance.</p>}<a href={entry.mapUrl} target="_blank" rel="noopener noreferrer">Search landscape by name ↗</a><p>Confirm community permission, management contact and safe access before travelling. A map search does not establish public access.</p></details>
  </article>;
}
export function NatureCollectionPage({ kind, filters, onChange }: { kind: NatureKind; filters: NatureFilters; onChange: (next: NatureFilters) => void }) {
  const c = natureCollections[kind];
  const entries = natureEntries(kind);
  const results = filterNatureEntries(kind, filters);
  const page = Math.max(1, Math.min(100, filters.page ?? 1));
  const shown = results.slice(0, page * 12);
  const regions = [...new Set(entries.map(e => e.region))];
  const update = (next: NatureFilters) => onChange({ ...filters, ...next, page: 1 });
  const icons = [Bird, Users, Leaf];
  return <div className="nature-page"><SiteHeader /><main>
    <figure className="nature-cover"><div className="nature-hero">{c.image && <img src={c.image.url} alt={c.imageContext} width={1600} height={1000} fetchPriority="high" />}<div className="nature-hero-shade" />
      <header><Link to="/themes/$theme" params={{ theme: 'nature-wildlife' }} className="nature-back"><ArrowLeft aria-hidden="true" />Nature &amp; Wildlife</Link><p className="nature-kicker">{c.kicker}</p><h1>{c.title}</h1><p className="nature-hero-subtitle">{c.subtitle}</p><p className="nature-hero-lead">{c.lead}</p><Button asChild className="nature-cta"><a href="#explore">Explore the landscapes <ArrowRight /></a></Button></header>
      <div className="nature-hero-seal"><Leaf aria-hidden="true" /><span>Come.<br />Experience.<br />Belong.</span></div>
    </div>{c.image && <figcaption><a href={c.image.source} target="_blank" rel="noopener noreferrer">{c.image.credit}</a><span>{c.imageContext}</span></figcaption>}</figure>
    <section className="nature-intro"><div><EcoLabel>{kind === 'forests' ? 'Forests & woodlands' : 'Community conservation'}</EcoLabel><h2>{c.introTitle}</h2></div><div><p>{c.intro}</p><p>{kind === 'forests' ? 'This collection brings a historical forest inventory into conversation with NaTAA’s current registry. It is an invitation to understand the landscapes—not a promise that every research location has open trails or visitor facilities.' : 'The supplied inventory records community-conserved areas, including reported later additions. Legal designation, community governance and visitor readiness must be confirmed before these become bookable experiences.'}</p><strong>{c.signoff}</strong></div></section>
    <section className="nature-stats" aria-label="Collection at a glance"><div><b>{entries.length}</b><span>Research entries</span></div><div><b>{kind === 'forests' ? '66 + 13' : '14 + 4'}</b><span>{kind === 'forests' ? 'Historical + supplementary rows' : 'Historical + reported 2024 additions'}</span></div><div><b>{entries.filter(e => e.status === 'Registered place').length}</b><span>Matched registered places</span></div><div><Leaf aria-hidden="true" /><span>Local knowledge. Lasting care.</span></div></section>
    <section className="nature-values" aria-label="Discover with care">{c.pillars.map((p, i) => { const Icon = icons[i] ?? Leaf; return <article key={p.title}><Icon aria-hidden="true" /><h2>{p.title}</h2><p>{p.text}</p></article>; })}</section>
    <section className="nature-featured"><p className="nature-section-kicker">Begin your discovery</p><h2>{kind === 'forests' ? 'Forests with a place in the story' : 'Community landscapes to know'}</h2><p>Start with places cross-checked against the permanent NaTAA registry. Individual profiles carry the current identities.</p><div>{entries.filter(e => c.featured.includes(e.number)).map(e => <Entry key={e.number} entry={e} />)}</div></section>
    <section id="explore" className="nature-directory"><div className="nature-directory-heading"><div><p className="nature-section-kicker">Explore the inventory</p><h2>{kind === 'forests' ? 'The forest & woodland collection' : 'The community conservation collection'}</h2></div><span>{results.length} research entries</span></div>
      <p>Search by landscape, region or current NaTAA ID. Research row numbers are not master-list numbers. Historical figures are not a current national census.</p>
      <div className="nature-filters"><label><span><Search aria-hidden="true" />Search landscapes</span><input type="search" value={filters.q ?? ''} placeholder="Name, region or current NaTAA ID" onChange={e => update({ q: e.target.value })} /></label><label><span>Region</span><select value={filters.region ?? ''} onChange={e => update({ region: e.target.value })}><option value="">All regions</option>{regions.map(r => <option key={r}>{r}</option>)}</select></label><label><span>Record status</span><select value={filters.status ?? ''} onChange={e => update({ status: e.target.value })}><option value="">All research entries</option><option value="registered">Matched registered places</option><option value="related">Related registered places</option><option value="pending">Needs assessment / reconciliation</option></select></label></div>
      <div className="nature-results" aria-live="polite"><p>Showing {shown.length} of {results.length} matching entries</p>{shown.length ? <div className="nature-entry-grid">{shown.map(e => <Entry key={e.number} entry={e} />)}</div> : <p className="nature-empty">No landscapes match these filters. Try a shorter name or choose all regions.</p>}</div>
      {shown.length < results.length && <div className="nature-more"><Button variant="outline" onClick={() => onChange({ ...filters, page: page + 1 })}>See more options ↓</Button><Button variant="ghost" onClick={() => onChange({ ...filters, page: Math.ceil(results.length / 12) })}>See all {results.length} entries</Button></div>}
    </section>
    <section className="nature-research"><Leaf aria-hidden="true" /><div><p className="nature-section-kicker">Discovery with integrity</p><h2>Beautiful landscapes. Honest information.</h2><p>{kind === 'forests' ? 'The 79 rows are research records, not 79 confirmed distinct forests. Dobo appears in two regions; Sibikuroto is repeated with the same area. Furnya / Furuyar needs name reconciliation. Historical regional assignments may differ from the current registry, including Bijilo.' : 'The 18 entries are a working inventory, not a confirmed current census of recognised ICCAs. Four 2024 additions still need official assessment. The historical area values total 4,858.1 hectares; their provenance and boundaries remain to be reconciled before treating that as a current national figure.'}</p><p>Existing IDs have been reconciled by place identity, not copied from the older inventory. Related forests, settlements and waterways do not automatically identify a new conservation area. No new IDs or classifications have been created.</p><p>Before visiting: confirm permission, local guides, seasonal conditions and arrival points. Conservation, restoration and wildlife encounters depend on community consent and the rules of each site.</p></div></section>
    <div className="nature-reading"><FurtherReadingSection readings={natureReadings[kind]} sources={[`NaTAA Gambia — ${c.title}, supplied research inventory (December 2026)`, 'NaTAA current permanent master registry — identity reconciliation']} /></div>
    <nav className="nature-next" aria-label="More nature discovery"><Link to={kind === 'forests' ? '/guardians-of-nature' : '/where-nature-breathes'}><span>Continue your discovery</span><strong>{kind === 'forests' ? 'Guardians of Nature' : 'Where Nature Breathes'}</strong><ArrowRight aria-hidden="true" /></Link><Link to="/ecotourism">Explore ecotourism <ArrowRight aria-hidden="true" /></Link></nav>
  </main></div>;
}
