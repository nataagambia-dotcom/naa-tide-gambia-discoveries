import { useState } from "react";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { visitAccommodation, visitDest as visitMenuDest, visitImage, visitSections } from "@/lib/visit-menu";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cultureMenuImages, exploreMenuHero, type NavGroup, type NavTab } from "@/lib/navigation";
import { topThingsToDo } from "@/lib/navigation";
import { beyondCollections, beyondCover } from "@/lib/beyond";
import { collectionPhoto, collections } from "@/lib/culture";

type Dest = "/tourism-sites" | "/themes" | "/classification" | "/regions" | "/map" | "/wonders-of-the-gambia" | "/culture-heritage" | "/things-to-do" | "/things-to-do/beach-and-coast" | "/things-to-do/nature-wildlife" | "/things-to-do/soft-adventure" | "/things-to-do/relaxation" | "/things-to-do/dine" | "/things-to-do/sports" | "/things-to-do/family" | "/things-to-do/sustainable-travel" | "/things-to-do/mice" | "/things-to-do/cruise-visitors" | "/experience" | "/experience/smiling-coast" | "/stories" | "/visit" | "/trip-planner" | "/challenge" | "/halal-travel" | "/retire-in-the-gambia" | "/christian-heritage" | "/halal-travel" | "/sustainable-tourism";

const visitDest: Record<number, Dest> = { 4: "/trip-planner", 6: "/challenge", 7: "/halal-travel", 8: "/retire-in-the-gambia", 9: "/christian-heritage" };

function destFor(tab: NavTab, group: NavGroup, index: number): Dest {
  if (group.to) return group.to;
  if (tab.slug === "culture-heritage") return "/culture-heritage";
  if (tab.slug === "things-to-do") return group.title === "Beach & Coast" ? "/things-to-do/beach-and-coast" : group.title === "Nature & Wildlife" ? "/things-to-do/nature-wildlife" : group.title === "Adventure" ? "/things-to-do/soft-adventure" : group.title === "Wellness & Spa" ? "/things-to-do/relaxation" : group.title === "Dine" ? "/things-to-do/dine" : group.title === "Sports" ? "/things-to-do/sports" : group.title === "Family Activities" ? "/things-to-do/family" : group.title === "Halal Travel" ? "/halal-travel" : group.title === "Sustainable Travel" ? "/things-to-do/sustainable-travel" : "/things-to-do";
  if (tab.slug === "experience") return index === 2 ? "/experience/smiling-coast" : "/experience";
  if (tab.slug === "stories") return "/stories";
  return visitDest[index] ?? "/visit";
}

function Card({ title, image, children }: { title: string; image?: string | undefined; children?: React.ReactNode }) {
  return <>{image && <img src={image} alt="" width={640} height={360} loading="eager" fetchPriority="auto" decoding="async" />}<span className="mega-card-title">{title}<ArrowUpRight aria-hidden /></span>{children}</>;
}

function VisitPlanner({ onClose }: { onClose: () => void }) {
  const names = Object.keys(visitSections);
  const [section, setSection] = useState(names[0] ?? "");
  const [stay, setStay] = useState(false);
  const list = stay ? visitAccommodation : visitSections[section] ?? [];
  return <div className="visit-plan">
    <h2 className="visit-plan-title">Plan your trip to The Gambia</h2>
    <p className="visit-plan-intro">Welcome to The Smiling Coast — your journey begins here.</p>
    <div className="visit-plan-tabs" role="tablist" aria-label="Planning sections">{names.map(n => <button key={n} type="button" role="tab" aria-selected={!stay && n === section || stay && n === names[0]} className="visit-plan-tab" onClick={() => { setSection(n); setStay(false); }}>{n}</button>)}</div>
    {stay && <button type="button" className="visit-plan-back" onClick={() => setStay(false)}><ArrowLeft aria-hidden />Back to Planning tools</button>}
    <h3 className="visit-plan-heading">{stay ? "Find Accommodation" : section}</h3>
    <div className="visit-plan-grid" key={stay ? "stay" : section}>{list.map(t => t === "Find accommodation"
      ? <button key={t} type="button" className="mega-card" onClick={() => setStay(true)} aria-label={`Open ${t}`}><Card title={t} image={visitImage(t)} /></button>
      : <Link key={t} className="mega-card" to={visitMenuDest(t)} onClick={onClose} aria-label={`Open ${t}`}><Card title={t} image={visitImage(t)} /></Link>)}</div>
  </div>;
}

