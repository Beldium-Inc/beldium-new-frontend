import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskSettings } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/partner/settings")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Settings | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Settings"
      subtitle="Your professional record, libraries, integration and audit"
    >
      <DeskSettings tab={tab ?? ""} />
    </AppShell>
  );
}
