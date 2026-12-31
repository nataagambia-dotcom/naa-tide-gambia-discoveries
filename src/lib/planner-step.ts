/** Readiness belongs to the current question, never a general button click. */
export function plannerStepReady(choice: {
  step: number;
  selectedAnswers: number;
  locationReady: boolean;
  selectedExperiences: number;
  faithRequired: boolean;
  hasFaith: boolean;
}) {
  if (choice.step === 1) return choice.locationReady;
  if (choice.step === 3) {
    return (choice.selectedAnswers > 0 || choice.selectedExperiences > 0)
      && (!choice.faithRequired || choice.hasFaith);
  }
  return (choice.step === 0 || choice.step === 2) && choice.selectedAnswers > 0;
}