import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { Marketplace } from "@/verticals/finance/hub/lists";

export const Route = createFileRoute("/finance/operator/marketplace")({
  head: () => ({ meta: [{ title: "Marketplace | Beldium Finance Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Marketplace"
      subtitle="Financing opportunities from Beldium transaction passports"
      actions={<RoleSwitch />}
    >
      <Marketplace />
    </AppShell>
  );
}
