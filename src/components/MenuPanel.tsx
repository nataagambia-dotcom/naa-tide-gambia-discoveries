import { sectionByMenuItem } from "@/lib/top-picks";
import { tourismSites } from "@/lib/tourism";
import { regionByMenuItem } from "@/lib/regions";
import { useState } from "react";
import { ArrowUpRight, Check, X, Languages, Sparkles, Users, Music, Palette, UtensilsCrossed, Landmark, Globe2, Flame, Sprout, Flag, ListOrdered, type LucideIcon } from "lucide-react";

const cultureIcons: Record<string, LucideIcon> = { peoples: Languages, intangible: Sparkles, practices: Users, music: Music, craft: Palette, food: UtensilsCrossed, monuments: Landmark, unesco: Globe2, sacred: Flame, roots: Sprout, symbols: Flag };
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import type { NavTab } from "@/lib/navigation";
import { collectionByName, heritageCount } from "@/lib/culture";
import { allThemes, themeByName } from "@/lib/themes";
import { expCollections, regenerative } from "@/lib/experience";
import { storyMenuTarget } from "@/lib/stories";
import { beyondCollections, beyondCover, beyondMenuTarget } from "@/lib/beyond";
import { ttdByTitle, ttdCollections, ttdCredit, ttdSections } from "@/lib/things-to-do";
import { CardLabels } from "@/components/tourism/CardLabels";
import { signatureCollection, signaturePhoto, signaturePathByMenuItem } from "@/lib/signature-heritage";

