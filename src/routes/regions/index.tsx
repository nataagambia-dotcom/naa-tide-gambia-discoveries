import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { CardLabels } from "@/components/tourism/CardLabels";
import { siteType } from "@/lib/classification";
import { nationalSites, pendingRegionSites, regions, regionCover, regionSites, regionsHeadline, regionsLede, riverNote } from "@/lib/regions";

export const Route = createFileRoute("/regions/")({
  head: () => ({ meta: [
    { title: "Explore by Region — Six Regions of The Gambia | NaTAA Gambia" },
    { name: "description", content: regionsLede },
    { property: "og:title", content: "Explore by Region — NaTAA Gambia" },
    { property: "og:description", content: regionsHeadline },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RegionsLanding,
});

function RegionsLanding() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">04 / Explore The Gambia</p>
      <div className="directory-title-row"><div><h1>Explore by Region</h1><p className="directory-lede">{regionsHeadline}</p></div></div>
      <p className="directory-copy">{regionsLede}</p>
    </div>
    <div className="region-panels">{regions.map(r => {
      const sites = regionSites(r);
      const photo = regionCover(r);
      return <Link key={r.slug} to="/regions/$region" params={{ region: r.slug }} className="region-panel" data-region={r.slug}>
        {photo && <figure className="labelled-media"><img src={photo.url} alt={photo.alt} loading="lazy" /><figcaption>{photo.credit}</figcaption><CardLabels label={r.name} /></figure>}
        <div className="region-panel-body">
          <p className="region-num">{r.number}</p>
          <h2>{r.name}</h2>
          <p className="region-tagline">{r.tagline}</p>
          <p className="region-intro">{r.intro}</p>
          <span className="region-go"><MapPin aria-hidden="true" />Explore {sites.length} places<ArrowRight /></span>
        </div>
      </Link>;
    })}</div>
    <section className="region-national"><h2>Across the whole country</h2><p>{riverNote}</p>
      <div className="ribbon-grid">{nationalSites.map(s => <RibbonCard key={s.key} site={s} type={siteType(s)} />)}</div>
    </section>
    {pendingRegionSites.length > 0 && <section className="region-national"><h2>Island regions to confirm</h2><p>These registered islands have manuscript locations, but their administrative regions are not yet confirmed. They are not classified as nationwide places.</p><ul>{pendingRegionSites.map(site => <li key={site.key}><Link to="/sites/$siteId" params={{ siteId: site.key }}>{site.title} · {site.registryId}</Link></li>)}</ul></section>}
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
