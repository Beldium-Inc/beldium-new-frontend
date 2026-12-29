import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { TransactionsPage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/transactions/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Transactions | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell title="Transactions" subtitle="Commitments, execution and settlement">
      <TransactionsPage tab={tab} />
    </AppShell>
  );
}
