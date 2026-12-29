import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskMonitoring } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/regulator/monitoring")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Monitoring | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell role="regulator" title="Monitoring" subtitle="Read only">
      <DeskMonitoring seat="regulator" tab={tab ?? ""} />
    </AppShell>
  );
}
