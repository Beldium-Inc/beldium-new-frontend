import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { SettingsPage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/settings")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Settings | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell title="Settings" subtitle="Organisation, preferences, compliance and capacity">
      <SettingsPage tab={tab} />
    </AppShell>
  );
}
