import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/finance/app-shell";
import { ComplianceDashboard } from "@/verticals/finance/compliance-dashboard";

export const Route = createFileRoute("/finance/partner/")({
  head: () => ({
    meta: [{ title: "Oversight dashboard | Beldium Finance Compliance" }],
  }),
  component: PartnerDashboardPage,
});

function PartnerDashboardPage() {
  return (
    <AppShell
      role="partner"
      title="Finance compliance oversight"
      subtitle="Review financing institutions, resolve conditions and record verification"
    >
      <ComplianceDashboard readOnly={false} />
    </AppShell>
  );
}
