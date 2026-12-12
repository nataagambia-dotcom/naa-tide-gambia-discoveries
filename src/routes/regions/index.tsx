import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { RegionStay } from "@/components/tourism/RegionStay";
import { regions, regionCover, regionSites, regionsLede } from "@/lib/regions";

export const Route = createFileRoute("/regions/")({
  head: () => ({ meta: [
    { title: "Explore by Region | NaTAA Gambia" },
    { name: "description", content: regionsLede },
    { property: "og:title", content: "Explore by Region — NaTAA Gambia" },
    { property: "og:description", content: "One Extraordinary Nation. Endless Discoveries." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RegionsLanding,
});

function RegionsLanding() {
  return <div className="min-h-screen rg-page"><SiteHeader /><main className="rg-main">
    <p className="rg-eyebrow">EXPLORE THE GAMBIA</p>
    <h1 className="rg-h1">Explore by Region</h1>
    <h2 className="rg-subtitle">One Extraordinary Nation. {regions.length} Destinations. Endless Discoveries.</h2>
    <p className="rg-lede">From the Atlantic coastline to the eastern frontier, discover the diverse landscapes, timeless heritage, vibrant communities and distinctive character of every region of The Gambia.</p>
    <div className="rg-grid">{regions.map(r => {
      const photo = regionCover(r);
      return <Link key={r.slug} to="/regions/$region" params={{ region: r.slug }} className="rg-card" data-region={r.slug}>
        {photo && <img src={photo.url} alt={photo.alt} loading="lazy" />}
        <div><h3>{r.name}</h3><p>{r.tagline}</p><span className="rg-count">Explore {regionSites(r).length} places →</span>
          {photo && <small className="rg-credit">{photo.credit}</small>}</div>
      </Link>;
    })}</div>
    <RegionStay />
  </main></div>;
}
