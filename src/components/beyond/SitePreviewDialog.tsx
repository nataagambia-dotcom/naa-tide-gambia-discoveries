import { Link } from "@tanstack/react-router";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ClassificationBadge } from "@/components/tourism/ClassificationBadge";
import { PassIndicator } from "@/components/tourism/PassIndicator";
import { mapsUrl, type TourismSite } from "@/lib/tourism";

/** Shows a place's key dossier details in place, so visitors stay on the page they are reading. */
export function SitePreviewDialog({ site }: { site: TourismSite }) {
  const photo = site.photos[0];
  const mapQuery = site.coords ? site.coords.join(",") : site.mapQuery ?? `${site.title}, ${site.location}`;
  const highlights = site.description.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 3);
  return <Dialog>
    <DialogTrigger asChild><button type="button" className="by-site-link">{site.manuscriptId} · View place details</button></DialogTrigger>
    <DialogContent className="site-preview max-h-[90vh] overflow-y-auto sm:max-w-2xl">
      <DialogHeader>
        <div className="dossier-registry"><ClassificationBadge classification={site.classification} /><span>{site.registryId ?? site.manuscriptId}</span></div>
        <DialogTitle className="site-preview-title">{site.title}</DialogTitle>
        <DialogDescription className="dossier-location"><MapPin aria-hidden="true" />{site.location}</DialogDescription>
      </DialogHeader>
      {photo && <figure className="by-photo"><img src={photo.url} alt={photo.alt} width={900} height={600} loading="lazy" /><figcaption><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption></figure>}
      <PassIndicator included={site.passIncluded} />
      <p>{site.description}</p>
      <div><h3 className="site-preview-h">Highlights</h3><ul className="highlight-list">{highlights.map(h => <li key={h}>{h}</li>)}</ul></div>
      <div className="site-preview-facts">
        <p><strong>Opening hours</strong>{site.hours ?? "Not confirmed yet"}</p>
        <p><strong>Getting there</strong>{site.directions}</p>
      </div>
      <div className="map-surface"><iframe title={`Map showing ${site.title}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`} width="100%" height="260" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      <div className="by-actions">
        <Button asChild><a href={mapsUrl(site)} target="_blank" rel="noopener noreferrer"><Navigation />Open in Google Maps</a></Button>
        <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: site.key }}><ExternalLink />Full dossier & sources</Link></Button>
      </div>
    </DialogContent>
  </Dialog>;
}
