import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ImageCredits } from "@/components/ImageCredits";
import { homeVisuals } from "@/lib/home-visuals";

const tiles = [
  { id: "food", title: "Gambia Food", subtitle: "Taste the Smiling Coast", visual: homeVisuals.food, to: "/themes/$theme", params: { theme: "food-gastronomy" } },
  { id: "culture", title: "Living Culture", subtitle: "Traditional wedding clothing", visual: homeVisuals.wedding, to: "/culture-heritage/$collection", params: { collection: "intangible" } },
  { id: "beach", title: "Sanyang Beach", subtitle: "Atlantic sunsets", visual: homeVisuals.sanyang, to: "/discover/$slug", params: { slug: "sanyang" } },
  { id: "festivals", title: "Festivals & Masquerades", subtitle: "Kankurang · Ximba · Banjul", visual: homeVisuals.festivals, to: "/experience/smiling-coast" },
  { id: "nature", title: "River & Forest", subtitle: "Marakissa · Canoe journeys", visual: homeVisuals.canoe, to: "/discover/$slug", params: { slug: "marakissa" } },
  { id: "birds", title: "Birdlife", subtitle: "Wild encounters", visual: homeVisuals.birdlife, to: "/things-to-do/$collection", params: { collection: "birdwatching" } },
  { id: "crafts", title: "Made in The Gambia", subtitle: "Crafts & artisan traditions", visual: homeVisuals.crafts, to: "/culture-heritage/$collection", params: { collection: "craft" } },
  { id: "music", title: "Music & Dance", subtitle: "Kora stories · Living rhythms", visual: homeVisuals.music, to: "/culture-heritage/$collection", params: { collection: "music" } },
] as const;

export function HomeExperienceCollage() {
  return (
    <section className="experience-collage" aria-labelledby="experience-collage-title">
      <header className="experience-collage-head">
        <p className="section-kicker">One coast. A thousand feelings.</p>
        <h2 id="experience-collage-title">Experience the <em>Smiling Coast</em></h2>
        <p>Step into the colour, flavour and living spirit of The Gambia.</p>
      </header>
      <div className="experience-mosaic">
        {tiles.map(tile => (
          <Link key={tile.id} to={tile.to} {...("params" in tile ? { params: tile.params } : {})} className={`experience-tile experience-tile-${tile.id}`}>
            <img src={tile.visual.url} alt={tile.visual.alt} loading="lazy" width={800} height={1000} />
            <span className="experience-tile-shade" />
            <span className="experience-tile-copy">
              <span>{tile.subtitle}</span>
              <strong>{tile.title}</strong>
            </span>
            <span className="experience-tile-arrow" aria-hidden="true"><ArrowUpRight /></span>
          </Link>
        ))}
      </div>
      <p className="experience-collage-note">Select a photograph to discover that side of The Gambia.</p>
      <ImageCredits entries={tiles.map(tile => ({
        label: tile.title,
        credit: tile.visual.credit,
        ...("source" in tile.visual && tile.visual.source ? { source: tile.visual.source } : {}),
        ...("licenseUrl" in tile.visual && tile.visual.licenseUrl ? { licenseUrl: tile.visual.licenseUrl } : {}),
      }))} />
    </section>
  );
}
