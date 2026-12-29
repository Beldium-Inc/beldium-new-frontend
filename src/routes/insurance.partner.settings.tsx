import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { DESK_SETTINGS_TABS, DeskSettings } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/partner/settings")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Settings | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (DESK_SETTINGS_TABS as readonly string[]).includes(tab) ? tab : DESK_SETTINGS_TABS[0]!;
  return (
    <AppShell role="partner" title="Settings" subtitle="Roles, evidence rules and audit">
      <DeskSettings tab={active} />
    </AppShell>
  );
}
