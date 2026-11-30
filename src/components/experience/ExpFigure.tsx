import { photoCredit, type ExpPhoto } from "@/lib/experience";

/** Photo with its compulsory visible credit line. */
export function ExpFigure({ photo, alt, className, eager }: { photo: ExpPhoto | null; alt: string; className?: string; eager?: boolean }) {
  if (!photo) return null;
  return <figure className={className ? `exp-figure ${className}` : "exp-figure"}>
    <img src={photo.url} alt={alt} loading={eager ? "eager" : "lazy"} width={900} height={600} />
    <figcaption title={photo.file}>{photoCredit(photo)}</figcaption>
  </figure>;
}
