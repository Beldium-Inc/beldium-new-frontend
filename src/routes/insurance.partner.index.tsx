import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { DeskOverview } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/partner/")({
  head: () => ({ meta: [{ title: "Overview | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="partner"
      title="Insurance compliance"
      subtitle="Applications, assessments, eligibility and monitoring"
    >
      <DeskOverview seat="partner" />
    </AppShell>
  );
}
