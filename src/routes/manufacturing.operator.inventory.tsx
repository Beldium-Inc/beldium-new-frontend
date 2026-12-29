import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubSectionPage } from "@/verticals/manufacturing/hub/hub";

export const Route = createFileRoute("/manufacturing/operator/inventory")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Inventory | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="operator"
      title="Inventory"
      subtitle="Receiving, custody, passports and dispatch"
    >
      <HubSectionPage section="Inventory" tab={tab ?? ""} />
    </AppShell>
  );
}
