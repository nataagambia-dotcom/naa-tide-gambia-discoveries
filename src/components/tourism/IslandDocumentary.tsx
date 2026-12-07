import { useState } from "react";
import { ArrowRight, ExternalLink, Play, Video, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { filterIslandChapters, islandChapterUrl, islandDocumentarySource } from "@/lib/islands";

export function IslandDocumentary({ siteKey, query = "", selectedSlug = "", onQueryChange, onChapterChange }: { siteKey?: string; query?: string; selectedSlug?: string; onQueryChange?: (query: string) => void; onChapterChange?: (slug: string) => void }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const [localSlug, setLocalSlug] = useState("");
  const chapters = filterIslandChapters(query, siteKey);
  const selected = chapters.find(chapter => chapter.slug === (onChapterChange ? selectedSlug : localSlug)) ?? chapters[0];
  const choose = (slug: string) => {
    setPlaying(null);
    if (onChapterChange) onChapterChange(slug);
    else setLocalSlug(slug);
  };
  if (siteKey && !chapters.length) return null;
  return <section id="historical-chair" className="island-documentary" aria-labelledby="island-documentary-heading">
    <header><p className="signature-eyebrow">Watch · Understand · Explore</p><h2 id="island-documentary-heading">Historical Chair</h2><p>The stories behind the islands, told in one documentary. Choose a chapter below to see its context and watch from the exact reference point.</p></header>
    <div className="island-video-reference"><Video aria-hidden="true" /><div><p className="signature-eyebrow">Source video · YouTube</p><h3>{islandDocumentarySource.label}</h3><p>{islandDocumentarySource.reference}</p><a href={islandDocumentarySource.url} target="_blank" rel="noopener noreferrer">{islandDocumentarySource.url} <ExternalLink size={14} /></a><p className="island-documentary-attribution">“Historical Chair” is this guide’s reference label. The original video title, channel and publication date were not supplied.</p></div><Button asChild variant="outline"><a href={islandDocumentarySource.url} target="_blank" rel="noopener noreferrer">Open full video <ExternalLink size={16} /></a></Button></div>
    {onQueryChange && <label className="island-documentary-search">Search video chapters<input aria-label="Search video chapters" type="search" value={query} onChange={e => { setPlaying(null); onQueryChange(e.target.value); }} placeholder="Island, history topic, timestamp or video reference" /><span>Try Dog Island, Bathurst, birds, riverboats, 5:29 or Sf1I1x3tw-k.</span></label>}
    <div className="island-chapter-layout"><nav className="island-chapter-index" aria-label="Documentary chapter index"><p className="signature-eyebrow">{chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}{query ? " found" : " in this guide"}</p>{chapters.map(chapter => <button type="button" key={chapter.slug} aria-pressed={selected?.slug === chapter.slug} onClick={() => choose(chapter.slug)}><span className="island-chapter-time">{chapter.time}</span><span><strong>{chapter.name}</strong><small>{chapter.title}</small></span><ArrowRight size={16} /></button>)}</nav>
    {selected ? <article className="island-chapter-detail" id={`historical-chair-${selected.slug}`} aria-label={`${selected.name} chapter details`}>
      <p className="signature-eyebrow">{selected.name} · Starts at {selected.time}</p><h3>{selected.title}</h3>
      <div className="island-video">{playing === selected.seconds ? <iframe key={selected.slug} src={`https://www.youtube-nocookie.com/embed/${islandDocumentarySource.id}?start=${selected.seconds}&autoplay=1`} title={`Historical Chair — ${selected.name} from ${selected.time}`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : <div className="island-video-poster"><Video size={38} aria-hidden="true" /><p>{selected.name}</p><Button onClick={() => setPlaying(selected.seconds)}><Play size={16} />Play from {selected.time}</Button><span>YouTube loads only when you press play.</span></div>}</div>
      {playing === selected.seconds && <Button variant="ghost" onClick={() => setPlaying(null)}><X size={16} />Close video</Button>}
      <a href={islandChapterUrl(selected.seconds)} target="_blank" rel="noopener noreferrer" className="signature-text-link">Watch {selected.name} on YouTube at {selected.time} <ExternalLink size={16} /></a>
      <h4>What this chapter explains</h4><p>{selected.explanation}</p><h4>Why it is included</h4><p>{selected.reason}</p>
      <p className="island-note">{selected.note}</p><p className="island-chapter-citation">Video reference: {islandDocumentarySource.id} · Segment begins {selected.time}. Account attributed to the documentary; supplied manuscript timestamps.</p>
    </article> : <p role="status">No chapters match. Try an island name, Bathurst, birds or riverboats.</p>}</div>
  </section>;
}