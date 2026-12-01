import { ChallengeButton } from "@/components/challenge/ChallengeButton";

export function VisitAction({ siteKey }: { siteKey: string }) {
  return <ChallengeButton itemKey={siteKey} kind="site" />;
}
