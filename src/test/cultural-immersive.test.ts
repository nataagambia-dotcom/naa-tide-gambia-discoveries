import { describe, expect, it } from "vitest";
import { bookingErrors, bookingSummary, collectionMeta, emptyBooking, expModes, findExperiences, interests, validateImmersiveSearch } from "@/lib/cultural-immersive";
import { expCollections, findExp, traditional } from "@/lib/experience";

const valid = () => ({ ...emptyBooking("NATAA-EXP001", "experience"), date: "2027-01-10", name: "Awa Jallow", email: "awa@example.com" });

describe("Cultural Immersive Experiences", () => {
  it("presents every existing collection and keeps all experience IDs", () => {
    expect(expCollections.map(c => c.code).every(code => collectionMeta[code])).toBe(true);
    expect(findExperiences({}).map(e => e.id)).toEqual(traditional.map(e => e.id));
  });
  it("searches by name, NaTAA ID in any format and bare number", () => {
    for (const q of ["NATAA-EXP132", "nataa exp 132", "132"]) expect(findExperiences({ q }).map(e => e.id)).toEqual(["NATAA-EXP132"]);
    expect(findExperiences({ q: "domoda" }).some(e => e.id === "NATAA-EXP019")).toBe(true);
  });
  it("gives every interest real experiences and limits Learn to Cook to hands-on cooking", () => {
    for (const interest of interests) expect(findExperiences({ interest: interest.slug }).length, interest.slug).toBeGreaterThan(0);
    const cook = findExperiences({ interest: "learn-to-cook" });
    expect(cook.every(e => e.collection === "B" && expModes(e).includes("hands"))).toBe(true);
    expect(findExperiences({ interest: "games-sports" }).map(e => e.id)).toEqual(["NATAA-EXP132"]);
  });
  it("filters by participation preference without offering unconfirmed hands-on sessions", () => {
    const wedding = findExp("nataa-exp001"), batik = findExp("nataa-exp099");
    expect(wedding && expModes(wedding)).toEqual(["experience", "learn"]);
    expect(batik && expModes(batik)).toContain("hands");
    expect(findExperiences({ interest: "celebrations", mode: "hands" }).map(e => e.id)).toEqual(["NATAA-EXP016", "NATAA-EXP017", "NATAA-EXP018"]);
  });
  it("ignores unknown interests and modes in shared links", () => {
    expect(validateImmersiveSearch({ interest: "nope", mode: "fly", q: "kora" })).toEqual({ q: "kora" });
  });
  it("requires an experience, a preference, a date, contact details and at least one adult", () => {
    expect(bookingErrors(valid())).toEqual([]);
    expect(bookingErrors(emptyBooking())).toHaveLength(5);
    expect(bookingErrors({ ...valid(), adults: 0 })).toEqual(["At least one adult is required."]);
    expect(bookingErrors({ ...valid(), mode: "" })).toEqual(["Please choose how you would like to experience this."]);
  });
  it("accepts several experiences in one request but never the same one twice", () => {
    const multi = { ...valid(), extras: [{ experienceId: "NATAA-EXP099", mode: "hands" as const }, { experienceId: "NATAA-EXP072", mode: "learn" as const }] };
    expect(bookingErrors(multi)).toEqual([]);
    const text = bookingSummary(multi);
    expect(text).toContain("(NATAA-EXP001) — Just Experience");
    expect(text).toContain("2. Experience the Art of Gambian Batik (NATAA-EXP099) — Get Hands-On");
    expect(text).toContain("not a confirmed booking");
    expect(bookingErrors({ ...valid(), extras: [{ experienceId: "NATAA-EXP001", mode: "learn" }] })).toEqual(["Each experience can be added only once."]);
    expect(bookingErrors({ ...valid(), extras: [{ experienceId: "", mode: "learn" }] })).toEqual(["Select an experience for each additional row, or remove it."]);
  });
});
