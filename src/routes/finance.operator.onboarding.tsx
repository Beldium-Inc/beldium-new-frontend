import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { InstitutionApplication } from "@/verticals/finance/hub/application";

export const Route = createFileRoute("/finance/operator/onboarding")({
  head: () => ({ meta: [{ title: "Institution application | Beldium Finance Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Institution application"
      subtitle="Ten steps, then independent review by Beldium compliance"
      actions={<RoleSwitch />}
    >
      <InstitutionApplication />
    </AppShell>
  );
}
