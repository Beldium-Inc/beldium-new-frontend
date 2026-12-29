import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubSectionPage } from "@/verticals/manufacturing/hub/hub";

export const Route = createFileRoute("/manufacturing/operator/intelligence")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Intelligence | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="operator"
      title="Intelligence"
      subtitle="Capacity, yield, readiness and integration"
    >
      <HubSectionPage section="Intelligence" tab={tab ?? ""} />
    </AppShell>
  );
}
