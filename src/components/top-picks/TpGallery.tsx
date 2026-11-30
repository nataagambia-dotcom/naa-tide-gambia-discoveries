import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import type { TpPhoto } from "@/lib/top-picks";

// Swipeable gallery; every photo keeps its credit line visible beneath it.
export function TpGallery({ photos, title, note, big }: { photos: TpPhoto[]; title: string; note?: string; big?: boolean }) {
  const [i, setI] = useState(0);
  if (!photos.length) return <div className={big ? "tp-gallery tp-gallery--big" : "tp-gallery"}><div className="tp-photo-empty"><ImageOff aria-hidden="true" /><strong>{title}</strong><span>Photos coming soon</span></div></div>;
  const p = photos[Math.min(i, photos.length - 1)]!;
  const go = (d: number) => setI((i + d + photos.length) % photos.length);
  return <figure className={big ? "tp-gallery tp-gallery--big" : "tp-gallery"}>
    <div className="tp-frame">
      <img src={p.url} alt={`${title} — photo ${i + 1}`} loading="lazy" />
      {note && <span className="tp-area-tag">{note}</span>}
      {photos.length > 1 && <>
        <button type="button" className="tp-nav tp-prev" aria-label="Previous photo" onClick={e => { e.preventDefault(); e.stopPropagation(); go(-1); }}><ChevronLeft /></button>
        <button type="button" className="tp-nav tp-next" aria-label="Next photo" onClick={e => { e.preventDefault(); e.stopPropagation(); go(1); }}><ChevronRight /></button>
        <span className="tp-count">{i + 1} / {photos.length}</span>
      </>}
    </div>
    <figcaption>{p.credit}</figcaption>
  </figure>;
}
