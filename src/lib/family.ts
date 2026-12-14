import { collectionPhoto, experiencePhoto, experienceRecord, guideRecord, sitePhoto, siteRecord, type ActivityPageDefinition } from "@/lib/activity-discovery";

const fam = "family-friendly-activities";

export const familyPage: ActivityPageDefinition = {
  basePath: "/things-to-do/family",
  title: "Family Activities",
  lead: "Make memories together — discover playful adventures, nature and cultural experiences for the whole family.",
  bandTitle: "Explore other family activities",
  variant: "family",
  showAllTab: true,
  recordsOnly: true,
  groups: [
    { id: "family-days-out", name: "Family Days Out", description: "Discover family days out in The Gambia.", cover: sitePhoto("NATAA-ID-G013"), records: [
      ...guideRecord(fam, "Family-Friendly Coastal Day"), ...guideRecord("beaches-and-coastal-leisure", "Beach Picnic Experience"),
      ...siteRecord("NATAA-ID-G013", ["Parks & Gardens"]), ...siteRecord("NATAA-ID-G064", ["Family Outings"]) ] },
    { id: "kids-activities", name: "Kids’ Activities", description: "Discover kids’ activities in The Gambia.", cover: experiencePhoto("NATAA-EXP112"), records: [
      ...experienceRecord("NATAA-EXP112", ["Games"]), ...guideRecord("sports-and-active-recreation", "Beach Games & Activities"),
      ...experienceRecord("NATAA-EXP099", ["Creative Activities"]) ] },
    { id: "educational", name: "Educational Experiences", description: "Discover educational experiences in The Gambia.", cover: sitePhoto("NATAA-ID-P002"), records: [
      ...guideRecord(fam, "Nature & Wildlife Learning"), ...siteRecord("NATAA-ID-P002", ["Museums & History"]),
      ...siteRecord("NATAA-ID-P023", ["Museums & History"]), ...siteRecord("NATAA-ID-P018", ["Museums & History"]),
      ...experienceRecord("NATAA-EXP111", ["Craft Workshops"]) ] },
    { id: "family-attractions", name: "Family-Friendly Attractions", description: "Discover family-friendly attractions in The Gambia.", cover: sitePhoto("NATAA-ID-G111"), records: [
      ...siteRecord("NATAA-ID-G111", ["Attractions"]), ...siteRecord("NATAA-ID-G043", ["Attractions"]),
      ...siteRecord("NATAA-ID-G013", ["Parks & Gardens"]), ...siteRecord("NATAA-ID-P002", ["Museums"]) ] },
    { id: "wildlife-nature", name: "Wildlife & Nature Encounters", description: "Discover wildlife & nature encounters in The Gambia.", cover: sitePhoto("NATAA-ID-G012"), records: [
      ...guideRecord("wildlife-watching", "Bijilo Monkey Watching"), ...guideRecord("wildlife-watching", "Abuko Wildlife Visit"),
      ...guideRecord("birdwatching", "Kotu Creek Birdwatching"), ...siteRecord("NATAA-ID-G012", ["Nature Trails"]), ...siteRecord("NATAA-ID-G019", ["Wildlife Watching"]) ] },
    { id: "family-beach", name: "Family Beach Experiences", description: "Discover family beach experiences in The Gambia.", cover: collectionPhoto("beaches-and-coastal-leisure"), records: [
      ...guideRecord("beaches-and-coastal-leisure", "Relaxed Beach Day"), ...guideRecord("sports-and-active-recreation", "Beach Games & Activities"),
      ...siteRecord("NATAA-ID-G016", ["Beach Leisure"]) ] },
    { id: "family-adventures", name: "Family Adventures", description: "Discover family adventures in The Gambia.", cover: collectionPhoto("cruises-and-boat-trips"), records: [
      ...guideRecord(fam, "Short River Excursion"), ...guideRecord("cruises-and-boat-trips", "Tanbi Mangrove Boat Experience"),
      ...guideRecord("adventure-and-outdoor-activities", "Countryside Cycling"), ...guideRecord("adventure-and-outdoor-activities", "Forest Trail Walk") ] },
    { id: "family-culture", name: "Cultural Experiences for Families", description: "Discover cultural experiences for families in The Gambia.", cover: experiencePhoto("NATAA-EXP095"), records: [
      ...experienceRecord("NATAA-EXP095", ["Music & Dance"]), ...experienceRecord("NATAA-EXP096", ["Music & Dance"]),
      ...guideRecord(fam, "Market & Craft Discovery"), ...experienceRecord("NATAA-EXP099", ["Arts & Crafts"]),
      ...experienceRecord("NATAA-EXP019", ["Food & Traditions"]) ] },
  ],
};
