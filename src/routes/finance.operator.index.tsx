import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/finance/app-shell";
import { InstitutionDashboard } from "@/verticals/finance/institution-dashboard";

export const Route = createFileRoute("/finance/operator/")({
  head: () => ({
    meta: [{ title: "Institution workspace | Beldium Finance Hub" }],
  }),
  component: OperatorDashboardPage,
});

function OperatorDashboardPage() {
  return (
    <AppShell
      role="operator"
      title="Institution workspace"
      subtitle="Opportunities, due diligence, offers, collateral and compliance"
    >
      <InstitutionDashboard />
    </AppShell>
  );
}
