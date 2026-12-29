import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { SectorPartnerPage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/sector")({
  head: () => ({ meta: [{ title: "Sector partner view | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      title="Sector partner view (demonstration)"
      subtitle="How eligible sector partners see distributed requests"
      mode="sector"
    >
      <SectorPartnerPage />
    </AppShell>
  );
}
