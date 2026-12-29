import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { PolicyRecord } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/policies/$id")({
  head: () => ({ meta: [{ title: "Policy | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell role="operator" title="Policy" subtitle="Contract and coverage record">
      <PolicyRecord id={id} />
    </AppShell>
  );
}
