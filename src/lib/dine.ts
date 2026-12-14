import { collectionPhoto, experienceRecord, foodPhoto, foodRecords, guideRecord, listingRecord, siteRecord, type ActivityPageDefinition } from "@/lib/activity-discovery";

const restaurantIds = ["NTB-0031", "NTB-0032", "NTB-0033", "NTB-0034", "NTB-0035", "NTB-0036", "NTB-0037", "NTB-0038", "NTB-0039", "NTB-0040"];

export const dinePage: ActivityPageDefinition = {
  basePath: "/things-to-do/dine",
  title: "Dine",
  lead: "Taste, shop and experience The Gambia’s vibrant food culture, local markets and lively nightlife.",
  bandTitle: "Explore other dining and lifestyle experiences",
  variant: "five",
  showAllTab: false,
  groups: [
    {
      id: "restaurants",
      name: "Restaurants",
      description: "Discover places to dine, from local restaurants to coastal dining.",
      cover: collectionPhoto("dine"),
      records: [
        ...guideRecord("dine", "Find Restaurants by Area", ["Restaurant Guides"]),
        ...restaurantIds.flatMap(id => listingRecord(id)),
      ],
      note: "Restaurant details come from NaTAA’s existing Top Picks research. Area photographs are labelled; confirm menus and opening hours directly with each venue.",
    },
    {
      id: "local-food",
      name: "Local Food",
      description: "Discover the flavours and culinary traditions of The Gambia.",
      cover: collectionPhoto("local-dining-experiences"),
      records: [
        ...guideRecord("dine", "Gambian Dishes & Local Drinks", ["Traditional Dishes", "Local Drinks"]),
        ...guideRecord("local-dining-experiences", "Taste Domoda & Benachin", ["Traditional Dishes"]),
        ...guideRecord("local-dining-experiences", "Cook with a Local Host", ["Cooking Experiences"]),
        ...guideRecord("local-dining-experiences", "Fresh Seafood Experiences", ["Seafood Dining"]),
        ...foodRecords(["dishes", "drinks", "breakfast"]),
      ],
    },
    {
      id: "street-foods",
      name: "Street Foods",
      description: "Explore everyday flavours and street food traditions.",
      cover: foodPhoto("NATAA-FOOD024"),
      records: [
        ...experienceRecord("NATAA-EXP060", ["Street Snacks", "Grilled Foods"]),
        ...guideRecord("local-dining-experiences", "Market-to-Table Food Walk", ["Local Markets", "Food Stories"]),
        ...foodRecords(["street"]),
      ],
      note: "Some photographs show market context rather than the named dish. The image subject and credit remain visible with every card.",
    },
    {
      id: "shopping",
      name: "Shopping",
      description: "Discover local markets, crafts and shopping experiences.",
      cover: collectionPhoto("shopping,-markets-and-handicrafts"),
      records: [
        ...guideRecord("shopping,-markets-and-handicrafts", "Albert Market Visit", ["Local Markets"]),
        ...guideRecord("shopping,-markets-and-handicrafts", "Brikama Craft Market", ["Craft Markets"]),
        ...guideRecord("shopping,-markets-and-handicrafts", "Batik & Textile Shopping", ["Textiles & Souvenirs"]),
        ...guideRecord("shopping,-markets-and-handicrafts", "Meet Gambian Artisans", ["Artisan Workshops"]),
        ...siteRecord("NATAA-ID-P007", ["Local Markets"]),
        ...siteRecord("NATAA-ID-G020", ["Local Markets"]),
        ...siteRecord("NATAA-ID-G029", ["Craft Markets", "Textiles & Souvenirs"]),
        ...siteRecord("NATAA-ID-G033", ["Craft Markets", "Textiles & Souvenirs"]),
        ...siteRecord("NATAA-ID-G065", ["Craft Markets"]),
        ...siteRecord("NATAA-ID-G075", ["Craft Markets"]),
      ],
    },
    {
      id: "after-dark",
      name: "After Dark",
      description: "Discover evening entertainment and experiences after sunset.",
      cover: collectionPhoto("nightlife-and-after-dark"),
      records: [
        ...guideRecord("nightlife-and-after-dark", "Senegambia Evening Scene", ["Evening Dining", "Nightlife"]),
        ...guideRecord("nightlife-and-after-dark", "Live Music & Social Venues", ["Live Music", "Nightlife"]),
        ...guideRecord("nightlife-and-after-dark", "Beachfront Sunset Evenings", ["Beachfront Evenings"]),
        ...guideRecord("nightlife-and-after-dark", "After-Dark Visitor Guide", ["Safety & Transport"]),
        ...guideRecord("music,-performing-arts-and-live-shows", "Live Gambian Music Nights", ["Live Music"]),
        ...guideRecord("dine", "Bars & Evening Social Spots", ["Evening Dining", "Nightlife"]),
        ...experienceRecord("NATAA-EXP060", ["Street Snacks", "Nightlife"]),
      ],
      note: "Evening experiences are planning guides, not live event listings. Confirm venues, performance times, transport and availability before going out.",
    },
  ],
};
