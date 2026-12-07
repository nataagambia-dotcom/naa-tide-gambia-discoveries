import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowRight, Heart, Printer, Waves, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CategoryLabel } from "@/components/tourism/CardLabels";
import { IslandDocumentary } from "@/components/tourism/IslandDocumentary";
import { Button } from "@/components/ui/button";
import { FurtherReadingSection } from "@/components/tourism/FurtherReading";
import { filterIslands, islands, islandHero, islandPhoto, islandInterests, islandsAwaitingIds, islandReadings } from "@/lib/islands";

export const Route = createFileRoute("/wonders/hidden-islands")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search["q"] === "string" ? search["q"] : "", interest: typeof search["interest"] === "string" ? search["interest"] : "All", page: Number(search["page"]) || 1, videoQ: typeof search["videoQ"] === "string" ? search["videoQ"] : "" }),
  head: () => ({ meta: [{ title: "A Nation of Hidden Islands | NaTAA Gambia" }, { name: "description", content: "Follow the waters. Discover 25 island stories, from Banjul and Bijol to the protected waterways of the River Gambia." }, { property: "og:title", content: "A Nation of Hidden Islands | NaTAA Gambia" }, { property: "og:description", content: "Explore island stories with approved NaTAA identities, classifications and visitor information." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:image", content: islandHero.url }, { name: "twitter:image", content: islandHero.url }] }),
  component: IslandsPage,
});
function IslandsPage() {
  const { q, interest, page, videoQ } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [saved, setSaved] = useState<string[]>([]);
  const matches = filterIslands(q, interest);
  const count = Math.max(1, Math.min(5, Math.floor(page))) * 6;
  const visible = matches.slice(0, count);
  const selected = islands.filter(island => saved.includes(island.slug));
  return <div className="signature-page islands-page"><SiteHeader /><main>
    <figure className="wonders-cover"><div className="wonders-hero islands-hero">
      <img className="wonders-hero-image" src={islandHero.url} alt={islandHero.alt} width={1792} height={1008} fetchPriority="high" />
      <header className="wonders-hero-copy"><Link className="wonders-breadcrumb" to="/wonders-of-the-gambia">Explore / Wonders of The Gambia</Link><p className="wonders-kicker">Follow the waters. Find a different Gambia.</p><h1>A Nation of<br />Hidden Islands</h1><p className="wonders-tagline">Your country. Your islands. Your next adventure.</p><Button asChild className="signature-cta"><a href="#island-collection">Explore the collection <ArrowDown /></a></Button></header>
    </div><figcaption>{islandHero.credit}</figcaption></figure>
    <section className="wonders-intro"><div><p className="signature-eyebrow">Beyond the familiar shores</p><h2>There is another Gambia<br />waiting to be discovered.</h2></div><div><p>From Atlantic sanctuaries and peaceful coastal retreats to islands that preserve powerful chapters of world history, the waters of The Gambia reveal a destination of extraordinary variety.</p><p>Walk through an island capital, encounter protected wildlife and follow the stories that connect communities across the country. Many islands are still waiting to be explored by Gambians themselves.</p><p className="wonders-intro-signoff">Follow the waters. Discover the islands. Experience a different Gambia.</p></div></section>
    <section className="island-homecoming"><Waves aria-hidden="true" /><p className="signature-eyebrow">Rediscover The Gambia</p><h2>Extraordinary is closer<br />than you think.</h2><p>You don’t need to travel abroad to experience somewhere extraordinary. Plan a weekend with friends, a family escape, a school excursion or a journey with colleagues. Discover the islands that preserve your history, protect your natural heritage and reveal the beauty of your homeland.</p><strong>Make your next adventure a Gambian one.</strong></section>
    <section id="island-collection" className="island-collection"><div className="signature-section-heading"><p className="signature-eyebrow">Atlantic shores to inland river</p><h2>Find your perfect<br />island experience.</h2><p>Remote-island activities are possibilities to explore with local guides, not confirmed bookable experiences.</p></div>
      <div className="island-controls"><label>Search islands, existing NaTAA ID or list number<input value={q} placeholder="Try Banjul, Bijol or 90" onChange={e => void navigate({ to: ".", search: prev => ({ ...prev, q: e.target.value, page: 1 }), replace: true, resetScroll: false })} /></label><div className="island-interest-tabs" aria-label="Island interests">{islandInterests.map(value => <Button key={value} variant={value === (islandInterests.includes(interest) ? interest : "All") ? "default" : "outline"} onClick={() => void navigate({ to: ".", search: prev => ({ ...prev, interest: value, page: 1 }), resetScroll: false })}>{value}</Button>)}</div><p aria-live="polite">{matches.length} island profiles</p></div>
      <aside className="island-adventure"><div><p className="signature-eyebrow">My Island Adventure</p><h3>Your own collection of discoveries.</h3><p>Use the hearts to save islands for this visit. This selection lasts while this page stays open.</p>{selected.length ? <ul>{selected.map(island => <li key={island.slug}><a href={`#${island.slug}`}>{island.name}</a></li>)}</ul> : <p>No islands saved yet.</p>}</div><Button variant="outline" onClick={() => window.print()}><Printer />Print my island guide</Button></aside>
      <div className="island-profile-grid">{visible.map(island => {
        const photo = islandPhoto(island); const isSaved = saved.includes(island.slug);
        return <article id={island.slug} className="island-profile" key={island.slug}><figure><a href={`#details-${island.slug}`} aria-label={`Read ${island.name}`}><img src={photo.url} alt={photo.alt} width={1280} height={720} loading="lazy" /></a><div className="island-card-category"><CategoryLabel label="Islands" /></div><Button variant="secondary" className="island-heart" aria-label={`${isSaved ? "Remove" : "Save"} ${island.name}`} aria-pressed={isSaved} onClick={() => setSaved(prev => isSaved ? prev.filter(slug => slug !== island.slug) : [...prev, island.slug])}><Heart fill={isSaved ? "currentColor" : "none"} /></Button><figcaption>{photo.source ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : photo.credit}</figcaption></figure>
          <div className="island-profile-body" id={`details-${island.slug}`}><p className="signature-eyebrow">{island.region}</p><h3>{island.name}</h3><p className="island-subtitle">{island.subtitle}</p><p>{island.intro}</p>
            <dl className="island-identity"><div><dt>Permanent NaTAA ID</dt><dd>{island.registryId}</dd></div><div><dt>Full list number</dt><dd>{island.number}</dd></div><div><dt>Classification</dt><dd>{island.classification}</dd></div></dl>
            {island.reservation && <p className="island-note">Approved identity · Registration reserved pending location or identity confirmation.</p>}
            {island.identityReviewNote && <p className="island-note">{island.identityReviewNote}</p>}
            {island.site && [26,27].includes(island.collectionOrder) && <p className="island-note">Linked registry profile: {island.site.title}. This is the existing {island.collectionOrder === 26 ? "conservation project" : "town"} record, not a newly assigned island ID.</p>}
            <details><summary>Every place has a story & visitor information <ArrowDown /></summary><h4>{island.storyTitle || "Discover the river landscape"}</h4><p>{island.story || island.context}</p><h4>Visitor information</h4><p>{island.visitorInfo}</p><p><strong>Hours & fees:</strong> Not confirmed yet.</p><p><strong>Themes:</strong> {island.themes}</p><p><MapPin size={14} className="inline" /> <strong>Nearby:</strong> {island.nearby}</p><p className="island-note">{island.coordinateReference ? `Manuscript coordinate reference: ${island.coordinateReference}. Indicative location only, not a verified landing or arrival point.` : "Island position and landing point are not confirmed yet."}</p>{island.coordinateReference && <a className="signature-text-link" href={`https://www.google.com/maps?q=${encodeURIComponent(island.coordinateReference)}`} target="_blank" rel="noopener noreferrer">View indicative map reference <ArrowRight size={16} /></a>}{island.video && <p><a className="signature-text-link" href={`#historical-chair-${island.slug}`}>Explore this island’s video chapter <ArrowRight size={16} /></a></p>}</details>
            {island.site && <Button asChild variant="ghost" className="signature-text-link"><Link to="/sites/$siteId" params={{ siteId: island.site.key }}>Full dossier & sources <ArrowRight /></Link></Button>}
          </div></article>;
      })}</div>
      {!matches.length && <p className="py-8">No islands match. Try another name or choose All.</p>}
      {count < matches.length && <div className="island-see-more"><Button variant="outline" onClick={() => void navigate({ to: ".", search: prev => ({ ...prev, page: Math.floor(count / 6) + 1 }), resetScroll: false })}>See more options <ArrowDown /></Button><Button variant="ghost" onClick={() => void navigate({ to: ".", search: prev => ({ ...prev, page: 5 }), resetScroll: false })}>See all {matches.length}</Button></div>}
      {islandsAwaitingIds.length > 0 && <details className="island-registry-review"><summary>{islandsAwaitingIds.length} reserved islands under review</summary><p>Their approved IDs and list numbers are reserved, not active registrations. They will not be used for another place.</p><ul>{islandsAwaitingIds.map(island => <li key={island.slug}>{island.name} — {island.reservation?.registryId} · List number {island.reservation?.number} reserved</li>)}</ul></details>}
    </section>
    <div className="island-history-wrap"><IslandDocumentary query={videoQ} onQueryChange={value => void navigate({ to: ".", search: prev => ({ ...prev, videoQ: value }), replace: true, resetScroll: false })} /></div>
    <div className="island-reading"><FurtherReadingSection readings={islandReadings} /></div>
    <section className="island-homecoming"><p className="signature-eyebrow">Come. Experience. Belong.</p><h2>There is always another<br />island to discover.</h2><Button asChild><Link to="/wonders-of-the-gambia">Explore more wonders <ArrowRight /></Link></Button></section>
  </main></div>;
}
