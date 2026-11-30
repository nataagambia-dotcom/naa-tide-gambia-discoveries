import { Camera } from "lucide-react";
import type { SitePhoto as Photo } from "@/lib/tourism";

export function SitePhoto({ photo, title, priority = false, creditLinked = true }: { photo?: Photo; title: string; priority?: boolean; creditLinked?: boolean }) {
  return <figure className="site-photo">
    {photo ? <img src={photo.url} alt={photo.alt} loading={priority ? "eager" : "lazy"} width={1000} height={750} />
      : <div className="site-photo-awaiting"><Camera aria-hidden="true" /><span>{title}</span><small>Photograph coming soon</small></div>}
    <figcaption>{photo ? (creditLinked ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : <span>{photo.credit}</span>) : "Photo coming soon"}</figcaption>
  </figure>;
}