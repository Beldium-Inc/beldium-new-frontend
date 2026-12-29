import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { HubSettings, SETTINGS_TABS } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/settings")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Settings | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (SETTINGS_TABS as readonly string[]).includes(tab) ? tab : SETTINGS_TABS[0]!;
  return (
    <AppShell
      role="operator"
      title="Settings"
      subtitle="Institution, products, roles and compliance"
    >
      <HubSettings tab={active} />
    </AppShell>
  );
}
