import { BookOpen, ExternalLink, GraduationCap, Library } from "lucide-react";
import type { TourismSite } from "@/lib/tourism";
import { readingAge, readingsForSite, sourceUrl, type Reading } from "@/lib/further-reading";

export function ReadingCards({ readings }: { readings: Reading[] }) {
  if (!readings.length) return <p className="reading-empty">Additional reading is being assembled for this place.</p>;
  return <div className="reading-grid">{readings.map((reading, index) => <article className="reading-card" key={`${reading.citation}-${index}`}>
    <div className="reading-card-top"><BookOpen aria-hidden="true" /><span>{reading.medium}</span></div>
    <p className="reading-citation">{reading.citation}</p>
    <div className="reading-card-bottom">
      <span className={`reading-age ${reading.year && reading.year >= 2021 ? "reading-recent" : ""}`}>{readingAge(reading.year)}{reading.year ? ` · ${reading.year}` : ""}</span>
      {reading.url && <a href={reading.url} target="_blank" rel="noopener noreferrer">Open resource <ExternalLink aria-hidden="true" /></a>}
    </div>
  </article>)}</div>;
}

export function FurtherReadingSection({ readings, sources = [], id = "sources" }: { readings: Reading[]; sources?: string[]; id?: string }) {
  return <section id={id} className="dossier-section further-reading-section">
    <div className="reading-heading"><GraduationCap aria-hidden="true" /><div><p className="section-number">For students & researchers</p><h2>Further reading</h2></div></div>
    <p className="reading-intro">Continue your research with academic works, institutional records and contemporary reporting. Additional recommendations are not all sources consulted for this profile.</p>
    <ReadingCards readings={readings} />
    {sources.length > 0 && <div className="sources-consulted"><h3><Library aria-hidden="true" />Sources consulted for this profile</h3><ul>{sources.map(source => {
      const url = sourceUrl(source);
      return <li key={source}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{source}<ExternalLink aria-hidden="true" /></a> : source}</li>;
    })}</ul></div>}
  </section>;
}

export function FurtherReading({ site }: { site: TourismSite }) {
  return <FurtherReadingSection readings={readingsForSite(site)} sources={site.sources} />;
}
