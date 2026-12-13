import { Camera } from "lucide-react";
import type { HeritagePhoto as Photo } from "@/lib/culture";

export function HeritagePhoto({ photo, title, priority = false, creditLinked = true }: { photo: Photo | undefined; title: string; priority?: boolean; creditLinked?: boolean }) {
  return (
    <figure className="site-photo">
      {photo
        ? <img src={photo.url} alt={photo.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" width={1000} height={750} />
        : <div className="site-photo-awaiting"><Camera aria-hidden="true" /><span>{title}</span><small>Documentary photograph awaiting rights clearance</small></div>}
      <figcaption>
        {photo
          ? (creditLinked
            ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a>
            : <span>{photo.credit}</span>)
          : "No authenticated photograph attached to this record yet"}
      </figcaption>
    </figure>
  );
}
