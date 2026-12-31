import { describe, expect, it } from "vitest";
import { plannerStepReady } from "./planner-step";

const empty = { step: 0, selectedAnswers: 0, locationReady: false, selectedExperiences: 0, faithRequired: false, hasFaith: false };
describe("current-question Continue and Discover visibility", () => {
  for (const step of [0, 1, 2, 3]) {
    it(`hides the action before a selection in step ${step + 1}`, () => {
      expect(plannerStepReady({ ...empty, step })).toBe(false);
    });
  }
  for (const step of [0, 2, 3]) {
    it(`reveals the action for a selection in step ${step + 1} and hides it after removal`, () => {
      expect(plannerStepReady({ ...empty, step, selectedAnswers: 1 })).toBe(true);
      expect(plannerStepReady({ ...empty, step, selectedAnswers: 0 })).toBe(false);
    });
  }
  it("keeps valid independent location choices sufficient", () => {
    expect(plannerStepReady({ ...empty, step: 1, locationReady: true })).toBe(true);
  });
  it("does not use an earlier location selection to reveal Discover", () => {
    expect(plannerStepReady({ ...empty, step: 3, locationReady: true })).toBe(false);
  });
  it("allows an explicitly chosen cultural experience", () => {
    expect(plannerStepReady({ ...empty, step: 3, selectedExperiences: 1 })).toBe(true);
  });
  it("waits for the required religion after choosing Spiritual Discovery", () => {
    expect(plannerStepReady({ ...empty, step: 3, selectedAnswers: 1, faithRequired: true })).toBe(false);
    expect(plannerStepReady({ ...empty, step: 3, selectedAnswers: 1, faithRequired: true, hasFaith: true })).toBe(true);
  });
});