import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Bird, Binoculars, Leaf, Search, ExternalLink } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Button } from '@/components/ui/button';
import { SeeMore } from '@/components/SeeMore';
import { EcoLabel } from '@/components/EcoLabel';
import { FurtherReadingSection } from '@/components/tourism/FurtherReading';
import { birds, birdGroups, birdHero, birdStatuses, birdReadings, birdSearch, filterBirds, type BirdRecord, type BirdFilters } from '@/lib/birds';

export const Route = createFileRoute('/birds')({ staticData: { sitemap: true },
  validateSearch: birdSearch,
  head: () => ({ meta: [
    { title: 'A Birder’s Paradise — Bird Directory | NaTAA Gambia' },
    { name: 'description', content: 'Explore NaTAA’s 699-entry regional bird reference directory: species search, identification groups, occurrence labels and national checklist sources.' },
    { property: 'og:title', content: 'A Birder’s Paradise | NaTAA Gambia' },
    { property: 'og:description', content: 'A world of wings, from coastal wetlands to inland woodlands. Discover the bird reference collection.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
    ...(birdHero?.url.startsWith('https://') ? [{ property: 'og:image', content: birdHero.url }, { name: 'twitter:image', content: birdHero.url }] : []),
  ] }),
  component: BirdsPage,
});
function BirdCard({ bird }: { bird: BirdRecord }) {
  return <article className="bird-card"><div className="bird-card-top"><span>Reference {String(bird.number).padStart(3, '0')}</span><span>{bird.status}</span></div><div className="bird-card-heading"><Bird aria-hidden="true" /><div><h3>{bird.name}</h3>{bird.scientific && <i>{bird.scientific}</i>}</div></div><p className="bird-group">{bird.group}</p>
    {bird.identification && <p className="bird-detail">{bird.identification}</p>}
    {bird.where && <p className="bird-detail"><strong>Where to look:</strong> {bird.where}</p>}
    <p className="bird-occurrence-note">{bird.status === 'Regional reference' ? 'Regional identification reference; occurrence in The Gambia is not established by this entry.' : 'Occurrence label supplied in the directory; consult the national checklist and a local guide for current records.'}</p>
    <a href={bird.photoSource} target="_blank" rel="noopener noreferrer">Explore species photographs <ExternalLink aria-hidden="true" /></a>
  </article>;
}
function BirdsPage() {
  const filters = Route.useSearch(); const navigate = Route.useNavigate();
  const results = filterBirds(filters); const page = Math.max(1, Math.min(100, filters.page ?? 1)); const shown = results.slice(0, page * 24);
  const change = (next: BirdFilters) => { void navigate({ search: { ...filters, ...next, page: 1 }, replace: true, resetScroll: false }); };
  const featured = birds.filter(b => b.status !== 'Regional reference');
  return <div className="bird-page"><SiteHeader /><main>
    <figure className="bird-cover"><div className="bird-hero">{birdHero && <img src={birdHero.url} alt={birdHero.alt} width={1600} height={1000} fetchPriority="high" />}<div className="bird-hero-shade" /><header><Link to="/themes/$theme" params={{ theme: 'birding' }} className="nature-back"><ArrowLeft aria-hidden="true" />Birding in The Gambia</Link><p className="nature-kicker">NaTAA Gambia · A world of wings</p><h1>A Birder’s<br /><em>Paradise.</em></h1><p className="bird-hero-sub">Countless reasons to look up.</p><p>Follow the river, step into the woodland and listen. From coastal wetlands to inland savannah, discover the extraordinary birdlife that makes every journey a little more colourful.</p><Button asChild className="nature-cta"><a href="#bird-directory">Explore the birds <ArrowRight /></a></Button></header></div>{birdHero && <figcaption><a href={birdHero.source} target="_blank" rel="noopener noreferrer">{birdHero.credit}</a><span>Little Bee-eater, Kotu Beach — existing species photograph</span></figcaption>}</figure>
    <nav className="bird-pathways" aria-label="Birding discovery"><Link to="/birds" aria-current="page"><Bird aria-hidden="true" />Bird Directory</Link><Link to="/birding-hotspots"><Binoculars aria-hidden="true" />Birding &amp; Photography Hotspots</Link></nav>
    <section className="bird-intro"><div><EcoLabel>Birdlife &amp; conservation</EcoLabel><h2>Bring your binoculars.<br />Find your sense of wonder.</h2></div><div><p>The Gambia’s rivers, forests and wetlands invite you to slow down and notice the details: a flash of colour, a silhouette above the water, a call from the canopy. Explore with local knowledge and let each landscape reveal its own stories.</p><p>This directory brings together <strong>{birds.length} regional reference entries</strong> from your supplied collection. It is broader than a national checklist: not every listed bird is confirmed in The Gambia. Use the linked country-specific checklists for occurrence and the reference groups to explore identification.</p></div></section>
    <section className="bird-facts" aria-label="Directory at a glance"><div><b>{birds.length}</b><span>Regional reference entries</span></div><div><b>{birdGroups.length}</b><span>Identification groups</span></div><div><Binoculars aria-hidden="true" /><span>Explore with local guides</span></div></section>
    <section className="bird-featured"><p className="nature-section-kicker">Start with a closer look</p><h2>Five birds with supplied field notes</h2><p>These entries include individual occurrence labels and identification notes in your source. They are a starting point, not a complete resident or migrant checklist.</p><div className="bird-featured-grid">{featured.map(b => <BirdCard key={b.number} bird={b} />)}</div></section>
    <section id="bird-directory" className="bird-directory"><div className="bird-directory-heading"><div><p className="nature-section-kicker">Look up. Look closer.</p><h2>Explore the birds</h2></div><span>{results.length} matching birds</span></div>
      <p>Search common names, scientific names, identification groups or a reference number. Occurrence filters apply only to individually labelled records; most entries remain regional references.</p>
      <nav className="bird-tabs" aria-label="Bird occurrence filters">{birdStatuses.map(status => <button key={status} type="button" aria-pressed={(filters.status ?? 'All birds') === status} onClick={() => change({ status })}>{status}</button>)}</nav>
      <div className="bird-filters"><label><span><Search aria-hidden="true" />Search birds</span><input type="search" value={filters.q ?? ''} placeholder="Try Egyptian Plover, bee-eater or 195" onChange={e => change({ q: e.target.value })} /></label><label><span>Identification group</span><select value={filters.group ?? ''} onChange={e => change({ group: e.target.value })}><option value="">All identification groups</option>{birdGroups.map(g => <option key={g}>{g}</option>)}</select></label><Button variant="outline" onClick={() => { void navigate({ search: {}, replace: true, resetScroll: false }); }}>Clear filters</Button></div>
      <div className="bird-results" aria-live="polite"><p>Showing {shown.length} of {results.length} matching birds</p>{shown.length ? <div className="bird-grid">{shown.map(b => <BirdCard bird={b} key={b.number} />)}</div> : <div className="bird-empty"><Bird aria-hidden="true" /><h3>No birds match these filters</h3><p>{filters.status === 'Non-native birds' ? 'Your supplied directory has no individually labelled non-native entries. This does not establish their absence from The Gambia.' : 'Try another name, identification group or occurrence category.'}</p></div>}</div>
      {shown.length < results.length && <SeeMore shown={shown.length} total={results.length} onMore={() => { void navigate({ search: { ...filters, page: page + 1 }, replace: true, resetScroll: false }); }} onAll={() => { void navigate({ search: { ...filters, page: Math.ceil(results.length / 24) }, replace: true, resetScroll: false }); }} />}
    </section>
    <section className="bird-care"><Leaf aria-hidden="true" /><div><p className="nature-section-kicker">Watch with care</p><h2>Let the birds remain wild.</h2><p>Keep a respectful distance, avoid disturbing nests, follow local access rules and choose knowledgeable local guides. A reference entry is not a guarantee of a sighting or permission to enter a habitat.</p><p>Species photographs remain linked to Wikimedia Commons for visual reference. No AI portraits were generated for this collection; the bird symbol is a decorative marker, not a species illustration.</p><Link to="/themes/$theme" params={{ theme: 'birding' }}>Discover birding places &amp; habitats <ArrowRight aria-hidden="true" /></Link></div></section>
    <Link to="/birding-hotspots" className="hotspot-directory-feature"><span>Turn your bird list into a journey</span><h2>Find your next frame.</h2><p>Explore 51 birding and photography locations by region, habitat and bird interest, with location and directions links.</p><strong>Explore Birding &amp; Photography Hotspots <ArrowRight aria-hidden="true" /></strong></Link>
    <div className="bird-reading"><FurtherReadingSection readings={birdReadings} sources={['NaTAA Bird Directory — Website Edition, supplied manuscript', 'Gambia Birding Experience — regional checklist source identified in the manuscript']} /></div>
  </main></div>;
}
