import { collectionPhoto, guideRecord, listingRecord, sitePhoto, siteRecord, type ActivityPageDefinition } from "@/lib/activity-discovery";

const shore = "cruise-visitors-and-shore-excursions";
export const cruiseReturnNote = "Confirm excursion duration, transport, port access and your ship’s all-aboard deadline with your cruise operator before departure. Follow ship time and allow a generous return buffer; these records do not guarantee a half-day or full-day itinerary.";

export const cruiseVisitorsPage: ActivityPageDefinition = {
  basePath: "/things-to-do/cruise-visitors", title: "Cruise Visitors",
  lead: "Step ashore. Discover our capital. Experience the Smiling Coast.",
  bandTitle: "Explore more ashore", variant: "cruise", showAllTab: true, recordsOnly: true,
  groups: [
    { id: "discover-banjul", name: "Discover Banjul", description: "Explore the capital’s streets, landmarks and waterfront.", cover: sitePhoto("NATAA-ID-G002"), note: cruiseReturnNote,
      records: [...guideRecord("neighbourhood-and-town-walks", "Banjul City & Market Walk"), ...siteRecord("NATAA-ID-P001", ["Banjul"]), ...siteRecord("NATAA-ID-P002", ["Banjul"]), ...siteRecord("NATAA-ID-G002", ["Banjul"])] },
    { id: "shore-excursions", name: "Shore Excursions", description: "Discover excursions suited to your time ashore.", cover: collectionPhoto(shore), note: cruiseReturnNote,
      records: [...guideRecord(shore, "Banjul in a Few Hours"), ...guideRecord(shore, "Market & Craft Shore Visit"), ...guideRecord(shore, "Heritage Highlights Ashore"), ...guideRecord(shore, "Short Nature Excursion")] },
    { id: "heritage-cultural-tours", name: "Heritage & Cultural Tours", description: "Explore historic places and living cultural traditions.", cover: sitePhoto("NATAA-ID-P002"), note: cruiseReturnNote,
      records: [...guideRecord(shore, "Heritage Highlights Ashore"), ...siteRecord("NATAA-ID-P001", ["Banjul"]), ...siteRecord("NATAA-ID-P002", ["Banjul"]), ...guideRecord("guided-tours,-routes-and-excursions", "Heritage Day Excursion")] },
    { id: "nature-wildlife-excursions", name: "Nature & Wildlife Excursions", description: "Discover wildlife and natural landscapes during your cruise stop.", cover: collectionPhoto("wildlife-watching"), note: cruiseReturnNote,
      records: [...guideRecord(shore, "Short Nature Excursion"), ...guideRecord("wildlife-watching", "Bijilo Monkey Watching"), ...guideRecord("wildlife-watching", "Abuko Wildlife Visit"), ...guideRecord("birdwatching", "Kotu Creek Birdwatching")] },
    { id: "shopping-dining", name: "Shopping & Dining", description: "Discover local flavours. Shop local. Take a piece of The Gambia home. Explore Albert Market and support local traders, artisans and restaurants in Banjul and nearby areas.", cover: sitePhoto("NATAA-ID-P007"), note: cruiseReturnNote,
      records: [...siteRecord("NATAA-ID-P007", ["Banjul"]), ...listingRecord("NTB-0040"), ...guideRecord(shore, "Market & Craft Shore Visit"), ...guideRecord("dine", "Gambian Dishes & Local Drinks"), ...guideRecord("local-dining-experiences", "Market-to-Table Food Walk"), ...guideRecord("dine", "Find Restaurants by Area")] },
    { id: "beach-escapes", name: "Beach Escapes", description: "Enjoy coastal scenery and beach leisure during your visit.", cover: sitePhoto("NATAA-ID-G011", 1), note: cruiseReturnNote,
      records: [...siteRecord("NATAA-ID-G011", ["Banjul"]), ...guideRecord("beaches-and-coastal-leisure", "Relaxed Beach Day"), ...guideRecord("beaches-and-coastal-leisure", "Atlantic Shore Walk")] },
    { id: "half-day-experiences", name: "Half-Day Experiences", description: "Find experiences suited to a shorter stop ashore, subject to your operator’s confirmed itinerary.", cover: sitePhoto("NATAA-ID-P001"), note: cruiseReturnNote,
      records: [...guideRecord(shore, "Banjul in a Few Hours"), ...guideRecord(shore, "Market & Craft Shore Visit"), ...guideRecord(shore, "Short Nature Excursion")] },
    { id: "full-day-experiences", name: "Full-Day Experiences", description: "Explore longer excursions when your ship schedule permits.", cover: collectionPhoto("guided-tours,-routes-and-excursions"), note: cruiseReturnNote,
      records: [...guideRecord("guided-tours,-routes-and-excursions", "Heritage Day Excursion"), ...guideRecord("guided-tours,-routes-and-excursions", "Nature & Birding Tour"), ...guideRecord("guided-tours,-routes-and-excursions", "Community-Led Visit")] },
  ],
};

export const cruiseShoppingTips = [
  ["Albert Market", "Browse fabrics, crafts, spices and souvenirs from local traders."],
  ["Local Crafts & Souvenirs", "Look for handmade baskets, jewellery and woodcarvings."],
  ["Taste Gambian Cuisine", "Discover benachin, domoda and yassa."],
  ["Street Food & Refreshments", "Try local snacks, wonjo and baobab juice."],
  ["Banjul Restaurants & Cafés", "Enjoy a meal or refreshments in the capital."],
  ["Nearby Shopping & Dining", "Explore nearby options when your time ashore permits."],
] as const;

export const cruiseGuideTopics = [
  ["Arriving at the Port of Banjul", "Follow your cruise operator’s disembarkation instructions. Confirm the designated meeting point, port access arrangements and whether a shuttle is provided."],
  ["Transport & Local Tour Operators", "Choose a reputable guide, organised excursion or reliable taxi. Agree the fare, itinerary and return arrangements before departure."],
  ["Currency, Payments & Tipping", "The Gambian dalasi (GMD) is the local currency. Carry small denominations for markets and local purchases. Confirm card or foreign currency acceptance before paying. Tipping is discretionary."],
  ["Entry Requirements", "Confirm passport, visa and shore-entry requirements for your nationality with your cruise operator and relevant immigration authorities before arrival."],
  ["Accessibility & Mobility", "Ask your operator about gangway assistance, accessible vehicles and walking conditions. Some streets and markets have uneven surfaces."],
  ["Health, Safety & Comfort", "Carry drinking water, sun protection and any necessary medication. Keep belongings secure and follow current travel and health advice."],
  ["Local Customs & Etiquette", "Greet people politely, ask before photographing individuals, dress respectfully at religious sites and bargain courteously."],
  ["Language & Staying Connected", "English is the official language. Mandinka, Wolof and other local languages are widely spoken. Check roaming arrangements and download essential information before leaving the ship."],
  ["Shopping & Supporting Local Businesses", "Explore Albert Market and nearby local shops, artisans and restaurants. Confirm prices before buying and check customs restrictions on souvenirs."],
  ["Returning to Your Ship", "Follow your ship’s time and all-aboard deadline, which may differ from local time. Allow a generous buffer for traffic, queues and port security."],
  ["Useful Contacts & Visitor Assistance", "Keep your ship’s port-agent and emergency contact details with you. Ask your cruise representative for current local emergency and visitor assistance contacts."],
] as const;