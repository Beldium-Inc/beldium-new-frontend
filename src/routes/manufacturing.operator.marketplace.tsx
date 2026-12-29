import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubSectionPage } from "@/verticals/manufacturing/hub/hub";

export const Route = createFileRoute("/manufacturing/operator/marketplace")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Marketplace | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="operator"
      title="Marketplace"
      subtitle="Opportunities, bids and mineral procurement"
    >
      <HubSectionPage section="Marketplace" tab={tab ?? ""} />
    </AppShell>
  );
}
