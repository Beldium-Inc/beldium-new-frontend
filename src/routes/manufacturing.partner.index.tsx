import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskOverview } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/partner/")({
  head: () => ({
    meta: [{ title: "Manufacturing compliance | Beldium Manufacturing Compliance" }],
  }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="partner"
      title="Manufacturing compliance"
      subtitle="Applications, assessments, eligibility and monitoring"
    >
      <DeskOverview seat="partner" />
    </AppShell>
  );
}
