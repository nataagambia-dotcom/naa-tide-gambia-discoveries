import arch22 from "@/assets/home/arch22-enhanced.webp.asset.json";
import food from "@/assets/home/gambian-food.webp.asset.json";
import wedding from "@/assets/home/traditional-wedding.webp.asset.json";
import festivals from "@/assets/home/gambian-festivals.webp.asset.json";
import canoe from "@/assets/home/marakissa-canoe.webp.asset.json";
import sanyang from "@/assets/home/sanyang-enhanced.webp.asset.json";
import birdlife from "@/assets/home/gambian-birdlife.webp.asset.json";
import crafts from "@/assets/home/gambian-crafts.webp.asset.json";
import music from "@/assets/home/gambian-music.webp.asset.json";

export type HomeVisual = {
  url: string;
  alt: string;
  credit: string;
  source?: string;
  licenseUrl?: string;
};

const generated = "AI-assisted editorial illustration; the scene is illustrative, not a documented event.";

export const homeVisuals = {
  arch22: {
    url: arch22.url,
    alt: "Arch 22 in Banjul beneath a bright blue sky",
    credit: "AI-enhanced from the original by Atamari / Wikimedia Commons (CC BY-SA 3.0)",
    source: "https://commons.wikimedia.org/wiki/File:Gambia_banjul_arch22.JPG",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  food: { url: food.url, alt: "A colourful table of Gambian dishes, grilled fish and tropical fruit", credit: generated },
  wedding: { url: wedding.url, alt: "Gambian traditional wedding clothing in rich blue and gold", credit: generated },
  festivals: { url: festivals.url, alt: "Kankurang and Ximba masquerades at a Gambian cultural celebration", credit: generated },
  canoe: { url: canoe.url, alt: "A canoe journey through a lush Gambian mangrove creek", credit: generated },
  sanyang: {
    url: sanyang.url,
    alt: "A vivid sunset over Sanyang Beach",
    credit: "AI-enhanced from the original by Frederic Baiges / Wikimedia Commons (CC BY-SA 4.0)",
    source: "https://commons.wikimedia.org/wiki/File:Sanyang_Beach.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  birdlife: { url: birdlife.url, alt: "A carmine bee-eater above a Gambian wetland", credit: generated },
  crafts: { url: crafts.url, alt: "A Gambian woodcarver at a colourful craft market", credit: generated },
  music: { url: music.url, alt: "A Gambian kora musician performing at golden hour", credit: generated },
} satisfies Record<string, HomeVisual>;

/** Stronger homepage cover art; the source calendar records remain unchanged. */
export const homeMonthVisuals: Record<number, HomeVisual> = {
  0: homeVisuals.arch22,
  2: homeVisuals.crafts,
  3: homeVisuals.food,
  5: homeVisuals.canoe,
  9: homeVisuals.birdlife,
  10: homeVisuals.wedding,
  11: homeVisuals.arch22,
};
