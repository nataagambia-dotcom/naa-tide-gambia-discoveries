import { ArrowUpRight, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { exploreMenuHero, type NavGroup, type NavTab } from "@/lib/navigation";
import { beyondCollections, beyondCover } from "@/lib/beyond";

type Dest = "/tourism-sites" | "/themes" | "/classification" | "/regions" | "/map" | "/wonders-of-the-gambia" | "/culture-heritage" | "/things-to-do" | "/experience" | "/experience/smiling-coast" | "/stories" | "/visit" | "/trip-planner" | "/challenge" | "/halal-travel" | "/retire-in-the-gambia" | "/christian-heritage";

const visitDest: Record<number, Dest> = { 4: "/trip-planner", 6: "/challenge", 7: "/halal-travel", 8: "/retire-in-the-gambia", 9: "/christian-heritage" };

function destFor(tab: NavTab, group: NavGroup, index: number): Dest {
  if (group.to) return group.to;
  if (tab.slug === "culture-heritage") return "/culture-heritage";
  if (tab.slug === "things-to-do") return "/things-to-do";
  if (tab.slug === "experience") return index === 2 ? "/experience/smiling-coast" : "/experience";
  if (tab.slug === "stories") return "/stories";
  return visitDest[index] ?? "/visit";
}

function Card({ title, image, children }: { title: string; image?: string | undefined; children?: React.ReactNode }) {
  return <>{image && <img src={image} alt="" width={640} height={420} loading="lazy" fetchPriority="low" />}<span className="mega-card-title">{title}<ArrowUpRight aria-hidden /></span>{children}</>;
}

export function MenuPanel({ tab, onClose, idPrefix = "menu-" }: { tab: NavTab; onClose: () => void; idPrefix?: string }) {
  return (
    <section id={`${idPrefix}${tab.slug}`} aria-label={`${tab.label} categories`} className={`mega-menu mega-menu--${tab.slug}`}>
      <Button variant="ghost" size="icon" className="menu-close" onClick={onClose} aria-label="Close dropdown" title="Close dropdown"><X /></Button>
      <div className="mega-layout">
        {tab.slug === "explore"
          ? <img className="mega-hero-img" src={exploreMenuHero} alt="Explore The Gambia — Every corner holds a story. Every journey begins with discovery." width={503} height={577} />
          : <div className="mega-hero"><p className="menu-eyebrow">NaTAA Gambia</p><h2>{tab.label}</h2><p className="menu-tagline">{tab.tagline}</p><span className="mega-hero-rule" /><p className="mega-hero-sign">Come. Experience. Belong.</p></div>}
        <div className="mega-cards">
          {tab.slug === "beyond"
            ? beyondCollections.map(c => <Link key={c.slug} className="mega-card" to="/beyond/$collection" params={{ collection: c.slug }} onClick={onClose} aria-label={`Open ${c.title}`}><Card title={c.title} image={beyondCover(c)?.url} /></Link>)
            : tab.groups.map((g, i) => <Link key={g.title} className="mega-card" to={destFor(tab, g, i)} onClick={onClose} aria-label={`Open ${g.title}`}><Card title={g.title} image={g.image} /></Link>)}
        </div>
      </div>
    </section>
  );
}
