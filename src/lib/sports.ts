import { collectionPhoto, experiencePhoto, experienceRecord, guideRecord, listingRecord, sitePhoto, siteRecord, themePhoto, type ActivityPageDefinition } from "@/lib/activity-discovery";

const waterGuides = [
  guideRecord("water-sports-and-marine-activities", "Mangrove Kayaking", ["Kayaking", "Water Safety"]),
  guideRecord("water-sports-and-marine-activities", "Coastal Surf Activity", ["Surfing", "Water Safety"]),
  guideRecord("water-sports-and-marine-activities", "Paddle & Canoe Outing", ["Canoeing", "Paddleboarding"]),
  guideRecord("water-sports-and-marine-activities", "Water Sports Planning", ["Water Safety"]),
].flat();

const horseGuides = [
  guideRecord("horse-riding-and-equestrian-activities", "Guided Beach Horse Ride", ["Beach Rides", "Guided Rides"]),
  guideRecord("horse-riding-and-equestrian-activities", "Countryside Riding Session", ["Countryside Rides", "Guided Rides"]),
  guideRecord("horse-riding-and-equestrian-activities", "Beginner Equestrian Experience", ["Beginner Sessions"]),
  guideRecord("horse-riding-and-equestrian-activities", "Riding Safety & Booking", ["Safety", "Equestrian Providers"]),
].flat();

export const sportsPage: ActivityPageDefinition = {
  basePath: "/things-to-do/sports",
  title: "Sports & Active Recreation",
  lead: "Get active in The Gambia — from coastal recreation to traditional sports and outdoor adventures.",
  bandTitle: "Explore other sports and active recreation experiences",
  variant: "sports",
  showAllTab: true,
  groups: [
    {
      id: "golf",
      name: "Golf",
      description: "Discover golf experiences in The Gambia.",
      cover: sitePhoto("NATAA-ID-G022"),
      records: [
        ...guideRecord("sports-and-active-recreation", "Golf & Recreation", ["Golf", "Planning & Access"]),
        ...siteRecord("NATAA-ID-G022", ["Golf", "Sports Centres"]),
      ],
    },
    {
      id: "cycling",
      name: "Cycling & Bike Tours",
      description: "Discover cycling and bike tours in The Gambia.",
      cover: themePhoto("bike-touring"),
      records: guideRecord("adventure-and-outdoor-activities", "Countryside Cycling", ["Cycling", "Equipment & Guides", "Safety"]),
    },
    {
      id: "water-sports",
      name: "Water Sports & Activities",
      description: "Discover water sports and activities in The Gambia.",
      cover: collectionPhoto("water-sports-and-marine-activities"),
      records: waterGuides,
    },
    {
      id: "beach-sports",
      name: "Beach Sports & Recreation",
      description: "Discover beach sports and recreation in The Gambia.",
      cover: collectionPhoto("sports-and-active-recreation"),
      records: guideRecord("sports-and-active-recreation", "Beach Games & Activities", ["Beach Sports", "Outdoor Recreation"]),
    },
    {
      id: "wrestling",
      name: "Traditional Wrestling",
      description: "Discover traditional wrestling experiences in The Gambia.",
      cover: experiencePhoto("NATAA-EXP132"),
      records: [
        ...experienceRecord("NATAA-EXP132", ["Traditional Wrestling", "Community Competition"]),
        ...guideRecord("sports-and-active-recreation", "Traditional Wrestling Event", ["Traditional Wrestling", "Event Planning"]),
      ],
      note: "Organised wrestling availability varies. Confirm the event, venue, access and local guidance before travelling.",
    },
    {
      id: "football",
      name: "Football & Local Sports",
      description: "Discover football and local sports in The Gambia.",
      cover: sitePhoto("NATAA-ID-G028"),
      records: [
        ...guideRecord("sports-and-active-recreation", "Local Football Experience", ["Football", "Community Sport"]),
        ...siteRecord("NATAA-ID-G028", ["Football", "Sports Centres", "Public Events"]),
      ],
    },
    {
      id: "horse-riding",
      name: "Horse Riding",
      description: "Discover horse riding experiences in The Gambia.",
      cover: collectionPhoto("horse-riding-and-equestrian-activities"),
      records: horseGuides,
    },
    {
      id: "running",
      name: "Running & Athletics",
      description: "Discover running and athletics experiences in The Gambia.",
      records: [],
      note: "No verified running or athletics experiences are listed yet. The national stadium’s existing record does not confirm a visitor athletics programme.",
    },
    {
      id: "events",
      name: "Sporting Events & Tournaments",
      description: "Discover sporting events and tournaments in The Gambia.",
      cover: experiencePhoto("NATAA-EXP132"),
      records: [
        ...experienceRecord("NATAA-EXP132", ["Traditional Wrestling", "Community Competition"]),
        ...guideRecord("sports-and-active-recreation", "Traditional Wrestling Event", ["Traditional Wrestling", "Event Planning"]),
      ],
      note: "These records explain sporting experiences; they do not announce live tournament dates. Confirm each organised event with its host or venue.",
    },
    {
      id: "fitness",
      name: "Fitness & Outdoor Recreation",
      description: "Discover fitness and outdoor recreation in The Gambia.",
      records: [
        ...listingRecord("NTB-0041", ["Fitness Activities", "Kololi"]),
        ...guideRecord("sports-and-active-recreation", "Beach Games & Activities", ["Beach Sports", "Outdoor Recreation"]),
        ...experienceRecord("NATAA-EXP112", ["Traditional Games", "Outdoor Recreation"]),
      ],
      note: "Confirm visitor access, classes, membership requirements and current facilities directly with each venue or host.",
    },
  ],
};
