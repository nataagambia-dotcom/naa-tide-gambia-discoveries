import { describe, expect, it } from "vitest";
import { monthSlides } from "@/lib/month-presentation";
describe("Selected month spotlight", () => {
  it("January contains only January, never February", () => {
    const slides = monthSlides(0);
    expect(slides.length).toBeGreaterThan(0);
    expect(slides.every(item => item.monthIndex === 0)).toBe(true);
    expect(slides.some(item => item.monthName === "February")).toBe(false);
  });
  it("changing to February replaces January listings", () => {
    const slides = monthSlides(1);
    expect(slides.length).toBeGreaterThan(0);
    expect(slides.every(item => item.monthIndex === 1)).toBe(true);
    expect(slides.some(item => item.monthName === "January")).toBe(false);
  });
});
