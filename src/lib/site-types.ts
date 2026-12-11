import type { TourismSite } from "@/lib/tourism";

/** Asset-type pill filters from the user's Sites & Attractions design. Each type is matched by
 *  keywords in a place's name/category, or by its themes; types with no match stay hidden. */
const rules: [label: string, title: RegExp | null, theme?: string][] = [
  ["Historic Sites", /historic|fort|battery|ruin|quarter|trading|colonial|slave/i, "Heritage & Culture"],
  ["Heritage Landmarks", /arch|monument|memorial|square|house|island|obelisk|precinct/i],
  ["Museums", /museum/i],
  ["Natural Attractions", /reserve|park|forest|wetland|river|creek|lagoon|hill|beach|mangrove/i, "Nature & Wildlife"],
  ["Sacred Site", /sacred|kachikally|katchikally|folonko|kartong|shrine|pool/i, "Spiritual Journey"],
  ["UNESCO", /stone circle|kunta kinteh|wassu|kerbatch|biosphere/i],
  ["Island", /island/i],
  ["Arts & Craft", /craft|art|weav|silver|batik|studio|pottery/i, "Arts & Craft"],
  ["Market", /market|bazaar|lumo/i, "Shopping & Markets"],
  ["Nature & Wildlife", null, "Nature & Wildlife"],
  ["Mosque", /mosque/i],
  ["Church", /church|cathedral/i],
  ["Historic School", /school|college/i],
  ["Creeks", /creek/i],
  ["Rivers", /river/i],
  ["Cemetery", /cemetery|tomb|grave/i, "Cemetery Tourism"],
  ["Gardens", /garden/i],
  ["Coastal Beach", /beach/i, "Beaches & Coast"],
  ["Forest Park", /forest/i],
  ["Birding", null, "Birding"],
  ["Sports Centre", /sport|stadium|golf|club/i],
  ["Mangrove", /mangrove/i],
  ["Town Centre", /town|strip|centre|center|banjul \//i],
  ["Fishing Area", /fish/i],
  ["Reptile Farm", /reptile/i],
  ["Lagoon", /lagoon/i],
  ["Crocodile Pool", /crocodile/i],
  ["Wetland", /wetland|bolong/i, "Rivers & Wetlands"],
  ["Eco-Community Reserve", /community|eco/i, "Ecotourism"],
  ["Agritourism", /farm|bee|orchard/i, "Agritourism"],
  ["Sacred Tree", /tree|kapok|baobab|silk cotton/i],
  ["Roots", /roots|juffureh|kinteh/i],
  ["Monument", /monument|arch|memorial|obelisk/i],
  ["Historic Fort", /fort|battery/i],
  ["National Park", /national park/i],
  ["River Crossing", /ferry|crossing|bridge/i],
  ["Riverside Village", /village|wharf/i, "Village & Community"],
  ["Stone Circle", /stone circle/i],
  ["Biosphere Reserve", /biosphere/i],
  ["Hills", /hill/i],
  ["Sunset Scenic Spot", /sunset|scenic|view|point|cape/i],
  ["Mystic Cooking Pot", /pot\b|cooking/i],
  ["Coastal Community", /village|fishing|coast/i, "Beaches & Coast"],
  ["Maritime Relic", /wreck|anchor|ship|boat|maritime|wharf/i],
  ["Textile Heritage", /weav|tailor|textile|batik|tie.?dye/i],
  ["Food & Gastronomy", null, "Food & Gastronomy"],
  ["Wellness & Escape", null, "Wellness & Escape"],
];

export function siteTypes(site: Pick<TourismSite, "title" | "themes"> & { categoryLabel?: string }) {
  const text = `${site.title} ${site.categoryLabel ?? ""}`;
  return rules.filter(([, re, theme]) => (re?.test(text) ?? false) || (theme ? site.themes.includes(theme) : false)).map(([l]) => l);
}

/** The user's 73 filter labels, exactly as supplied. */
export const siteTypeLabels: string[] = ["Historic Sites", "Heritage Landmarks", "Museums", "Natural Attractions", "Sacred Site", "UNESCO", "Island", "Arts & Craft", "Historic Market", "Nature & Wildlife", "Historic Mosque", "Historic Church", "Historic School", "Creeks", "Rivers", "Historic Cemetery", "Market", "Tropical Gardens", "Coastal Beach", "Forest Park", "Recreational Centre", "Women’s Garden", "Birding", "Sports Centre", "Mosque", "Major Hub", "Mangrove", "Tomb", "Craft Market", "Town Centre", "Livestock Market", "Fishing Area", "Reptile Farm", "Sunset Scenic Spot", "Lagoon", "Crocodile Pool", "Wetland", "Eco-Community Reserve", "Agritourism", "Bee Farm", "Fish Processing Centre", "Sacred Tree", "Mystic Cooking Pot", "Coastal Community", "Roots", "Monument", "Historic Fort", "Maritime Relic", "National Park", "Textile Heritage", "Historic Weekly Market", "River Crossing", "Sunday Bazaar", "Historic Islamic Centre", "Riverside Village", "Historic Town", "Rural Lumo Market", "Niumi Heritage Village", "Sacred Groves", "Memorial Obelisk", "Craft Studio Janjanbureh", "Stone Circle", "Historic Baobab Plaza", "Riverside Market", "Border Village", "Ancient Islamic Manuscript", "Trading Post", "Fruit Market", "Niumi Kingdom", "UNESCO Biosphere Reserve", "Hill – National High Point", "Hill – Geographical Landmark", "Rocky Hillside – Historical Landscape", "Historic River Landing"];
const renamed: Record<string, string> = { "Historic Mosque": "Mosque", "Historic Church": "Church", "Historic Cemetery": "Cemetery", "Tropical Gardens": "Gardens", "Women’s Garden": "Gardens", "UNESCO Biosphere Reserve": "Biosphere Reserve", "Hill – National High Point": "Hills", "Hill – Geographical Landmark": "Hills", "Rocky Hillside – Historical Landscape": "Hills", "Historic Market": "Market", "Craft Market": "Market", "Livestock Market": "Market", "Riverside Market": "Market", "Fruit Market": "Market", "Sunday Bazaar": "Market", "Historic Weekly Market": "Market", "Rural Lumo Market": "Market", "Historic Baobab Plaza": "Sacred Tree", "Sacred Groves": "Forest Park", "Memorial Obelisk": "Monument", "Niumi Kingdom": "Niumi", "Niumi Heritage Village": "Niumi", "Recreational Centre": "Sports Centre", "Major Hub": "Town Centre", "Craft Studio Janjanbureh": "Arts & Craft" };
const stop = new Set(["historic", "centre", "the", "and", "area", "site"]);
/** True when a place belongs under one of the user's labels: shared rule first, else keywords from the label itself. */
export function siteHasType(site: Parameters<typeof siteTypes>[0], label: string) {
  if (site.categoryLabel === label) return true;
  const r = renamed[label] ?? label;
  if (siteTypes(site).includes(r)) return true;
  const words = r.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3 && !stop.has(w));
  const text = `${site.title} ${site.categoryLabel ?? ""}`.toLowerCase();
  return words.length > 0 && words.every(w => text.includes(w.replace(/s$/, "")));
}

export function availableTypes(sites: Parameters<typeof siteTypes>[0][]) {
  const used = new Set(sites.flatMap(siteTypes));
  return rules.map(([l]) => l).filter(l => used.has(l)).sort((a, b) => a.localeCompare(b, "en"));
}

const labelCounts = new Map<string, number>();
/** The most specific of the user's filter labels that a place matches, shown on its card. */
export function primaryType(site: Parameters<typeof siteTypes>[0], all?: Parameters<typeof siteTypes>[0][]) {
  // An owner-checked card label always wins over keyword inference.
  if (site.categoryLabel) return site.categoryLabel;
  const matches = siteTypeLabels.filter(l => siteHasType(site, l));
  if (!matches.length) return null;
  if (all) for (const l of matches) if (!labelCounts.has(l)) labelCounts.set(l, all.filter(s => siteHasType(s, l)).length);
  return matches.sort((x, y) => (labelCounts.get(x) ?? 999) - (labelCounts.get(y) ?? 999))[0];
}
