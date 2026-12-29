import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubOverview } from "@/verticals/manufacturing/hub/hub";

export const Route = createFileRoute("/manufacturing/operator/")({
  head: () => ({ meta: [{ title: "Overview | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Manufacturing Hub"
      subtitle="Procurement, production, quality release and dispatch"
    >
      <HubOverview />
    </AppShell>
  );
}
