import { collectionPhoto, guideRecord, listingRecord, sitePhoto, siteRecord, type ActivityPageDefinition } from "@/lib/activity-discovery";

const wellnessGuides = [
  guideRecord("wellness,-spa-and-relaxation", "Coastal Spa Day", ["Spa & Massage", "Beach Relaxation"]),
  guideRecord("wellness,-spa-and-relaxation", "Yoga & Mindful Movement", ["Yoga", "Mindfulness"]),
  guideRecord("wellness,-spa-and-relaxation", "Relaxation Retreat", ["Wellness Retreats"]),
  guideRecord("wellness,-spa-and-relaxation", "Wellness by the Atlantic", ["Beach Relaxation", "Wellness Experiences"]),
].flat();

const romanticGuides = [
  guideRecord("romantic-escapes-and-getaways", "Sunset Coastal Escape", ["Sunset Moments", "Coastal Escapes"]),
  guideRecord("romantic-escapes-and-getaways", "Romantic Dining Experience", ["Couples Dining"]),
  guideRecord("romantic-escapes-and-getaways", "Private River Outing", ["Private Boat Trips"]),
  guideRecord("romantic-escapes-and-getaways", "Couples Wellness Retreat", ["Wellness for Two", "Getaways"]),
].flat();

export const relaxationPage: ActivityPageDefinition = {
  basePath: "/things-to-do/relaxation",
  title: "Relaxation",
  lead: "Unwind, recharge and find your peace in The Gambia — from wellness experiences to romantic getaways and nature hideaways.",
  bandTitle: "Explore other relaxation experiences",
  variant: "three",
  showAllTab: false,
  groups: [
    {
      id: "wellness-spa",
      name: "Wellness & Spa",
      description: "Unwind with soothing wellness experiences and spa treatments.",
      cover: collectionPhoto("wellness,-spa-and-relaxation"),
      records: [
        ...wellnessGuides,
        ...listingRecord("NTB-0001", ["Spa & Massage", "Wellness Providers", "Kotu"]),
        ...listingRecord("NTB-0008", ["Spa & Massage", "Wellness Providers", "Bijilo"]),
        ...listingRecord("NTB-0021", ["Spa & Massage", "Wellness Providers", "Cape Point"]),
      ],
      note: "Confirm current spa, wellness and visitor-access arrangements directly with each venue or host.",
    },
    {
      id: "romantic-escapes",
      name: "Romantic Escapes",
      description: "Reconnect with memorable moments and peaceful escapes for two.",
      cover: collectionPhoto("romantic-escapes-and-getaways"),
      records: romanticGuides,
      note: "These are planning guides, not confirmed bookings. Check availability, privacy and pricing with the host before travelling.",
    },
    {
      id: "eco-retreats",
      name: "Eco Retreats & Hideaways",
      description: "Find tranquillity amid natural landscapes and secluded retreats.",
      cover: sitePhoto("NATAA-ID-G137"),
      records: [
        ...guideRecord("sustainable-travel", "Sustainable Stays", ["Eco Retreats", "Sustainable Stays"]),
        ...siteRecord("NATAA-ID-G112", ["Nature Hideaways", "Riverside Retreats"]),
        ...siteRecord("NATAA-ID-G137", ["Nature Hideaways", "Riverside Retreats"]),
      ],
      note: "Eco describes this collection’s nature-led focus, not an environmental certification. Confirm accommodation and retreat availability directly with each host.",
    },
  ],
};
