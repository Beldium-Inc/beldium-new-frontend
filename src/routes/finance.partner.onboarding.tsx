import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/finance/app-shell";
import { BeldiumOnboarding } from "@/verticals/finance/onboarding";

export const Route = createFileRoute("/finance/partner/onboarding")({
  validateSearch: (search: Record<string, unknown>): { pathway: "regulatory" | "compliance" } => ({
    pathway: search["pathway"] === "regulatory" ? "regulatory" : "compliance",
  }),
  head: () => ({
    meta: [{ title: "Firm application | Beldium Finance Compliance" }],
  }),
  component: FirmOnboardingPage,
});

function FirmOnboardingPage() {
  const { pathway } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Finance compliance firm application"
      subtitle="Ten sections, with the regulatory pathway where it applies"
    >
      <BeldiumOnboarding platform="compliance" initialRegulatory={pathway === "regulatory"} />
    </AppShell>
  );
}