export function MenuPanel({ tab, onClose, idPrefix = "menu-" }: { tab: NavTab; onClose: () => void; idPrefix?: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section id={`${idPrefix}${tab.slug}`} aria-label={`${tab.label} categories`} className={`photo-menu photo-menu--${tab.slug}`}>
      <div className="photo-menu-heading">
        <div>
          <p className="menu-eyebrow">NaTAA Gambia</p>
          <h2>{tab.label}</h2>
          <p className="menu-tagline">{tab.tagline}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close dropdown" title="Close dropdown"><X /></Button>
      </div>
      {tab.slug === "things-to-do" ? <div className="ttd-menu-sections">{ttdSections.map(sec => <div key={sec.slug} className="ttd-menu-section">
        <div className="ttd-menu-head"><h3>{sec.label}</h3><p>{sec.sub}</p></div>
        <div className="ttd-menu-grid">{ttdCollections.filter(c => c.section === sec.slug).map(c => <figure key={c.slug} className="ttd-thumb">
          <Link to="/things-to-do/$collection" params={{ collection: c.slug }} onClick={onClose} aria-label={`Open ${c.title}`}><img src={c.image} alt={c.title} loading="lazy" width={400} height={300} /><CardLabels label={c.title} /><strong>{c.title}</strong></Link>
          <figcaption title={ttdCredit(c)}>{ttdCredit(c)}</figcaption>
        </figure>)}</div>
      </div>)}</div> : tab.slug === "beyond" ? <div className="by-menu-grid">{beyondCollections.map((c, index) => {
        const photo = beyondCover(c);
        return <article key={c.slug} className={`by-menu-card by-tone-${index}`}>
          <Button asChild variant="photo"><Link to="/beyond/$collection" params={{ collection: c.slug }} onClick={onClose} aria-label={`Open ${c.title}`}>
            {photo && <img src={photo.url} alt={photo.alt} width={600} height={450} loading="lazy" />}
            <span className="menu-photo-arrow"><ArrowUpRight /></span>
          </Link></Button>
          {photo && <p className="by-credit"><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></p>}
          <Button asChild variant="category"><Link to="/beyond/$collection" params={{ collection: c.slug }} onClick={onClose}><span><small>{String(index + 1).padStart(2, "0")}</small><strong>{c.title}</strong></span><ArrowUpRight /></Link></Button>
          <p className="by-menu-sub">{c.subtitle}</p>
        </article>;
      })}</div> : <div className="photo-menu-grid">
        {tab.groups.map((group, index) => (
          <article className="photo-menu-column" key={group.title}>
            <div className="menu-column-heading"><span>{String(index + 1).padStart(2, "0")}</span><h3>{group.title}{tab.slug === "explore" && group.section === "sites" && <small className="block text-gold">{tourismSites.length} places to discover</small>}{tab.slug === "culture-heritage" && index === 0 && <small className="block text-gold">{heritageCount} heritage records</small>}</h3></div>
            <figure>
              {(() => {
                const dest = group.to ?? ( tab.slug === "culture-heritage" && index === 0 ? "/culture-heritage" : tab.slug === "things-to-do" ? "/things-to-do" : tab.slug === "visit" && index === 4 ? "/trip-planner" : tab.slug === "visit" && index === 6 ? "/challenge" : tab.slug === "visit" && index === 7 ? "/halal-travel" : tab.slug === "visit" && index === 8 ? "/retire-in-the-gambia" : tab.slug === "visit" && index === 9 ? "/christian-heritage" : tab.slug === "visit" ? "/visit" : tab.slug === "experience" && index === 2 ? "/experience/smiling-coast" : tab.slug === "experience" ? "/experience" : tab.slug === "beyond" ? "/beyond" : tab.slug === "stories" ? "/stories" : null);
                const inner = <><img src={group.image} alt={`${group.title} — illustrative placeholder`} width={912} height={736} loading="lazy" /><span className="menu-photo-arrow"><ArrowUpRight /></span>{dest && <span className="menu-photo-cta">{group.cta ?? (tab.slug === "explore" && group.section === "map" ? "See all places on the map" : tab.slug === "explore" && group.section === "top-picks" ? "Eat. Stay. Shop. Relax. Discover." : tab.slug === "explore" && group.section === "regions" ? "Explore all 6 regions" : tab.slug === "explore" && group.section === "classification" ? "Diamond · Platinum · Gold" : tab.slug === "explore" && group.section === "themes" ? `Explore all ${allThemes.length} themes` : tab.slug === "explore" ? `Discover all ${tourismSites.length} places` : tab.slug === "things-to-do" ? "See all Things to Do & See" : tab.slug === "visit" && index === 4 ? "Open your Trip Planner" : tab.slug === "visit" && index === 6 ? "Start your Explorer Passport" : tab.slug === "visit" && index === 7 ? "Your gateway for halal travel" : tab.slug === "visit" && index === 8 ? "Gambia for Life" : tab.slug === "visit" ? "Plan & prepare your visit" : tab.slug === "experience" || tab.slug === "beyond" || tab.slug === "stories" ? "Explore this journey" : `Discover all ${heritageCount} records`)}</span>}</>;
                return dest
                  ? <Button asChild variant="photo"><Link to={dest} onClick={onClose} aria-label={`Open ${group.title}`}>{inner}</Link></Button>
                  : <Button variant="photo" aria-label={`Select ${group.title}`} aria-pressed={selected === group.title} onClick={() => setSelected(group.title)}>{inner}</Button>;
              })()}
              <figcaption>{group.section === "wonders" ? signaturePhoto(signatureCollection("stone-circles").heroPhoto).credit : "Photo: AI-generated placeholder"}</figcaption>
            </figure>
            <ul className={tab.slug === "culture-heritage" ? "menu-category-list menu-icon-list" : "menu-category-list"}>
              {group.items.map(item => {
                const signaturePath = signaturePathByMenuItem(item);
                const collection = tab.slug === "culture-heritage" ? collectionByName(item) : undefined;
                const theme = tab.slug === "explore" && group.section === "themes" ? themeByName(item) : undefined;
                const tierSlug = tab.slug === "explore" && group.section === "classification" ? (["gold", "platinum", "diamond"] as const).find(t => item.toLowerCase().startsWith(t)) : undefined;
                const region = tab.slug === "explore" && group.section === "regions" ? regionByMenuItem(item) : undefined;
                const tp = tab.slug === "explore" && group.section === "top-picks" ? sectionByMenuItem(item) : undefined;
                const ttd = tab.slug === "things-to-do" ? ttdByTitle(item) : undefined;
                if (item === "Birding & Photography Hotspots") return <li key={item}><Button asChild variant="category"><Link to="/birding-hotspots" onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (item === "Bird Directory") return <li key={item}><Button asChild variant="category"><Link to="/birds" onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (item === "Where Nature Breathes" || item === "Guardians of Nature") return <li key={item}><Button asChild variant="category"><Link to={item === "Where Nature Breathes" ? "/where-nature-breathes" : "/guardians-of-nature"} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (item === "The Roofs of The Gambia") return <li key={item}><Button asChild variant="category"><Link to="/wonders/roofs-of-the-gambia" onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (item === "A Nation of Hidden Islands") return <li key={item}><Button asChild variant="category"><Link to="/wonders/hidden-islands" search={{ q: "", interest: "All", page: 1, videoQ: "" }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (item === "Where Nature Knows No Borders") return <li key={item}><Button asChild variant="category"><Link to="/sites/$siteId" params={{ siteId: "NATAA-ID-D015" }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (signaturePath) return <li key={item}><Button asChild variant="category"><Link to={signaturePath} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                if (tab.slug === "experience") {
                  const pos = group.items.indexOf(item);
                  const code = index === 0 ? expCollections[pos]?.code : undefined;
                  const regen = index === 1 ? regenerative[pos] : undefined;
                  if (code) return <li key={item}><Button asChild variant="category"><Link to="/experience/traditional/$collection" params={{ collection: code.toLowerCase() }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                  if (regen) return <li key={item}><Button asChild variant="category"><Link to="/experience/regenerative/$category" params={{ category: regen.slug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                  if (index === 2) return <li key={item}><Button asChild variant="category"><Link to="/experience/smiling-coast" {...(item.startsWith("A Year") ? { hash: "calendar" } : {})} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "stories") {
                  const t = storyMenuTarget(item);
                  if (t) return <li key={item}><Button asChild variant="category"><Link to="/stories/$section" params={{ section: t.slug }} {...(t.hash ? { hash: t.hash } : {})} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "beyond") {
                  const t = beyondMenuTarget(index, item);
                  if (t) return <li key={item}><Button asChild variant="category"><Link to="/beyond/$collection" params={{ collection: t.slug }} {...(t.hash ? { hash: t.hash } : {})} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (ttd) {
                  return <li key={item}><Button asChild variant="category"><Link to="/things-to-do/$collection" params={{ collection: ttd.slug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "visit" && index === 6) {
                  return <li key={item}><Button asChild variant="category"><Link to="/challenge" onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "visit" && index === 7) {
                  const anchors = ["", "friday", "dining", "ramadan", "plan"];
                  const hash = anchors[group.items.indexOf(item)];
                  return <li key={item}><Button asChild variant="category"><Link to="/halal-travel" {...(hash ? { hash } : {})} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "visit" && index === 8) {
                  const hash = ["why", "live", "invest", "health", "move"][group.items.indexOf(item)];
                  return <li key={item}><Button asChild variant="category"><Link to="/retire-in-the-gambia" {...(hash ? { hash } : {})} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "visit" && index === 9) {
                  const hash = ["together", "explore", "churches", "trails", "encounter"][group.items.indexOf(item)];
                  return <li key={item}><Button asChild variant="category"><Link to="/christian-heritage" {...(hash ? { hash } : {})} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "visit" && item !== "My Trip Planner") {
                  return <li key={item}><Button asChild variant="category"><Link to="/visit" hash={`s${index + 1}`} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (item === "My Trip Planner") {
                  return <li key={item}><Button asChild variant="category"><Link to="/trip-planner" onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "explore" && group.section === "map") {
                  return <li key={item}><Button asChild variant="category"><Link to="/map" onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tp) {
                  return <li key={item}><Button asChild variant="category"><Link to="/top-picks" search={{ section: tp.slug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (region) {
                  return <li key={item}><Button asChild variant="category"><Link to="/regions/$region" params={{ region: region.slug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tab.slug === "explore" && group.section === "classification" && item === "Full Numbered List") {
                  return <li key={item} className="menu-category-feature"><Button asChild variant="category"><Link to="/classification/list" onClick={onClose}><span><ListOrdered aria-hidden="true" />{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (tierSlug) {
                  return <li key={item}><Button asChild variant="category"><Link to="/classification/$tier" params={{ tier: tierSlug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (theme) {
                  return <li key={item}><Button asChild variant="category"><Link to="/themes/$theme" params={{ theme: theme.slug }} onClick={onClose}><span>{item}</span><ArrowUpRight /></Link></Button></li>;
                }
                if (collection) {
                  return <li key={item}><Button asChild variant="category"><Link to="/culture-heritage/$collection" params={{ collection: collection.slug }} onClick={onClose} className="menu-icon-link">{(() => { const Icon = cultureIcons[collection.slug] ?? Landmark; return <Icon className="menu-big-icon" aria-hidden="true" />; })()}<span>{item}</span></Link></Button></li>;
                }
                return <li key={item}><Button variant="category" aria-pressed={selected === item} onClick={() => setSelected(item)}>
                  <span>{item}</span>{selected === item ? <Check /> : <ArrowUpRight />}
                </Button></li>;
              })}
            </ul>
          </article>
        ))}
      </div>}
      <div className="menu-bottom-line">
        <p role="status">{selected ? <><strong>{selected}</strong><span> — Content coming soon</span></> : "Come. Experience. Belong."}</p>
        <span className="menu-draft-label">Preview collection</span>
      </div>
    </section>
  );
}