import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { DeskMonitoring, MONITORING_TABS } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/regulator/monitoring")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Monitoring | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (MONITORING_TABS as readonly string[]).includes(tab) ? tab : MONITORING_TABS[0]!;
  return (
    <AppShell role="regulator" title="Monitoring" subtitle="Read only">
      <DeskMonitoring seat="regulator" tab={active} />
    </AppShell>
  );
}
