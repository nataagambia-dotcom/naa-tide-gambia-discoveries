import type { SitePhoto } from "@/lib/tourism";

export function DomesticPhoto({ photo, priority = false }: { photo: SitePhoto | undefined; priority?: boolean }) {
  return photo ? <figure className="dct-photo"><img src={photo.url} alt={photo.alt} width={1000} height={750} {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} /><figcaption><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption></figure> : null;
}
