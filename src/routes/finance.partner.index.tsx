import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { DeskOverview } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/partner/")({
  head: () => ({ meta: [{ title: "Finance compliance | Beldium Finance Compliance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="partner"
      title="Finance compliance"
      subtitle="Independent verification and continuing eligibility of financing institutions"
      actions={<ReviewerSwitch seat="partner" />}
    >
      <DeskOverview seat="partner" />
    </AppShell>
  );
}
