import { CardLabels } from "@/components/tourism/CardLabels";
import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import type { TourismSite } from "@/lib/tourism";

// Shared corner labels keep classification and category separate on every card.
export function RibbonCard({ site, type }: { site: TourismSite; type: string }) {
  return <article className="ribbon-card" data-tier={site.classification.toLowerCase()}>
    <Link to="/sites/$siteId" params={{ siteId: site.key }} className="ribbon-card-link">
      <div className="labelled-media"><SitePhoto title={site.title} creditLinked={false} {...(site.photos[0] ? { photo: site.photos[0] } : {})} /><CardLabels label={type} site={site} /></div>
      <div className="ribbon-card-body"><p className="ribbon-type">{site.registryId ?? site.manuscriptId}</p><h3>{site.title}</h3><p className="ribbon-loc"><MapPin aria-hidden="true" />{site.locality ?? site.region}</p></div>
    </Link>
  </article>;
}
