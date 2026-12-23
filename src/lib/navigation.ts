import tt0 from "@/assets/menu/ttd-top-road-trips.jpg.asset.json";
import tt1 from "@/assets/menu/ttd-top-town-walk.jpg.asset.json";
import tt2 from "@/assets/menu/ttd-top-boat-trips.jpg.asset.json";
import tt3 from "@/assets/menu/ttd-top-performing-arts.jpg.asset.json";
import tt4 from "@/assets/menu/ttd-top-nightlife.jpg.asset.json";
import tt5 from "@/assets/menu/ttd-top-romantic-escapes.jpg.asset.json";
import storiesHero from "@/assets/menu/stories-hero.jpg.asset.json";
import sChair from "@/assets/menu/stories-chair-v2.jpg.asset.json";
import sTales from "@/assets/menu/stories-tales-v2.jpg.asset.json";
import sLegends from "@/assets/menu/stories-legends-v2.jpg.asset.json";
import sArchive from "@/assets/menu/stories-archive-v2.jpg.asset.json";
import sNews from "@/assets/menu/stories-news-v2.jpg.asset.json";
import cultureHero from "@/assets/menu/culture-hero.jpg.asset.json";
import cLiving from "@/assets/menu/culture-living.jpg.asset.json";
import cArts from "@/assets/menu/culture-arts.jpg.asset.json";
import cCulinary from "@/assets/menu/culture-culinary.jpg.asset.json";
import cHistoric from "@/assets/menu/culture-historic.jpg.asset.json";
import cRoots from "@/assets/menu/culture-roots.jpg.asset.json";
import expHero from "@/assets/menu/exp-hero.jpg.asset.json";
import eCultural from "@/assets/menu/exp-cultural.jpg.asset.json";
import eRegen from "@/assets/menu/exp-regen.jpg.asset.json";
import eSmiling from "@/assets/menu/exp-smiling.jpg.asset.json";
import beyondHero from "@/assets/menu/beyond-hero.jpg.asset.json";
import bHidden from "@/assets/menu/beyond-hidden.jpg.asset.json";
import bUncharted from "@/assets/menu/beyond-uncharted.jpg.asset.json";
import bDark from "@/assets/menu/beyond-dark.jpg.asset.json";
import bGreen from "@/assets/menu/beyond-green.jpg.asset.json";
import bNearby from "@/assets/menu/beyond-nearby.jpg.asset.json";
import t_coast from "@/assets/menu/ttd-coast.jpg.asset.json";
import t_nature from "@/assets/menu/ttd-nature.jpg.asset.json";
import t_relax from "@/assets/menu/ttd-relax.jpg.asset.json";
import t_food from "@/assets/menu/ttd-food.jpg.asset.json";
import t_sports from "@/assets/menu/ttd-sports.jpg.asset.json";
import t_family from "@/assets/menu/ttd-family.jpg.asset.json";
import t_sustainable from "@/assets/menu/ttd-sustainable.jpg.asset.json";
import t_halal from "@/assets/menu/ttd-halal.jpg.asset.json";
import t_mice from "@/assets/menu/ttd-mice.jpg.asset.json";
import t_cruise from "@/assets/menu/ttd-cruise.jpg.asset.json";
import halalTravel from "@/assets/halal/friday_family.jpg.asset.json";
import historicFort from "@/assets/menu/historic-fort.jpg";
import riverAerial from "@/assets/menu/river-aerial.jpg";
import tourismMap from "@/assets/menu/tourism-map.jpg";
import restaurantSunset from "@/assets/menu/restaurant-sunset.jpg";
import musicPeople from "@/assets/menu/music-people.jpg";
import craftsMarket from "@/assets/menu/crafts-market.jpg";
import stoneCircles from "@/assets/menu/stone-circles.jpg";
import rootsElder from "@/assets/menu/roots-elder.jpg";
import beachCoast from "@/assets/menu/beach-coast.jpg";
import adventureHorse from "@/assets/menu/adventure-horse.jpg";
import marketFood from "@/assets/menu/market-food.jpg";
import boatTour from "@/assets/menu/boat-tour.jpg";
import traditionalWedding from "@/assets/menu/traditional-wedding.jpg";
import regenerative from "@/assets/menu/regenerative.jpg";
import smilingWelcome from "@/assets/menu/smiling-welcome.jpg";
import hiddenGems from "@/assets/menu/hidden-gems.jpg";
import unchartedVillage from "@/assets/menu/uncharted-village.jpg";
import darkHistory from "@/assets/menu/dark-history.jpg";
import travelEssentials from "@/assets/menu/travel-essentials.jpg";
import airTravel from "@/assets/menu/air-travel.jpg";
import localTaxi from "@/assets/menu/local-taxi.jpg";
import digitalPass from "@/assets/menu/digital-pass.jpg";
import exploreGambiaHero from "@/assets/menu/explore-gambia-hero.jpg.asset.json";
import sitesAttractionsCard from "@/assets/menu/sites-attractions-card.jpg.asset.json";
import browseThemesCard from "@/assets/menu/browse-themes-card.jpg.asset.json";
import classificationCard from "@/assets/menu/classification-card.jpg.asset.json";
import exploreRegionCard from "@/assets/menu/explore-region-card.jpg.asset.json";
import tourismMapCard from "@/assets/menu/tourism-map-card.jpg.asset.json";
import wondersGambiaCard from "@/assets/menu/wonders-gambia-card.jpg.asset.json";

