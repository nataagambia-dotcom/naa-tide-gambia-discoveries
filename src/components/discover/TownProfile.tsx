import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Landmark, Sparkles, Compass, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { townThemes, type Town } from "@/lib/discover";
import { mapPlaces } from "@/lib/tourism-map";
import { anchorId } from "@/lib/beyond";
import { CategoryLabel } from "@/components/tourism/CardLabels";

const typeOf = new Map(mapPlaces.map(p => [p.site.key, p.type]));

/** Full-page profile of a town (or region) from the homepage Discover map. */
export function TownProfile({ town }: { town: Town }) {
  const themes = useMemo(() => townThemes(town), [town]);
  const [theme, setTheme] = useState("");
  const [tier, setTier] = useState("");
  const [tab, setTab] = useState<"sites" | "experiences">("sites");
  const keys = themes.find(t => t.slug === theme)?.keys;
  const sites = town.sites.filter(s => (!keys || keys.has(s.key)) && (!tier || s.classification === tier));
  return <article className="dg-page">
    <div className="flag-band h-1.5" aria-hidden />
    <Link to="/" hash="discover-gambia" className="dg-back"><ArrowLeft className="size-4" aria-hidden />Back to the map</Link>
    <header className="dg-head">
      <p className="dg-kicker">{town.region}</p>
      <h1>{town.name}</h1>
      <p className="dg-stats"><Landmark aria-hidden />{town.sites.length} tourism sites · <Sparkles aria-hidden />{town.experiences.length + town.beyond.length} experiences & journeys</p>
    </header>
    <div className="dg-story">
      {town.story.map(({ photo: p, site }) => <figure key={p.url} className="dg-photo">
        <img src={p.url} alt={p.alt} loading="lazy" referrerPolicy="no-referrer" />
        <figcaption>{p.credit}</figcaption>
        <p className="dg-text"><b>{site.title}.</b> {site.description}</p>
      </figure>)}
    </div>
    <div className="dg-tabs" role="tablist">
      <Button variant="ghost" role="tab" aria-selected={tab === "sites"} onClick={() => setTab("sites")}>Sites ({town.sites.length})</Button>
      <Button variant="ghost" role="tab" aria-selected={tab === "experiences"} onClick={() => setTab("experiences")}>Experiences ({town.experiences.length + town.beyond.length})</Button>
    </div>
    {tab === "sites" ? <>
      <div className="dg-filters">
        <label>Theme<select value={theme} onChange={e => setTheme(e.target.value)}><option value="">All themes</option>{themes.map(t => <option key={t.slug} value={t.slug}>{t.name} ({t.keys.size})</option>)}</select></label>
        <label>Classification<select value={tier} onChange={e => setTier(e.target.value)}><option value="">All</option><option>Diamond</option><option>Platinum</option><option>Gold</option></select></label>
      </div>
      <div className="dg-grid">{sites.map(s => <RibbonCard key={s.key} site={s} type={typeOf.get(s.key) ?? ""} />)}</div>
      {sites.length === 0 && <p className="text-muted-foreground">No sites match these filters.</p>}
    </> : <ul className="dg-exp">
      {town.experiences.map(e => <li key={e.id}><Link to="/experience/$id" params={{ id: e.id }}><Sparkles aria-hidden /><CategoryLabel label="Living Culture" /><b>{e.title}</b><span>{e.subtitle}</span></Link></li>)}
      {town.beyond.map(({ item, collection }) => <li key={item.id}><Link to="/beyond/$collection" params={{ collection }} hash={anchorId(item.title)}><Compass aria-hidden /><b>{item.title}</b><span>Gambia Beyond</span></Link></li>)}
      {town.experiences.length + town.beyond.length === 0 && <li className="text-muted-foreground">Experiences for this town are coming soon.</li>}
    </ul>}
  </article>;
}
