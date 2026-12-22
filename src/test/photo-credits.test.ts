import { describe, expect, it } from "vitest";
import { tourismSites } from "@/lib/tourism";

describe("Place photographs", () => {
  it("gives every place at least one photograph with a credit", () => {
    for (const site of tourismSites) {
      expect(site.photos.length, site.title).toBeGreaterThan(0);
      for (const photo of site.photos) expect(photo.credit.trim(), site.title).not.toBe("");
    }
  });

  it("links every Wikimedia photograph to its source page", () => {
    for (const site of tourismSites) for (const photo of site.photos) {
      if (/wikimedia\.org/.test(photo.url)) expect(photo.source, site.title).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    }
  });

  it("uses no AI-made illustration and no image known to show something else", () => {
    const wrong = /AI-generated|HMNZS|Brooklyn|Mangalore|Stamp_of_Gambia|ECHO_Gambia|natural_history_of_the_ducks|Alcedinidae/;
    for (const site of tourismSites) for (const photo of site.photos) expect(`${photo.credit} ${photo.source ?? ""}`, site.title).not.toMatch(wrong);
  });

  it("labels stand-in landscapes honestly", () => {
    for (const site of tourismSites) for (const photo of site.photos) {
      if (/not a photograph of/.test(photo.alt)) expect(photo.credit).toMatch(/Representative .*, not this (place|island)/);
    }
  });
});
