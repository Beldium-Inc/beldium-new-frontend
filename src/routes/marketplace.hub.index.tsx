import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { HubOverview } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/")({
  head: () => ({ meta: [{ title: "Overview | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell title="Marketplace Hub" subtitle="Institutional mineral procurement">
      <HubOverview />
    </AppShell>
  );
}
