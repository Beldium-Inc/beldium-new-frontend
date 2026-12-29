import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { DeskOverview } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/regulator/")({
  head: () => ({ meta: [{ title: "Finance regulatory oversight | Beldium Finance Compliance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="regulator"
      title="Finance regulatory oversight"
      subtitle="Read only view of financing institution verification"
      actions={<ReviewerSwitch seat="regulator" />}
    >
      <DeskOverview seat="regulator" />
    </AppShell>
  );
}
