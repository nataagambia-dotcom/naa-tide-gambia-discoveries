import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import logoAsset from "@/assets/nataa-logo.png.asset.json";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { siteTypeLabels } from "@/lib/site-types";
import type { TourismSite } from "@/lib/tourism";

const Laurel = () => <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M7 21C3.5 18.5 2.5 14 3.6 9.5 M5 19.5 3.2 18.7 M4 16.6l-1.6-.3 M3.6 13.5l-1.4.2 M3.8 10.7 2.6 11 M17 21c3.5-2.5 4.5-7 3.4-11.5 M19 19.5l1.8-.8 M20 16.6l1.6-.3 M20.4 13.5l1.4.2 M20.2 10.7l1.2.3" /></g>;
export const TierSymbol = ({ tier }: { tier: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><Laurel />{tier === "Gold" ? <path d="m12 5 1.9 3.9 4.2.6-3 3 .7 4.2L12 14.7l-3.8 2 .7-4.2-3-3 4.2-.6Z" fill="currentColor" /> : tier === "Platinum" ? <path d="M7 10h10L12 6.5Z M8 11h1.4v5H8Z M11.3 11h1.4v5h-1.4Z M14.6 11H16v5h-1.4Z M7 17h10v1.4H7Z" fill="currentColor" /> : <path d="M8.5 8h7l2 2.6-5.5 7-5.5-7Z M6.5 10.6h11 M12 17.6 10 10.6l1.2-2.6 M12 17.6l2-7-1.2-2.6" fill="currentColor" fillOpacity=".55" stroke="currentColor" strokeWidth=".8" strokeLinejoin="round" />}</svg>;

// One card design for every Sites & Attractions listing.
export function SiteCard({ site, label, tone }: { site: TourismSite; label?: string | null | undefined; tone?: number }) {
  const t = tone ?? Math.max(0, siteTypeLabels.indexOf(label ?? "")) % 8;
  const id = (site.registryId ?? site.manuscriptId ?? "").replace(/^NATAA\s*ID[-:\s]*/i, "");
  return <Link to="/sites/$siteId" params={{ siteId: site.key }} className="sa-card sa-card--ref" aria-label={`Discover ${site.title}`}>
    <span className="sa-card-img"><SitePhoto title={site.title} creditLinked={false} {...(site.photos[0] ? { photo: site.photos[0] } : {})} />
      {site.photos[0] && <img className="sa-mark" src={logoAsset.url} alt="" aria-hidden="true" />}</span>
    <span className="sa-card-body">
      <span className="sa-meta">{label ? <span className="sa-type" data-tone={t}>{label}</span> : <span />}{id && <span className="sa-id">NaTAA ID: {id}</span>}</span>
      <span className="sa-main-row"><span className="sa-text"><strong>{site.title}</strong>
        <small><MapPin aria-hidden="true" />{site.locality ?? site.region}</small><em>{site.description}</em></span>
        {site.classification && <span className={`sa-tier ${site.classification.toLowerCase()}`} role="img" aria-label={`${site.classification} classification`} title={site.classification}><TierSymbol tier={site.classification} /></span>}</span>
    </span>
  </Link>;
}
