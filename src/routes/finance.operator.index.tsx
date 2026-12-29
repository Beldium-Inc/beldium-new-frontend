import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { HubOverview } from "@/verticals/finance/hub/overview";

export const Route = createFileRoute("/finance/operator/")({
  head: () => ({ meta: [{ title: "Overview | Beldium Finance Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Overview"
      subtitle="Capital, opportunities and execution across your mineral financing"
      actions={<RoleSwitch />}
    >
      <HubOverview />
    </AppShell>
  );
}
