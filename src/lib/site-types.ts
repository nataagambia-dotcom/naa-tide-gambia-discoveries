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
  ["Food & Gastronomy", null, "Food & Gastronomy"],
  ["Wellness & Escape", null, "Wellness & Escape"],
];

export function siteTypes(site: Pick<TourismSite, "title" | "themes"> & { categoryLabel?: string }) {
  const text = `${site.title} ${site.categoryLabel ?? ""}`;
  return rules.filter(([, re, theme]) => (re?.test(text) ?? false) || (theme ? site.themes.includes(theme) : false)).map(([l]) => l);
}

export function availableTypes(sites: Parameters<typeof siteTypes>[0][]) {
  const used = new Set(sites.flatMap(siteTypes));
  return rules.map(([l]) => l).filter(l => used.has(l)).sort((a, b) => a.localeCompare(b, "en"));
}
