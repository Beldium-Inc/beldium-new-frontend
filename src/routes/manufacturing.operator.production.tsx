import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubSectionPage } from "@/verticals/manufacturing/hub/hub";

export const Route = createFileRoute("/manufacturing/operator/production")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Production | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell role="operator" title="Production" subtitle="Planning, execution and quality release">
      <HubSectionPage section="Production" tab={tab ?? ""} />
    </AppShell>
  );
}
