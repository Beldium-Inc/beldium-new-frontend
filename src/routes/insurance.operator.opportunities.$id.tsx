import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { OpportunityRecord } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/opportunities/$id")({
  head: () => ({ meta: [{ title: "Opportunity | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell role="operator" title="Opportunity" subtitle="Underwriting case and risk passport">
      <OpportunityRecord id={id} />
    </AppShell>
  );
}
