import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { RoleSwitch } from "@/verticals/finance/hub/overview";
import { HubSettings, SETTINGS_TABS, type SettingsTab } from "@/verticals/finance/hub/institution";

export const Route = createFileRoute("/finance/operator/settings")({
  head: () => ({ meta: [{ title: "Settings | Beldium Finance Hub" }] }),
  validateSearch: (s: Record<string, unknown>): { tab?: SettingsTab } =>
    SETTINGS_TABS.includes(s["tab"] as SettingsTab) ? { tab: s["tab"] as SettingsTab } : {},
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="operator"
      title="Settings"
      subtitle="Institution profile, financing mandates and team access"
      actions={<RoleSwitch />}
    >
      <HubSettings tab={tab ?? SETTINGS_TABS[0]} />
    </AppShell>
  );
}
