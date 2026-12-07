import { describe, expect, it } from "vitest";
import { chefReadings, chefStories, chefsHeroPhoto, gambiaCookbook } from "@/lib/sustainable-chefs";

const officialPdf = "https://mecs.org.uk/wp-content/uploads/2026/10/The-Gambia-eCookbook.pdf";

describe("Sustainable Gambian chefs", () => {
  it("keeps the five sourced profiles distinct and supplies an eco-story theme for each", () => {
    expect(chefStories.map(story => story.id)).toEqual(["ida-cham-njai", "bakary-manneh", "baboucar-saho", "fandema-cooks", "team-gambia"]);
    for (const story of chefStories) {
      expect(story.tags.length).toBeGreaterThan(0);
      expect(story.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(story.photo.credit.length).toBeGreaterThan(10);
      expect(story.photo.source).toMatch(/^https:\/\//);
      expect(story.source.url).toMatch(/^https:\/\//);
    }
  });

  it("uses only the official MECS cookbook page and PDF rather than a NaTAA-hosted copy", () => {
    expect(gambiaCookbook.pdfUrl).toBe(officialPdf);
    expect(gambiaCookbook.pageUrl).toBe("https://mecs.org.uk/newly-launched-ecookbook-showcases-benefits-of-ecooking-to-rural-communities-in-the-gambia/");
    expect(gambiaCookbook.pdfUrl.startsWith("/")).toBe(false);
  });

  it("credits the real cover and publisher photographs", () => {
    expect(chefsHeroPhoto.credit).toContain("International Trade Centre");
    expect(gambiaCookbook.photo.credit).toContain("Michi Mathias");
    expect(gambiaCookbook.photo.credit).toContain("Emmanuel Adomako");
  });

  it("provides dated further reading for all five source collections", () => {
    expect(chefReadings).toHaveLength(5);
    expect(chefReadings.filter(reading => reading.year === 2024)).toHaveLength(2);
    expect(chefReadings.filter(reading => reading.year === 2026)).toHaveLength(2);
    expect(chefReadings.every(reading => reading.url?.startsWith("https://"))).toBe(true);
  });
});
