import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { TransactionPage } from "@/verticals/finance/hub/transaction";
import { STAGES, type StageName } from "@/verticals/finance/hub/domain";

export const Route = createFileRoute("/finance/operator/transactions/$id")({
  head: () => ({ meta: [{ title: "Transaction | Beldium Finance Hub" }] }),
  validateSearch: (s: Record<string, unknown>): { stage?: StageName } =>
    STAGES.includes(s["stage"] as StageName) ? { stage: s["stage"] as StageName } : {},
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  const { stage } = Route.useSearch();
  return (
    <AppShell
      role="operator"
      title="Transaction"
      subtitle="Commercial record, assessment, financing, execution and settlement"
      actions={<RoleSwitch />}
    >
      <TransactionPage id={id} stage={stage} />
    </AppShell>
  );
}
