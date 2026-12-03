import { CardLabels } from "@/components/tourism/CardLabels";
import { Link } from "@tanstack/react-router";
import { Gem, MapPin } from "lucide-react";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import type { TourismSite } from "@/lib/tourism";

// Guide rule: tier ribbon in its colour across the TOP of the card, photo below.
export function RibbonCard({ site, type }: { site: TourismSite; type: string }) {
  return <article className="ribbon-card" data-tier={site.classification.toLowerCase()}>
    <Link to="/sites/$siteId" params={{ siteId: site.key }} className="ribbon-card-link">
      <div className="tier-ribbon"><Gem aria-hidden="true" />{site.classification}<span>{site.registryId ?? site.manuscriptId}</span></div>
      <div className="labelled-media"><SitePhoto title={site.title} creditLinked={false} {...(site.photos[0] ? { photo: site.photos[0] } : {})} /><CardLabels label={type} /></div>
      <div className="ribbon-card-body"><p className="ribbon-type">{type}</p><h3>{site.title}</h3><p className="ribbon-loc"><MapPin aria-hidden="true" />{site.locality ?? site.region}</p></div>
    </Link>
  </article>;
}
