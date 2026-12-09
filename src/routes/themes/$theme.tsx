import { CardLabels } from "@/components/tourism/CardLabels";
import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SeeMore } from "@/components/SeeMore";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { NatureCollectionLinks } from "@/components/nature/NatureCollectionLinks";
import { EcoLabel } from "@/components/EcoLabel";
import { allThemes, categorySites, findTheme, foodGuide, themeLook, type ThemeCategory, type ThemePhoto } from "@/lib/themes";

export const Route = createFileRoute("/themes/$theme")({
  head: ({ params }) => {
    const theme = findTheme(params.theme);
    const title = theme ? `${theme.name} | NaTAA Gambia` : "Theme | NaTAA Gambia";
    const img = theme?.photo?.url;
    return { meta: [{ title }, { name: "description", content: theme?.description ?? "" }, { property: "og:title", content: title }, { property: "og:description", content: theme?.intro ?? "" },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      ...(img?.startsWith("https://") ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : [])] };
  },
  component: ThemePage,
});

function Credit({ photo }: { photo: ThemePhoto | null }) {
  return <figcaption className="theme-photo-credit">{photo ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : "Photo coming soon"}</figcaption>;
}

function CategoryBlock({ category, id }: { category: ThemeCategory; id: string }) {
  const sites = categorySites(category);
  const [all, setAll] = useState(false);
  const shown = all ? sites : sites.slice(0, 8);
  return <section id={id} className="theme-category">
    <div className="theme-category-head"><h2>{category.name}</h2><span>{sites.length} places</span></div>
    <div className="theme-site-grid">{shown.map(site => <Link key={site.key} to="/sites/$siteId" params={{ siteId: site.key }} className="theme-site">
      <div className="theme-site-media"><SitePhoto title={site.title} creditLinked={false} {...(site.photos[0] ? { photo: site.photos[0] } : {})} /><CardLabels label={category.name} site={site} /></div>
      <strong>{site.title}</strong><small>{site.locality ?? site.region}</small>
    </Link>)}</div>
    {sites.length > 8 && !all && <SeeMore shown={shown.length} total={sites.length} onMore={() => setAll(true)} />}
  </section>;
}

function FoodGuide() {
  return <>
    <div className="diet-filters"><span>Dietary filters</span><Link to="/halal-gastronomy" className="ttd-filter">Halal</Link><Link to="/plant-based-gastronomy" className="ttd-filter">Vegan &amp; Plant-Based</Link></div>
    <Link to="/gambian-chefs-cooking-sustainably" className="food-chefs-link"><EcoLabel>Food, culture &amp; community</EcoLabel><span><strong>Gambian chefs cooking sustainably</strong><small>Meet the people preserving recipes, creating opportunity and testing cleaner ways to cook.</small></span><ArrowRight aria-hidden /></Link>
    <nav className="theme-jump" aria-label="Food sections">{foodGuide.sections.map(s => <a key={s.id} href={`#food-${s.id}`}>{s.title} ({s.items.length})</a>)}<a href="#food-culture">Eating together</a></nav>
    {foodGuide.sections.map(section => <section key={section.id} id={`food-${section.id}`} className="theme-category">
      <div className="theme-category-head"><h2>{section.title}</h2><span>{section.items.length} foods</span></div>
      <p className="theme-category-intro">{section.intro}</p>
      <div className="food-grid">{section.items.map(item => <article key={`${section.id}-${item.id}`} className="food-card">
        <figure>{item.photo && <img src={item.photo.url} alt={item.photo.alt} loading="lazy" width={900} height={600} />}<Credit photo={item.photo} /><CardLabels label={section.title} /></figure>
        <div className="food-body"><p className="food-id">{item.id}</p><h3>{item.title}</h3><p>{item.description}</p>
          {item.details.map(d => <div key={d.label} className="food-detail"><h4>{d.label}</h4><p>{d.text}</p></div>)}
        </div>
      </article>)}</div>
    </section>)}
    <section id="food-culture" className="theme-category food-culture"><h2>{foodGuide.culture.title}</h2>{foodGuide.culture.paragraphs.map(p => <p key={p}>{p}</p>)}</section>
    <section className="theme-category"><h2 className="text-lg font-bold">Sources &amp; further reading</h2><ul className="source-list">{foodGuide.sources.map(s => <li key={s}>{s}</li>)}</ul></section>
  </>;
}

function ThemePage() {
  const { theme: slug } = Route.useParams();
  const theme = findTheme(slug);
  if (!theme) throw notFound();
  const { icon: Icon, color } = themeLook(theme);
  const filled = theme.categories.filter(c => categorySites(c).length > 0);
  const soon = theme.categories.filter(c => categorySites(c).length === 0);
  const next = allThemes[theme.num % allThemes.length];
  return <div className="min-h-screen bg-background" style={{ "--theme": color } as React.CSSProperties}><SiteHeader />
    <header className="theme-hero">
      {theme.photo && <img src={theme.photo.url} alt={theme.photo.alt} width={1600} height={900} />}
      <div className="theme-hero-text"><Link to="/themes" className="theme-back"><ArrowLeft />All 27 themes</Link>
        <span className="theme-icon theme-icon--big"><Icon aria-hidden="true" /></span>
        <p className="theme-hero-num">Theme {String(theme.num).padStart(2, "0")}</p><h1>{theme.name}</h1><p className="theme-hero-intro">{theme.intro}</p></div>
      <Credit photo={theme.photo} />
    </header>
    <main className="tourism-main">
      <p className="directory-copy">{theme.description}</p>
      {theme.slug === "birding" ? <Link to="/birding-hotspots" className="bird-directory-link"><div><h2>Birding &amp; Photography Hotspots</h2><p>Explore 51 landscapes by region and habitat, with Google Maps locations and directions.</p></div><span>Find your next frame <ArrowRight aria-hidden="true" /></span></Link> : null}
      {theme.slug === "birding" ? <Link to="/birds" className="bird-directory-link"><EcoLabel>Birdlife &amp; conservation</EcoLabel><div><h2>A Birder’s Paradise</h2><p>Explore the complete 699-entry regional bird reference directory, identification groups and occurrence notes.</p></div><span>Open Bird Directory <ArrowRight aria-hidden="true" /></span></Link> : null}
      {theme.slug === "nature-wildlife" ? <NatureCollectionLinks /> : null}
      {theme.slug === "food-gastronomy" ? <FoodGuide /> : null}
      {theme.slug === "religious-spiritual-travel" ? <div className="diet-filters"><span>Spiritual journeys</span><Link to="/christian-heritage" className="ttd-filter">Christian Heritage &amp; Churches</Link><Link to="/halal-travel" className="ttd-filter">Halal Travel</Link></div> : null}
      {filled.length > 0 && <nav className="theme-jump" aria-label="Categories">{filled.map(c => <a key={c.code} href={`#cat-${c.code}`}>{c.name}</a>)}</nav>}
      {filled.map(c => <CategoryBlock key={c.code} category={c} id={`cat-${c.code}`} />)}
      {soon.length > 0 && <section className="theme-category"><h2 className="theme-soon-title">More in this theme — coming soon</h2><div className="theme-soon">{soon.map(c => <span key={c.code}>{c.name}</span>)}</div></section>}
      {next && <Link to="/themes/$theme" params={{ theme: next.slug }} className="theme-next">Next theme: <strong>{next.name}</strong><ArrowRight /></Link>}
      <p className="collection-signoff">Come. Experience. Belong.</p>
    </main></div>;
}
