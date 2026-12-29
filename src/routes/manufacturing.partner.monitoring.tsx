import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskMonitoring } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/partner/monitoring")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Monitoring | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Monitoring"
      subtitle="Restrictions, corrective actions, reassessment and appeals"
    >
      <DeskMonitoring seat="partner" tab={tab ?? ""} />
    </AppShell>
  );
}
