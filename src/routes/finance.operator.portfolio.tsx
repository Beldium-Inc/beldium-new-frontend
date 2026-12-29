import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { Portfolio } from "@/verticals/finance/hub/lists";

export const Route = createFileRoute("/finance/operator/portfolio")({
  head: () => ({ meta: [{ title: "Portfolio | Beldium Finance Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Portfolio"
      subtitle="Exposure, risk and repayments across active facilities"
      actions={<RoleSwitch />}
    >
      <Portfolio />
    </AppShell>
  );
}