export const exploreMenuHero = exploreGambiaHero.url;

// Culture's reference menu presents each existing heritage collection individually.
export const cultureMenuImages: Record<string, string> = {
  peoples: traditionalWedding,
  intangible: cLiving.url,
  practices: smilingWelcome,
  music: musicPeople,
  craft: cArts.url,
  food: cCulinary.url,
  monuments: cHistoric.url,
  unesco: stoneCircles,
  sacred: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Kachikally-crocodile-pool-manify.jpg/1920px-Kachikally-crocodile-pool-manify.jpg",
  roots: rootsElder,
  symbols: cRoots.url,
};

export type ExploreSection = "sites" | "themes" | "classification" | "regions" | "map" | "wonders";
export type ExplorePath = "/tourism-sites" | "/themes" | "/classification" | "/regions" | "/map" | "/wonders-of-the-gambia";
export type MenuDest = ExplorePath | "/things-to-do" | "/things-to-do/beach-and-coast" | "/things-to-do/nature-wildlife" | "/things-to-do/soft-adventure" | "/things-to-do/relaxation" | "/things-to-do/dine" | "/things-to-do/sports" | "/things-to-do/family" | "/things-to-do/sustainable-travel" | "/halal-travel" | "/things-to-do/mice" | "/things-to-do/cruise-visitors" | "/experience" | "/experience/regenerative" | "/experience/cultural-immersive" | "/experience/smiling-coast";
export type NavGroup = { title: string; items: string[]; image: string; section?: ExploreSection; to?: MenuDest };
export type NavTab = { label: string; slug: string; tagline: string; intro: string; groups: NavGroup[]; hero?: string };

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Placeholder intro copy — real content will be supplied by the client.
const intro = "Introductory text for this section will be added soon. Explore the categories to discover more.";

