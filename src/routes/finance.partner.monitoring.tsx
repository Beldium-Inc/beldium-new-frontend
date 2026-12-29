import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { DeskMonitoring } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/partner/monitoring")({
  head: () => ({ meta: [{ title: "Monitoring | Beldium Finance Compliance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="partner"
      title="Monitoring"
      subtitle="Continuing eligibility and corrective action"
      actions={<ReviewerSwitch seat="partner" />}
    >
      <DeskMonitoring seat="partner" />
    </AppShell>
  );
}
