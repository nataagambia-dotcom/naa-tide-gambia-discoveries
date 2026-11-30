import { useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import type { NavTab } from "@/lib/navigation";
import { collectionByName, heritageCount } from "@/lib/culture";

export function MenuPanel({ tab, onClose }: { tab: NavTab; onClose: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section id={`menu-${tab.slug}`} aria-label={`${tab.label} categories`} className={`photo-menu photo-menu--${tab.slug}`}>
      <div className="photo-menu-heading">
        <div>
          <p className="menu-eyebrow">NaTAA Gambia</p>
          <h2>{tab.label}</h2>
          <p className="menu-tagline">{tab.tagline}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close dropdown" title="Close dropdown"><X /></Button>
      </div>
      <div className="photo-menu-grid">
        {tab.groups.map((group, index) => (
          <article className="photo-menu-column" key={group.title}>
            <div className="menu-column-heading"><span>{String(index + 1).padStart(2, "0")}</span><h3>{group.title}{tab.slug === "explore" && index === 0 && <small className="block text-gold">198 places to discover</small>}{tab.slug === "culture-heritage" && index === 0 && <small className="block text-gold">{heritageCount} heritage records</small>}</h3></div>
            <figure>
              <Button variant="photo" aria-label={`Select ${group.title}`} aria-pressed={selected === group.title} onClick={() => setSelected(group.title)}>
                <img src={group.image} alt={`${group.title} — illustrative placeholder`} width={912} height={736} loading="lazy" />
                <span className="menu-photo-arrow"><ArrowUpRight /></span>
              </Button>
              <figcaption>Photo: AI-generated placeholder</figcaption>
            </figure>
            {tab.slug === "explore" && index === 0 && <Button asChild variant="outline" className="mb-3 w-full whitespace-normal text-xs"><Link to="/tourism-sites" onClick={onClose}>Discover all 198 places<ArrowUpRight /></Link></Button>}
            {tab.slug === "culture-heritage" && index === 0 && <Button asChild variant="outline" className="mb-3 w-full whitespace-normal text-xs"><Link to="/culture-heritage" onClick={onClose}>Discover all {heritageCount} heritage records<ArrowUpRight /></Link></Button>}
            <ul className="menu-category-list">
              {group.items.map(item => {
                const collection = tab.slug === "culture-heritage" ? collectionByName(item) : undefined;
                if (collection) {
                  return <li key={item}><Button asChild variant="category"><Link to="/culture-heritage/$collection" params={{ collection: collection.slug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                return <li key={item}><Button variant="category" aria-pressed={selected === item} onClick={() => setSelected(item)}>
                  <span>{item}</span>{selected === item ? <Check /> : <ArrowUpRight />}
                </Button></li>;
              })}
            </ul>
          </article>
        ))}
      </div>
      <div className="menu-bottom-line">
        <p role="status">{selected ? <><strong>{selected}</strong><span> — Content coming soon</span></> : "Come. Experience. Belong."}</p>
        <span className="menu-draft-label">Preview collection</span>
      </div>
    </section>
  );
}