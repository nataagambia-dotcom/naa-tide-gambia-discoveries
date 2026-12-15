import { collectionPhoto, guideRecord, listingPhoto, listingRecord, type ActivityPageDefinition } from "@/lib/activity-discovery";

const business = "mice-and-business";
const craftPhoto = collectionPhoto("shopping,-markets-and-handicrafts");

export const micePage: ActivityPageDefinition = {
  basePath: "/things-to-do/mice",
  title: "MICE",
  lead: "Discover business events, professional gatherings and incentive experiences in The Gambia.",
  bandTitle: "Explore other MICE collections",
  variant: "mice",
  showAllTab: true,
  recordsOnly: true,
  groups: [
    {
      id: "meetings-conferences", name: "Meetings & Conferences",
      description: "Explore venues and services for professional meetings and conferences.",
      cover: listingPhoto("NTB-0008"),
      note: "These are planning guides, not confirmed venue listings. Check capacity, accessibility, equipment and availability directly with your chosen venue.",
      records: [...guideRecord(business, "Meeting Venues & Planning"), ...guideRecord(business, "Conference Facilities & Services")],
    },
    {
      id: "incentive-travel", name: "Incentive Travel",
      description: "Discover rewarding group experiences that connect business travel with Gambian culture and nature.",
      cover: collectionPhoto("cruises-and-boat-trips"),
      note: "Group ideas are inspiration, not bookable incentive packages. Confirm group suitability, arrangements and safety with the organiser.",
      records: [...guideRecord(business, "Incentive Group Experiences"), ...guideRecord("guided-tours,-routes-and-excursions", "Heritage Day Excursion"), ...guideRecord("cruises-and-boat-trips", "River Gambia Sightseeing")],
    },
    {
      id: "exhibitions-trade-shows", name: "Exhibitions & Trade Shows",
      description: "Explore opportunities for exhibitions, trade shows and professional networking.",
      cover: craftPhoto ? { ...craftPhoto, contextLabel: "Craft-market context, not a trade-show photograph" } : undefined,
      note: "The existing record is a planning guide. No confirmed exhibition dates, trade shows or organiser listings are supplied here.",
      records: guideRecord(business, "Exhibition Spaces & Organisers"),
    },
    {
      id: "corporate-retreats", name: "Corporate Retreats",
      description: "Discover settings for team-building, collaboration and corporate getaways.",
      cover: collectionPhoto("wellness,-spa-and-relaxation"),
      note: "These existing leisure guides offer ideas for time away together; they do not confirm a corporate retreat or team-building programme.",
      records: [...guideRecord("wellness,-spa-and-relaxation", "Relaxation Retreat"), ...guideRecord("sustainable-travel", "Low-Impact Adventures"), ...guideRecord(business, "Incentive Group Experiences")],
    },
    {
      id: "business-travel", name: "Business Travel",
      description: "Find relevant services and experiences for business visitors to The Gambia.",
      cover: listingPhoto("NTB-0001"),
      note: "Hotel records are accommodation options only, not endorsements of business or conference facilities. Confirm current services, rates and availability directly.",
      records: [...guideRecord(business, "Meeting Venues & Planning"), ...listingRecord("NTB-0001"), ...listingRecord("NTB-0008"), ...guideRecord("dine", "Find Restaurants by Area")],
    },
  ],
};