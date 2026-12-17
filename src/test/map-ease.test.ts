import { describe, expect, it } from "vitest";
import { nearestWithin } from "@/components/discover/atlas-layout";

const towns = [
  { name: "Banjul", dot: [100, 100] as const },
  { name: "Bakau", dot: [130, 100] as const },
  { name: "Basse", dot: [900, 300] as const },
];

describe("homepage map taps", () => {
  it("picks the nearest town when a tap lands beside its dot", () => {
    expect(nearestWithin(towns, 112, 104, 60)?.name).toBe("Banjul");
    expect(nearestWithin(towns, 121, 96, 60)?.name).toBe("Bakau");
  });
  it("picks nothing when no town is within reach", () => {
    expect(nearestWithin(towns, 500, 200, 60)).toBeUndefined();
  });
});