export const leftTabs: NavTab[] = [
  {
    label: "Explore The Gambia", slug: "explore", intro,
    tagline: "Every Corner Holds a Story. Every Journey Begins with Discovery.",
    groups: [
      { section: "sites", to: "/tourism-sites", title: "Sites & Attractions", image: sitesAttractionsCard.url, items: ["Historic Sites", "Heritage Landmarks", "Museums", "Natural Attractions", "Sacred Places"] },
      { section: "themes", to: "/themes", title: "Browse by Themes", image: browseThemesCard.url, items: ["Heritage & Culture", "Nature & Wildlife", "Where Nature Breathes", "Guardians of Nature", "Birding", "Bird Directory", "Birding & Photography Hotspots", "Beaches & Coast", "Food & Gastronomy"] },
      { section: "classification", to: "/classification", title: "Explore by NaTAA Classification", image: classificationCard.url, items: ["Gold Assets", "Platinum Assets", "Diamond Assets"] },
      { section: "regions", to: "/regions", title: "Explore by Region", image: exploreRegionCard.url, items: ["Banjul", "Kanifing", "West Coast", "North Bank", "Lower River", "Central River", "Upper River"] },
      { section: "map", to: "/map", title: "Tourism Map", image: tourismMapCard.url, items: ["Interactive Map", "Nearby Places", "Filter by Theme"] },
      { section: "wonders", to: "/wonders-of-the-gambia", title: "Experience the Wonders of The Gambia", image: wondersGambiaCard.url, items: ["The Land of Ancient Stone Circles", "Guardians of Time — Majestic Baobabs", "Where Nature Knows No Borders", "The Roofs of The Gambia", "A Nation of Hidden Islands"] },
    ],
  },
  {
    label: "Culture & Heritage", slug: "culture-heritage", intro, hero: cultureHero.url,
    tagline: "Explore the people, traditions, creativity, history and identity of The Gambia.",
    groups: [
      { title: "Living Culture", image: cLiving.url, items: ["Peoples & Languages", "Intangible Cultural Heritage", "Cultural Practices & Ways of Life", "Music, Dance & Oral Traditions"] },
      { title: "Arts & Creative Heritage", image: cArts.url, items: ["Traditional Arts & Handicrafts"] },
      { title: "Culinary Heritage", image: cCulinary.url, items: ["Culinary Heritage"] },
      { title: "Historic Sites & Monuments", image: cHistoric.url, items: ["National Monuments & Historic Sites", "UNESCO World Heritage Sites", "Sacred Sites & Spiritual Heritage", "The Land of Ancient Stone Circles"] },
      { title: "Roots & Identity", image: cRoots.url, items: ["Roots, Genealogy & Ancestral Connections", "National Identity & Symbols"] },
    ],
  },
  {
    label: "Things to Do", slug: "things-to-do", intro,
    tagline: "Find your next experience, from the Atlantic coast to the River Gambia and beyond.",
    groups: [
      { title: "Beach & Coast", to: "/things-to-do/beach-and-coast", image: t_coast.url, items: [] },
      { title: "Nature & Wildlife", to: "/things-to-do/nature-wildlife", image: t_nature.url, items: [] },
      { title: "Adventure", to: "/things-to-do/soft-adventure", image: adventureHorse, items: [] },
      { title: "Wellness & Spa", to: "/things-to-do/relaxation", image: t_relax.url, items: [] },
      { title: "Dine", to: "/things-to-do/dine", image: t_food.url, items: [] },
      { title: "Sports", to: "/things-to-do/sports", image: t_sports.url, items: [] },
      { title: "Family Activities", to: "/things-to-do/family", image: t_family.url, items: [] },
      { title: "Sustainable Travel", to: "/things-to-do/sustainable-travel", image: t_sustainable.url, items: [] },
      { title: "Halal Travel", to: "/halal-travel", image: t_halal.url, items: [] },
      { title: "MICE", to: "/things-to-do/mice", image: t_mice.url, items: [] },
      { title: "Cruise Visitors", to: "/things-to-do/cruise-visitors", image: t_cruise.url, items: [] },
    ],
  },
];

export const rightTabs: NavTab[] = [
  {
    label: "Experience The Gambia", slug: "experience", intro, hero: expHero.url,
    tagline: "Three distinct journeys into living traditions and the warmth of the Smiling Coast.",
    groups: [
      { title: "Cultural Immersive Experiences", to: "/experience/cultural-immersive", image: eCultural.url, items: ["Traditional Wedding Ceremonies & Bridal Attire", "Traditional Food & Culinary", "Music, Dance & Performing Arts", "Crafts & Artisan Experiences", "Community Life & Rural", "Religious & Cultural", "Festivals & Celebrations", "Traditional Skills & Knowledge", "Traditional Sports & Recreation"] },
      { title: "Regenerative Experiences", to: "/experience/regenerative", image: eRegen.url, items: ["Nature & Wildlife Conservation", "Support Women's Enterprises", "Hands-On Traditional Cooking", "Reviving Heritage", "Environmental Restoration", "Regenerative Agritourism", "Regenerative Volunteerism", "Circular Skillcation"] },
      { title: "The Smiling Coast Experience", to: "/experience/smiling-coast", image: eSmiling.url, items: ["Warm Welcome", "River Heritage", "Taste of West Africa", "A Year on the Smiling Coast"] },
    ],
  },
  {
    label: "Gambia Beyond", slug: "beyond", intro, hero: beyondHero.url,
    tagline: "Go further. Discover the places, seasons and stories past the usual routes.",
    groups: [
      { title: "Hidden Gems", image: bHidden.url, items: ["The Hidden Gems Collection"] },
      { title: "Gambia Uncharted", image: bUncharted.url, items: ["Traditional Riverside Communities", "Border Tourism: Frontier Villages"] },
      { title: "Dark Tourism", image: bDark.url, items: ["Journey I — Colonial Shadows", "Journey II — Twenty-Two Years of Fear", "Journey III — Forty Days of Terror"] },
      { title: "Green Season Tourism", image: bGreen.url, items: ["Green Landscapes & Countryside", "Seasonal Waterways & Floodplains", "Rice Fields & Agricultural Life", "Wetlands & Nature", "Green Season Birdwatching", "Rural Villages", "Green Season Photography", "Rainy-Season Nature", "Fruit Season & Harvests"] },
      { title: "Nearby Escapes", image: bNearby.url, items: ["Little Ghana in Gambia", "Close Cross-Border Escapes", "Southern Senegal Coast & Culture", "Dakar & Surrounds", "Extended Senegal Adventures"] },
    ],
  },
  {
    label: "Stories of The Gambia", slug: "stories", intro, hero: storiesHero.url,
    tagline: "The people, memories and traditions that shaped a nation.",
    groups: [
      { title: "The Historical Chair", image: sChair.url, items: ["historians-chair"] },
      { title: "Hall of Gambian Legends & Icons", image: sLegends.url, items: ["legends-icons"] },
      { title: "Gambian Tales & Proverbs", image: sTales.url, items: ["folktales"] },
      { title: "Gambia Historical Archive Gallery", image: sArchive.url, items: ["archive-gallery"] },
      { title: "Gambia Tourism News", image: sNews.url, items: ["tourism-news"] },
    ],
  },
];

