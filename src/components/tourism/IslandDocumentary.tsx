import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { filterIslandChapters, islandChapterUrl } from "@/lib/islands";

export function IslandDocumentary({ siteKey, query = "", onQueryChange }: { siteKey?: string; query?: string; onQueryChange?: (query: string) => void }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const chapters = filterIslandChapters(query, siteKey);
  if (siteKey && !chapters.length) return null;
  return <section id="historical-chair" className="island-documentary" aria-labelledby="island-documentary-heading">
    <header><p className="signature-eyebrow">Historical Chair · Video guide</p><h2 id="island-documentary-heading">The stories behind the islands</h2><p>One supplied report, three clearly signposted chapters. Discover what each segment explains and why it belongs in this collection.</p><p className="island-documentary-attribution">YouTube report featuring historian Hassoum Ceesay. Publication date and original channel attribution were not supplied.</p></header>
    {onQueryChange && <label className="island-documentary-search">Find an island or a subject in the report<input type="search" value={query} onChange={e => onQueryChange(e.target.value)} placeholder="Try Bathurst, riverboats or birds" /></label>}
    <div className="island-documentary-grid">{chapters.map(chapter => <article id={`historical-chair-${chapter.slug}`} key={chapter.slug}>
      <p className="signature-eyebrow">{chapter.name} · Starts at {chapter.time}</p><h3>{chapter.title}</h3>
      <h4>What this chapter explains</h4><p>{chapter.explanation}</p><h4>Why it is here</h4><p>{chapter.reason}</p>
      <p className="island-note">{chapter.note}</p><div className="island-documentary-actions"><Button variant="outline" onClick={() => setPlaying(chapter.seconds)}><Play size={16} />Play from {chapter.time}</Button><a href={islandChapterUrl(chapter.seconds)} target="_blank" rel="noopener noreferrer" className="signature-text-link">{chapter.name} on YouTube <ArrowRight size={16} /></a></div>
    </article>)}</div>
    {!chapters.length && <p role="status">No chapters match. Try an island name, Bathurst, birds or riverboats.</p>}
    {playing !== null && <div className="island-video"><iframe src={`https://www.youtube-nocookie.com/embed/Sf1I1x3tw-k?start=${playing}&autoplay=1`} title={`Historical Chair report from ${playing} seconds`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>}
  </section>;
}