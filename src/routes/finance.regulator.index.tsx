import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/finance/app-shell";
import { ComplianceDashboard } from "@/verticals/finance/compliance-dashboard";

export const Route = createFileRoute("/finance/regulator/")({
  head: () => ({
    meta: [{ title: "Regulatory oversight | Beldium Finance Compliance" }],
  }),
  component: RegulatorDashboardPage,
});

function RegulatorDashboardPage() {
  return (
    <AppShell
      role="regulator"
      title="Finance regulatory oversight"
      subtitle="Read-only view of financing institution verification"
    >
      <ComplianceDashboard readOnly />
    </AppShell>
  );
}
