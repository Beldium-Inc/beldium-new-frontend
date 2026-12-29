import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { Register } from "@/verticals/finance/hub/lists";

export const Route = createFileRoute("/finance/operator/transactions/")({
  head: () => ({ meta: [{ title: "Transactions | Beldium Finance Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Transactions"
      subtitle="Origination, assessment, financing, execution and settlement"
      actions={<RoleSwitch />}
    >
      <Register />
    </AppShell>
  );
}
