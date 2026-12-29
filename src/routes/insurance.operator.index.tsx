import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/insurance/app-shell";
import { HubOverview } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/")({
  head: () => ({ meta: [{ title: "Overview | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Insurance Hub"
      subtitle="Underwriting, policies, claims and portfolio"
    >
      <HubOverview />
    </AppShell>
  );
}
