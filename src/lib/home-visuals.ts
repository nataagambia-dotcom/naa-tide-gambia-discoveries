import festivals from "@/assets/home/gambian-festivals.webp.asset.json";

export type HomeVisual = {
  url: string;
  alt: string;
  credit: string;
  source?: string;
  licenseUrl?: string;
};

const generated = "AI-assisted editorial illustration; the scene is illustrative, not a documented event.";

/** Authentic, credited photographs taken in The Gambia; only the festival scene still awaits a reusable HD photograph. */
export const homeVisuals = {
  arch22: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Gambia%2C_Banjul%2C_Arch_22.jpg/1920px-Gambia%2C_Banjul%2C_Arch_22.jpg", alt: "Aerial view of Arch 22 in Banjul", credit: "Photo: Hannu Sääskilahti / Wikimedia Commons (CC BY-SA 4.0)", source: "https://commons.wikimedia.org/wiki/File:Gambia,_Banjul,_Arch_22.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  food: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Lobster_for_lunch_at_Paradise_Beach_%2823924813925%29.jpg/1920px-Lobster_for_lunch_at_Paradise_Beach_%2823924813925%29.jpg", alt: "Grilled lobster lunch at Paradise Beach, The Gambia", credit: "Photo: Tjeerd Wiersma from Amsterdam, The Netherlands / Wikimedia Commons (CC BY 2.0)", source: "https://commons.wikimedia.org/wiki/File:Lobster_for_lunch_at_Paradise_Beach_(23924813925).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
  wedding: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Beautiful_women_in_Gambia%2C_dressed_for_a_wedding_%2812432857714%29.jpg/1920px-Beautiful_women_in_Gambia%2C_dressed_for_a_wedding_%2812432857714%29.jpg", alt: "A Gambian woman dressed in gold for a wedding", credit: "Photo: gisela gerson lohman-braun / Wikimedia Commons (CC BY-SA 2.0)", source: "https://commons.wikimedia.org/wiki/File:Beautiful_women_in_Gambia,_dressed_for_a_wedding_(12432857714).jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0" },
  festivals: { url: festivals.url, alt: "Kankurang and Ximba masquerades at a Gambian cultural celebration", credit: generated },
  canoe: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/1._Abca_s_creek.jpg/1920px-1._Abca_s_creek.jpg", alt: "A wooden canoe on the mangrove-lined waters of Abca’s Creek", credit: "Photo: Visit The Gambia / Wikimedia Commons (CC0)", source: "https://commons.wikimedia.org/wiki/File:1._Abca_s_creek.jpg", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en" },
  sanyang: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Sanyang_Beach.jpg/1920px-Sanyang_Beach.jpg", alt: "Sunset on Sanyang Beach", credit: "Photo: Frederic Baiges / Wikimedia Commons (CC BY-SA 4.0)", source: "https://commons.wikimedia.org/wiki/File:Sanyang_Beach.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  birdlife: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Little_Bee-eater_%28Merops_pusillus_pusillus%29%2C_Kotu_Beach%2C_Gambia.jpg/1920px-Little_Bee-eater_%28Merops_pusillus_pusillus%29%2C_Kotu_Beach%2C_Gambia.jpg", alt: "A little bee-eater at Kotu Beach", credit: "Photo: Charles J. Sharp / Wikimedia Commons (CC BY-SA 4.0)", source: "https://commons.wikimedia.org/wiki/File:Little_Bee-eater_(Merops_pusillus_pusillus),_Kotu_Beach,_Gambia.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  crafts: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Gambia_%289383651546%29.jpg/1920px-Gambia_%289383651546%29.jpg", alt: "Craft stalls at the wood market in Bakau", credit: "Photo: Wolfgang Weigelt from Berlin, Germany / Wikimedia Commons (CC BY 2.0)", source: "https://commons.wikimedia.org/wiki/File:Gambia_(9383651546).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
  music: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/GambiaMakasutu004_%2812234750383%29.jpg/1920px-GambiaMakasutu004_%2812234750383%29.jpg", alt: "Kora players performing at Makasutu", credit: "Photo: tjabeljan / Wikimedia Commons (CC BY 2.0)", source: "https://commons.wikimedia.org/wiki/File:GambiaMakasutu004_(12234750383).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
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
