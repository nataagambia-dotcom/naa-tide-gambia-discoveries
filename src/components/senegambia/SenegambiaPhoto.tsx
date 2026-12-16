import type { SenegambiaPhoto as Photo } from "@/lib/senegambia";

/** Credited photo; falls back to the original Commons file if the stored copy fails. */
export function SenegambiaPhoto({ photo, priority = false }: { photo: Photo | undefined; priority?: boolean }) {
  if (!photo) return null;
  return <figure className="sgb-photo"><img src={photo.url} alt={photo.alt} width={1000} height={700} {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} onError={event => { if (photo.originalUrl && event.currentTarget.src !== photo.originalUrl) event.currentTarget.src = photo.originalUrl; }} /><figcaption><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption></figure>;
}
