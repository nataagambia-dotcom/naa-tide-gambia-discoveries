import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Landmark, Sparkles, Compass, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { townThemes, type Town } from "@/lib/discover";
import { mapPlaces } from "@/lib/tourism-map";
import { anchorId } from "@/lib/beyond";
import { CategoryLabel } from "@/components/tourism/CardLabels";

const typeOf = new Map(mapPlaces.map(place => [place.site.key, place.type]));

/** Full-page profile showing only the selected town and its immediate surroundings. */
export function TownProfile({ town }: { town: Town }) {
  const themes = useMemo(() => townThemes(town), [town]);
  const [theme, setTheme] = useState("");
  const [tier, setTier] = useState("");
  const [tab, setTab] = useState<"sites" | "experiences">(town.sites.length === 0 ? "experiences" : "sites");
  const keys = themes.find(item => item.slug === theme)?.keys;
  const sites = town.sites.filter(site => (!keys || keys.has(site.key)) && (!tier || site.classification === tier));
  const experienceCount = town.experiences.length + town.beyond.length;

  return <article className="dg-page">
    <div className="flag-band h-1.5" aria-hidden />
    <Link to="/" hash="discover-gambia" className="dg-back"><ArrowLeft className="size-4" aria-hidden />Back to the map</Link>
    <header className="dg-head">
      <p className="dg-kicker">{town.region}</p>
      <h1>{town.name}</h1>
      <p className="dg-town-intro">Discover places in {town.name} and its immediate surroundings, then filter by the experiences that interest you.</p>
      <p className="dg-stats"><Landmark aria-hidden />{town.sites.length} tourism sites · <Sparkles aria-hidden />{experienceCount} experiences & journeys</p>
    </header>
    <div className="dg-story">
      {town.story.map(({ photo, site }) => <figure key={photo.url} className="dg-photo">
        <img src={photo.url} alt={photo.alt} loading="lazy" referrerPolicy="no-referrer" />
        <figcaption>{photo.credit}</figcaption>
        <p className="dg-text"><b>{site.title}.</b> {site.description}</p>
      </figure>)}
    </div>
    <div className="dg-tabs" role="tablist" aria-label={`Explore ${town.name}`}>
      <Button variant="ghost" role="tab" aria-selected={tab === "sites"} onClick={() => setTab("sites")}>Places to visit ({town.sites.length})</Button>
      <Button variant="ghost" role="tab" aria-selected={tab === "experiences"} onClick={() => setTab("experiences")}>Experiences ({experienceCount})</Button>
    </div>
    {tab === "sites" ? <>
      <div className="dg-site-toolbar">
        <div className="dg-theme-filters" aria-label="Filter places by theme">
          <button type="button" aria-pressed={!theme} onClick={() => setTheme("")}>All places <span>{town.sites.length}</span></button>
          {themes.map(item => <button type="button" key={item.slug} aria-pressed={theme === item.slug} onClick={() => setTheme(theme === item.slug ? "" : item.slug)}>{item.name} <span>{item.keys.size}</span></button>)}
        </div>
        <label className="dg-tier-filter">Classification<select value={tier} onChange={event => setTier(event.target.value)}><option value="">All classifications</option><option>Diamond</option><option>Platinum</option><option>Gold</option></select></label>
      </div>
      <p className="dg-filter-results" role="status">Showing {sites.length} of {town.sites.length} places</p>
      <div className="dg-grid">{sites.map(site => <RibbonCard key={site.key} site={site} type={typeOf.get(site.key) ?? ""} />)}</div>
      {sites.length === 0 && <p className="dg-empty-filter">{town.sites.length === 0 ? `No registered tourism sites in ${town.name} yet — see its experiences and stories.` : "No places match these filters. Choose another theme or clear the classification filter."}</p>}
    </> : <ul className="dg-exp">
      {town.experiences.map(experience => <li key={experience.id}><Link to="/experience/$id" params={{ id: experience.id }}><Sparkles aria-hidden /><CategoryLabel label="Living Culture" /><b>{experience.title}</b><span>{experience.subtitle}</span></Link></li>)}
      {town.beyond.map(({ item, collection }) => <li key={item.id}><Link to="/beyond/$collection" params={{ collection }} hash={anchorId(item.title)}><Compass aria-hidden /><b>{item.title}</b><span>Gambia Beyond</span></Link></li>)}
      {experienceCount === 0 && <li className="text-muted-foreground">Experiences for this town are coming soon.</li>}
    </ul>}
  </article>;
}
