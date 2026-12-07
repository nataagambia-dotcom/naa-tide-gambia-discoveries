import { describe, expect, it } from "vitest";
import { riverWonderSite, wonders } from "@/lib/wonders";

describe("Wonders of The Gambia", () => {
  it("places River Gambia before stone circles and baobabs", () => {
    expect(wonders.map(wonder => wonder.id)).toEqual(["river", "stone-circles", "guardians", "niumi-biosphere", "roofs", "hidden-islands"]);
  });
  it("adds the roofs as a dedicated collection without changing existing identities", () => {
    const roofs = wonders.find(wonder => wonder.id === "roofs");
    expect(roofs?.path).toBe("/wonders/roofs-of-the-gambia");
    const niumi = wonders.find(wonder => wonder.id === "niumi-biosphere");
    expect(niumi && "siteKey" in niumi ? niumi.siteKey : null).toBe("NATAA-ID-D015");
    expect(riverWonderSite?.key).toBe("NATAA-ID-D014");
  });
  it("links the river to its unchanged Diamond identity", () => {
    const river = wonders[0];
    expect(river?.path).toBe("/sites/$siteId");
    expect(river?.path === "/sites/$siteId" ? river.siteKey : null).toBe("NATAA-ID-D014");
    expect(riverWonderSite?.registryId).toBe("NATAA ID-D014");
    expect(riverWonderSite?.classification).toBe("Diamond");
  });
});