import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/finance/app-shell";
import { BeldiumOnboarding } from "@/verticals/finance/onboarding";

export const Route = createFileRoute("/finance/operator/onboarding")({
  head: () => ({
    meta: [{ title: "Institution application | Beldium Finance Hub" }],
  }),
  component: InstitutionOnboardingPage,
});

function InstitutionOnboardingPage() {
  return (
    <AppShell
      role="operator"
      title="Institution application"
      subtitle="Twelve sections reviewed by an independent finance compliance partner"
    >
      <BeldiumOnboarding platform="finance" />
    </AppShell>
  );
}
