import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { HubCompliance } from "@/verticals/finance/hub/institution";

export const Route = createFileRoute("/finance/operator/compliance")({
  head: () => ({ meta: [{ title: "Compliance | Beldium Finance Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Compliance"
      subtitle="Your institution's verification, evidence and conditions"
      actions={<RoleSwitch />}
    >
      <HubCompliance />
    </AppShell>
  );
}
