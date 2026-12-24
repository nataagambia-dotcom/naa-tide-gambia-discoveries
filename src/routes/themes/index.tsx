import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { allThemes, foodCount, themeLook, themeSiteCount } from "@/lib/themes";

export const Route = createFileRoute("/themes/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Explore by Theme — 27 Ways to Travel | NaTAA Gambia" },
    { name: "description", content: "27 travel themes across The Gambia: heritage, beaches, birding, rivers, food, crafts, adventure, wellness and more." },
    { property: "og:title", content: "Explore by Theme — NaTAA Gambia" },
    { property: "og:description", content: "27 ways to discover The Gambia. Come. Experience. Belong." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ThemesLanding,
});

function ThemesLanding() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">02 / Explore The Gambia</p>
      <div className="directory-title-row"><div><h1>Explore by Theme</h1><p className="directory-lede">Choose how you want to experience The Gambia.</p></div><div className="collection-count"><strong>{allThemes.length}</strong><span>travel themes</span></div></div>
    </div>
    <div className="theme-grid">{allThemes.map(theme => {
      const { icon: Icon, color } = themeLook(theme);
      const count = theme.slug === "food-gastronomy" ? foodCount : themeSiteCount(theme);
      return <article key={theme.slug} className="theme-card" style={{ "--theme": color } as React.CSSProperties}>
        <Link to="/themes/$theme" params={{ theme: theme.slug }} className="theme-card-link" aria-label={`Explore ${theme.name}`}>
          <figure>{theme.photo && <img src={theme.photo.url} alt={theme.photo.alt} loading="lazy" width={900} height={600} />}<span className="theme-num" aria-hidden="true">{String(theme.num).padStart(2, "0")} / 27</span></figure>
          <div className="theme-card-body"><span className="theme-icon"><Icon strokeWidth={1.6} aria-hidden="true" /></span><div className="theme-card-heading"><h2>{theme.name}</h2></div><p>{theme.intro}</p><span className="theme-count"><span>{count > 0 ? `${count} ${theme.slug === "food-gastronomy" ? "foods & places" : "places"}` : "Experiences coming soon"}</span><ArrowRight aria-hidden="true" /></span></div>
        </Link>
        <p className="theme-credit">{theme.photo?.credit ?? "Photo coming soon"}</p>
      </article>;
    })}</div>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
