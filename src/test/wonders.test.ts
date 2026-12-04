import { describe, expect, it } from "vitest";
import { riverWonderSite, wonders } from "@/lib/wonders";

describe("Wonders of The Gambia", () => {
  it("places River Gambia before stone circles and baobabs", () => {
    expect(wonders.map(wonder => wonder.id)).toEqual(["river", "stone-circles", "guardians"]);
  });
  it("links the river to its unchanged Diamond identity", () => {
    const river = wonders[0];
    expect(river?.path).toBe("/sites/$siteId");
    expect(river?.path === "/sites/$siteId" ? river.siteKey : null).toBe("NATAA-ID-D014");
    expect(riverWonderSite?.registryId).toBe("NATAA ID-D014");
    expect(riverWonderSite?.classification).toBe("Diamond");
  });
});