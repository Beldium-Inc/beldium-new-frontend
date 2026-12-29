import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { BeldiumOnboarding } from "@/verticals/finance/onboarding";
import { PracticeBanner } from "@/shared/sectors/finance/kit";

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
      <div className="mb-6">
        <PracticeBanner>
          The finance service is not live yet, so this application stays in this browser tab only.
          Nothing is sent and no live verification runs.
        </PracticeBanner>
      </div>
      <BeldiumOnboarding platform="compliance" initialRegulatory={pathway === "regulatory"} />
    </AppShell>
  );
}
