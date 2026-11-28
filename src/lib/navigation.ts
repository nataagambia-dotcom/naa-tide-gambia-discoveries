export type NavGroup = { title: string; items: string[] };
export type NavTab = { label: string; slug: string; groups: NavGroup[] };

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const leftTabs: NavTab[] = [
  {
    label: "Explore The Gambia",
    slug: "explore",
    groups: [
      { title: "Tourism Sites & Places", items: ["Historic Sites", "Heritage Landmarks", "Museums", "Natural Attractions", "Sacred Places"] },
      { title: "Browse by Themes", items: ["Heritage & Culture", "Nature & Wildlife", "Birding", "Beaches & Coast", "Food & Gastronomy"] },
      { title: "NaTAA Classification", items: ["Gold Assets", "Platinum Assets", "Diamond Assets"] },
      { title: "Explore by Region", items: ["West Coast", "North Bank", "Lower River", "Central River", "Upper River"] },
      { title: "Tourism Map", items: ["Interactive Map", "Nearby Places", "Filter by Theme"] },
      { title: "Top Picks & Hotspots", items: ["Restaurants & Cafés", "Leisure Venues", "Wellness", "Shopping"] },
    ],
  },
  {
    label: "Culture and Heritage",
    slug: "culture-heritage",
    groups: [
      { title: "Eleven Ways into Gambian Heritage", items: ["Peoples & Languages", "Intangible Cultural Heritage", "Cultural Practices & Ways of Life", "Music, Dance & Oral Traditions", "Traditional Arts & Handicrafts", "Culinary Heritage"] },
      { title: "\u00a0", items: ["National Monuments & Historic Sites", "UNESCO World Heritage Sites", "Sacred Sites & Spiritual Heritage", "Roots, Genealogy & Ancestral Connections", "National Identity & Symbols"] },
    ],
  },
  {
    label: "Things to Do",
    slug: "things-to-do",
    groups: [
      { title: "Things to Do", items: ["Beaches & Coastal Leisure", "Water Sports & Marine Activities", "Fishing & Angling", "Adventure & Outdoor Activities", "Horse Riding & Equestrian Activities", "Birdwatching", "Wildlife Watching", "Sports & Active Recreation"] },
      { title: "\u00a0", items: ["Shopping, Markets & Handicrafts", "Guided Tours, Routes & Excursions", "Spiritual Journey", "Wellness, Spa & Relaxation", "Dine", "MICE and Business", "Sustainable Travel", "Backpacking"] },
      { title: "Top Things to Do", items: ["Road Trips & Scenic Routes", "Neighbourhood & Town Walks", "Cruises & Boat Trips", "Music, Performing Arts & Live Shows", "Nightlife & After-Dark", "Local Dining Experiences", "Family-Friendly Activities", "Hands-On Local Experiences", "Romantic Escapes & Getaways", "Cruise Visitors & Shore Excursions"] },
    ],
  },
];

export const rightTabs: NavTab[] = [
  {
    label: "Experience The Gambia",
    slug: "experience",
    groups: [
      { title: "Traditional & Cultural Experiences", items: ["Traditional Wedding Ceremonies, Bridal Attire & Adornment", "Traditional Food & Culinary Experiences", "Traditional Music, Dance & Performing Arts", "Traditional Crafts & Artisan Experiences", "Community Life & Rural Experiences", "Religious & Cultural Experiences", "Festivals & Cultural Celebrations", "Traditional Skills & Knowledge Experiences", "Traditional Sports & Community Recreation"] },
      { title: "Regenerative Tourism Experiences", items: ["Nature & Wildlife Conservation", "Support Women's Enterprises & Livelihoods", "Hands-On Traditional Cooking & Local Foodways", "Reviving Heritage, Keeping Culture Alive", "Environmental Restoration", "Regenerative Agritourism", "Regenerative Volunteerism", "Embark on a Circular Skillcation"] },
      { title: "The Smiling Coast Experience", items: ["Warm Welcome", "River Heritage", "Taste of West Africa", "A Year on the Smiling Coast"] },
    ],
  },
  {
    label: "Gambia Beyond",
    slug: "beyond",
    groups: [
      { title: "Hidden Gems", items: ["The Hidden Gems Collection"] },
      { title: "Gambia Uncharted", items: ["Traditional Riverside Communities", "Border Tourism: Frontier Villages & Historic Borderlands"] },
      { title: "Dark Tourism", items: ["Journey I — Colonial Shadows, Enslavement, War & Epidemics", "Journey II — Coups, Bloodshed & Twenty-Two Years of Fear", "Journey III — Forty Days of Terror"] },
      { title: "Green Season Tourism", items: ["Green Landscapes & Countryside", "Seasonal Waterways & Floodplains", "Rice Fields & Agricultural Life", "Wetlands & Nature Exploration", "Wildlife & Green Season Birdwatching", "Rural Villages & Community Life", "Green Season Photography", "Rainy-Season Nature Experiences", "Fruit Season & Local Harvests"] },
      { title: "Nearby Escapes", items: ["Cultural Connections & Cross-Border Escapes", "Casamance Escapes", "Extended Senegal Adventures"] },
    ],
  },
  {
    label: "Stories of The Gambia",
    slug: "stories",
    groups: [
      { title: "Stories of The Gambia", items: ["The Historian's Chair", "Hall of Gambian Legends & Icons", "Echoes of the Past", "The River That Named a Nation"] },
      { title: "\u00a0", items: ["Gambian Folktales", "Gambia History & Archive Gallery", "Gambia Tourism News"] },
    ],
  },
];

export const allTabs = [...leftTabs, ...rightTabs];