function CultureMenu({ tab, onClose }: { tab: NavTab; onClose: () => void }) {
  return <div className="culture-menu-layout">
    <h2 className="sr-only">{tab.label}</h2>
    {tab.hero && <img
      className="culture-menu-hero"
      src={tab.hero}
      alt="Culture & Heritage — Heritage carried by generations. Identity lived every day. Discover The Gambia’s rich cultural heritage, historic sites, diverse communities, crafts, cuisine and enduring traditions. People. Heritage. Culture."
      width={435}
      height={505}
      loading="eager"
      fetchPriority="high"
      decoding="async"
    />}
    <div className="mega-cards culture-menu-grid">
      {collections.map(collection => {
        const image = cultureMenuImages[collection.slug] ?? collectionPhoto(collection.slug)?.url;
        return <Link key={collection.slug} className="mega-card" to="/culture-heritage/$collection" params={{ collection: collection.slug }} onClick={onClose} aria-label={`Open ${collection.name}`}>
          <Card title={collection.name} image={image} />
        </Link>;
      })}
    </div>
  </div>;
}

export function MenuPanel({ tab, onClose, idPrefix = "menu-" }: { tab: NavTab; onClose: () => void; idPrefix?: string }) {
  return (
    <section id={`${idPrefix}${tab.slug}`} aria-label={`${tab.label} categories`} className={`mega-menu mega-menu--${tab.slug}`}>
      <Button variant="ghost" size="icon" className="menu-close" onClick={onClose} aria-label="Close dropdown" title="Close dropdown"><X /></Button>
      {tab.slug === "visit" ? <VisitPlanner onClose={onClose} /> : tab.slug === "culture-heritage" ? <CultureMenu tab={tab} onClose={onClose} /> : <div className={`mega-layout${tab.slug === "things-to-do" ? " mega-layout--full" : ""}`}>
        {tab.slug === "explore"
          ? <img className="mega-hero-img" src={exploreMenuHero} alt="Explore The Gambia — Every corner holds a story. Every journey begins with discovery." width={503} height={577} />
          : tab.hero ? <img className="mega-hero-img" src={tab.hero} alt={`${tab.label} — ${tab.tagline}`} width={480} height={640} />
          : tab.slug === "things-to-do" ? null
          : <div className="mega-hero"><p className="menu-eyebrow">NaTAA Gambia</p><h2>{tab.label}</h2><p className="menu-tagline">{tab.tagline}</p><span className="mega-hero-rule" /><p className="mega-hero-sign">Come. Experience. Belong.</p></div>}
        <div className="mega-cards">
          {tab.slug === "beyond"
            ? beyondCollections.map(c => <Link key={c.slug} className="mega-card" to="/beyond/$collection" params={{ collection: c.slug }} onClick={onClose} aria-label={`Open ${c.title}`}><Card title={c.title} image={tab.groups.find(g => g.title === c.title)?.image ?? beyondCover(c)?.url} /></Link>)
            : tab.slug === "stories"
            ? tab.groups.map(g => <Link key={g.title} className="mega-card" to="/stories/$section" params={{ section: g.items[0] ?? "historians-chair" }} onClick={onClose} aria-label={`Open ${g.title}`}><Card title={g.title} image={g.image} /></Link>)
            : tab.groups.map((g, i) => <Link key={g.title} className="mega-card" to={destFor(tab, g, i)} onClick={onClose} aria-label={`Open ${g.title}`}><Card title={g.title} image={g.image} /></Link>)}
        </div>
        {tab.slug === "things-to-do" && <div className="ttd-top"><h3 className="ttd-top-title">Top Things to Do</h3><div className="ttd-top-cards">{topThingsToDo.map(t => <Link key={t.title} className="mega-card" to="/things-to-do" onClick={onClose} aria-label={`Open ${t.title}`}><Card title={t.title} image={t.image} /></Link>)}</div></div>}
      </div>}
    </section>
  );
}
