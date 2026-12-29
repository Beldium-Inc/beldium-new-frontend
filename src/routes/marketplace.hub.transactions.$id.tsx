import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { TransactionRecord } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/transactions/$id")({
  head: () => ({ meta: [{ title: "Transaction | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell title="Transaction Passport" subtitle="Milestones, delivery, payments and settlement">
      <TransactionRecord id={id} />
    </AppShell>
  );
}