export const visitTab: NavTab = {
  label: "Visit The Gambia", slug: "visit", intro,
  tagline: "Welcome to The Smiling Coast — your journey begins here.",
  groups: [
    { title: "Hospitality & Accommodation", image: restaurantSunset, items: ["Hotels & Resorts", "Guesthouses & Boutique Stays", "Eco-Lodges & Nature Retreats", "Riverside & Inland", "Community Homestays", "Food & Drinks"] },
    { title: "Before You Travel", image: travelEssentials, items: ["Visa & Entry Requirements", "Health & Vaccinations", "Safety & Travel Advice", "Currency, Payments & Tipping", "Local Customs & Etiquette", "Useful Contacts & Documents"] },
    { title: "Getting to The Gambia", image: airTravel, items: ["Flights & Airlines", "Banjul International Airport", "Airport Transfers", "Ferry & Overland from Senegal", "Arrival Information"] },
    { title: "Getting Around", image: localTaxi, items: ["Tourist Taxis", "Gelli-Gellis & Private Hire", "Guides & Tour Operators", "SIM & Travel Apps", "Accessibility"] },
    { title: "Plan Your Trip", image: boatTour, items: ["My Trip Planner", "Suggested Tours", "Custom Itineraries", "Regional Routes", "Multi-day Journeys", "Interactive Recommendations"] },
    { title: "Digital Visitor Pass", image: digitalPass, items: ["All-Access National Pass", "Pass Options", "Sites & Experiences", "Shared Community Benefit", "One QR Code Nationwide"] },
    { title: "NaTAA Gambia Challenge", image: historicFort, items: ["Visit Sites & Experiences", "Taste Gambian Food", "Earn Explorer Levels", "Upload Photos & Track Progress", "Share Your Challenge Cards"] },
    { title: "Halal Travel", image: halalTravel.url, items: ["Your Gateway for Halal Travel", "Friday in The Gambia", "Eat Halal, Eat Gambian", "Ramadan & Eid", "Plan a Faith-Friendly Trip"] },
    { title: "Retire in The Gambia", image: "/discover/fajara.jpg", items: ["Why Retire in The Gambia?", "Where to Live", "Retire & Invest", "Healthcare & Wellbeing", "Residency & Immigration"] },
    { title: "Christian Heritage & Faith", image: "/discover/banjul.jpg", items: ["Faiths Side by Side", "Ways to Explore", "Churches by Denomination", "Faith & Heritage Trails", "Arrange a Faith Encounter"] },
  ],
};

export const allTabs = [...leftTabs, ...rightTabs, visitTab];

const thingsToDoTab = leftTabs.find(tab => tab.slug === "things-to-do");
export const thingsToDoTagline = thingsToDoTab?.tagline ?? "";
/** The Things to Do landing shows exactly the menu's categories, so the two can never drift apart. */
export const thingsToDoCategories = (thingsToDoTab?.groups ?? []).flatMap(group => group.to ? [{ title: group.title, to: group.to, image: group.image }] : []);

export const topThingsToDo = [
  { title: "Road Trips", image: tt0.url },
  { title: "Neighbourhood & Town Walk", image: tt1.url },
  { title: "Cruises & Boat Trips", image: tt2.url },
  { title: "Performing Arts Live Show", image: tt3.url },
  { title: "Nightlife", image: tt4.url },
  { title: "Romantic Escapes & Getaways", image: tt5.url },
];
