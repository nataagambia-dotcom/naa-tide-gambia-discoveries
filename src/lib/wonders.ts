import { signatureCollections } from "@/lib/signature-heritage";
import { islandHero } from "@/lib/islands";
import { findSite } from "@/lib/tourism";

/** Credited photographs taken in The Gambia; collection covers are representative, not portraits of one named place. */
const covers = {
  river: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/RiverGambia_Janjanbureh_20190122_Upstream.jpg/1920px-RiverGambia_Janjanbureh_20190122_Upstream.jpg", alt: "The River Gambia upstream of Janjanbureh Island", credit: "Photo: Wmtribe2015 / Wikimedia Commons (CC BY-SA 4.0)", source: "https://commons.wikimedia.org/wiki/File:RiverGambia_Janjanbureh_20190122_Upstream.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  baobab: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Baobab_Tree_...Gambia_%2833084662282%29.jpg/1920px-Baobab_Tree_...Gambia_%2833084662282%29.jpg", alt: "A baobab tree beside a road in The Gambia", credit: "Photo: peterichman from York, Yorkshire / Wikimedia Commons (CC BY 2.0) · Representative Gambian baobab", source: "https://commons.wikimedia.org/wiki/File:Baobab_Tree_...Gambia_(33084662282).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
  stones: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Wassu_stone_circle.jpg/1920px-Wassu_stone_circle.jpg", alt: "A stone circle at Wassu", credit: "Photo: Ikiwaner / Wikimedia Commons (CC BY-SA 3.0)", source: "https://commons.wikimedia.org/wiki/File:Wassu_stone_circle.jpg", licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/" },
  mangroves: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/The_Gambia_%28Unsplash%29.jpg/1920px-The_Gambia_%28Unsplash%29.jpg", alt: "Aerial view of mangrove channels in The Gambia", credit: "Photo: Dan Roizer danny159 / Wikimedia Commons (CC0) · Representative Gambian mangroves", source: "https://commons.wikimedia.org/wiki/File:The_Gambia_(Unsplash).jpg", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en" },
  hills: { url: "https://upload.wikimedia.org/wikipedia/commons/5/58/SudanRegionGambia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", alt: "Dry savanna landscape in northern Gambia", credit: "Photo: Radosław Botev / Wikimedia Commons (Public domain) · Representative Gambian landscape", source: "https://commons.wikimedia.org/wiki/File:SudanRegionGambia.jpg" },
};

export const riverWonderSite = findSite("NATAA-ID-D014");
export const niumiWonderSite = findSite("NATAA-ID-D015");
export const roofWonderSite = findSite("NATAA-ID-D016");
export const wondersHeroPhoto = covers.river;

export const wonders = [
  {
    id: "river", title: "The River That Named a Nation",
    subtitle: "Discover the Majestic River Gambia.",
    description: "A river that shaped a nation, sustained civilisations and continues to connect people, nature, history and culture.",
    photo: wondersHeroPhoto, label: "Rivers & Wetlands", theme: "river",
    siteKey: "NATAA-ID-D014", path: "/sites/$siteId" as const,
  },
  ...signatureCollections.map(collection => ({
    id: collection.slug, title: collection.title,
    subtitle: collection.theme === "stone" ? "The Megalithic Wonders of The Gambia." : "Discover the Majestic Baobabs of The Gambia.",
    description: collection.theme === "stone"
      ? "Journey through centuries of history and uncover the mysteries of an extraordinary archaeological landscape."
      : "Meet nature's living giants and discover the timeless stories rooted beneath their branches.",
    photo: collection.theme === "tree"
      ? covers.baobab
      : covers.stones,
    label: collection.theme === "tree" ? "Nature & Wildlife" : "Heritage & Culture",
    theme: collection.theme, path: collection.path,
  })),
  {
    id: "niumi-biosphere", title: "Where Nature Knows No Borders",
    subtitle: "Discover the Niumi Biosphere Reserve.",
    description: "Explore The Gambia’s first UNESCO Biosphere Reserve, where mangroves, wildlife, heritage and living communities meet across borders.",
    photo: covers.mangroves,
    label: "Biosphere Reserve", theme: "river",
    siteKey: "NATAA-ID-D015", path: "/sites/$siteId" as const,
  },
  {
    id: "roofs", title: "The Roofs of The Gambia",
    subtitle: "Low hills. Big skies. Extraordinary stories.",
    description: "Meet Sare Firasu and the eastern hills, and discover how modern surveying changed our understanding of a remarkably low-lying nation.",
    photo: covers.hills,
    label: "Hills & Geographical Landmarks", theme: "hill",
    path: "/wonders/roofs-of-the-gambia" as const,
  },
  {
    id: "hidden-islands", title: "A Nation of Hidden Islands",
    subtitle: "Discover the extraordinary islands of The Gambia.",
    description: "Follow the waters from Atlantic sanctuaries to historic river settlements. Your country. Your islands. Your next adventure.",
    photo: islandHero, label: "Islands", theme: "river",
    path: "/wonders/hidden-islands" as const,
  },
];

export const riverSignificance = [
  { title: "National identity", text: "The country takes its name from the river." },
  { title: "Natural heritage", text: "Mangroves, wetlands, islands, wildlife and remarkable riverside landscapes." },
  { title: "Historical significance", text: "Ancient settlements, trade, colonial encounters and the transatlantic slave trade." },
  { title: "Living culture", text: "Fishing communities, traditional livelihoods and riverside settlements." },
  { title: "Tourism experiences", text: "River cruises, canoeing, birdwatching, sport fishing and sunset excursions." },
  { title: "Geographical significance", text: "It connects the country from the Atlantic coast to its eastern frontier." },
];
