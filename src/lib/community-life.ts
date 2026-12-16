import { hostedCopy, hostedGroups, sportsHeritageLabel } from "./hosted-collections";
import type { StoryCollection } from "./story-collections";

/** Collection E: one group per experience; membership is explicit because the records carry no subsection. */
export const communityCollection: StoryCollection = {
  code: "E", variant: "themed", flat: true, noMosaic: true,
  groups: hostedGroups("E", "#3F6B1C", [["Village Life", "106"], ["Shared Meals", "107"], ["Traditional Farming", "108"], ["Fishing Traditions", "109"], ["Market Culture", "110"], ["Rural Livelihoods", "111"], ["Living Heritage", "112"]]),
  theme: { bg: "#29251d", glow: "#68513a", hero: "#201d17", eyebrow: "#8cdb46", orb: "#8cdb46", count: "#8cdb46", pill: "#332b20", "pill-line": "#a7987f", on: "#8cdb46", "on-ink": "#152014",
    card: "#29241c", "card-line": "#aa987a", "card-soft": "#c9ef9f", muted: "#cfc5b3", soft: "#c9ef9f", cols: "4", kicker: "#4a7222", deep: "#29251d", button: "#30452a", link: "#3f5f22", tint: "#e9f3df", "tint-line": "#527d26" },
  /** Quote supplied by the project owner for the traditional games experience. */
  infoBox: exp => exp.id === "NATAA-EXP112" ? { heading: "When we revive a game, we revive a culture", paragraphs: [
    "“When a sport disappears, it is like a language no longer spoken - its stories, values, and lessons risk being lost forever. When we revive a game, we revive a culture.”",
    "Khalil Ahmed Khan — President, ICTSG",
  ], sportsHeritage: sportsHeritageLabel } : undefined,
  copy: hostedCopy({ tag: "COLLECTION E", eyebrow: "Community Life & Rural Experiences", title: "In the compound.\nAround the bowl.\nAmong the people.",
    intro: "A rural window into everyday Gambian life.", allLabel: "All community life experiences" }),
};
