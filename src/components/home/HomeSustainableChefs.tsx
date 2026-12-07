import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { EcoLabel } from "@/components/EcoLabel";
import { ImageCredits } from "@/components/ImageCredits";
import { chefsHeroPhoto, gambiaCookbook } from "@/lib/sustainable-chefs";
import { homeVisuals } from "@/lib/home-visuals";

export function HomeSustainableChefs() {
  return <section className="hsc-home" aria-labelledby="hsc-home-title">
    <header className="hsc-home-head">
      <p className="hw-kicker">Local food · lasting benefit</p>
      <h2 id="hsc-home-title" className="font-display">Sustainable travel in The Gambia is easy</h2>
      <p>Meet the people preserving recipes, sharing skills and finding cleaner ways to bring Gambian flavour to the table.</p>
    </header>
    <nav className="hsc-home-pills" aria-label="Explore sustainable food stories">
      <Link to="/gambian-chefs-cooking-sustainably" hash="ida-cham-njai">Local &amp; seasonal food</Link>
      <Link to="/gambian-chefs-cooking-sustainably" hash="cookbook">Clean cooking</Link>
      <Link to="/gambian-chefs-cooking-sustainably" hash="baboucar-saho">Skills &amp; food heritage</Link>
    </nav>
    <div className="hsc-home-grid">
      <Link to="/gambian-chefs-cooking-sustainably" className="hsc-home-card">
        <div className="hsc-home-media"><img src={chefsHeroPhoto.url} alt={chefsHeroPhoto.alt} loading="lazy" /><EcoLabel>Local &amp; seasonal</EcoLabel></div>
        <div><small>People &amp; food</small><h3>Gambian chefs cooking sustainably</h3><p>Five stories of home cooking, culinary leadership, youth opportunity, clean energy and national pride.</p><span>Meet the chefs <ArrowRight aria-hidden /></span></div>
      </Link>
      <Link to="/gambian-chefs-cooking-sustainably" hash="cookbook" className="hsc-home-card">
        <div className="hsc-home-media"><img src={gambiaCookbook.photo.url} alt={gambiaCookbook.photo.alt} loading="lazy" /><EcoLabel>Clean cooking</EcoLabel></div>
        <div><small>Official cookbook</small><h3>Traditional dishes, a cleaner kitchen</h3><p>Explore the Mbolo Association cookbook and its locally tested electric-cooking recipes.</p><span>Find the cookbook <ArrowRight aria-hidden /></span></div>
      </Link>
      <Link to="/plant-based-gastronomy" className="hsc-home-card">
        <div className="hsc-home-media"><img src={homeVisuals.food.url} alt={homeVisuals.food.alt} loading="lazy" /><EcoLabel>Plant-forward heritage</EcoLabel></div>
        <div><small>Taste</small><h3>Plant-based, the Gambian way</h3><p>Discover ancestral grains, groundnut stews, tropical produce and practical dining guidance.</p><span>Explore plant-based food <ArrowRight aria-hidden /></span></div>
      </Link>
    </div>
    <ImageCredits entries={[
      { label: chefsHeroPhoto.alt, credit: chefsHeroPhoto.credit, source: chefsHeroPhoto.source },
      { label: gambiaCookbook.photo.alt, credit: gambiaCookbook.photo.credit, source: gambiaCookbook.photo.source },
      { label: homeVisuals.food.alt, credit: homeVisuals.food.credit },
    ]} />
  </section>;
}
