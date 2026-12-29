import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { DESK_SETTINGS, DeskSettings, type DeskSetting } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/partner/settings")({
  head: () => ({ meta: [{ title: "Settings | Beldium Finance Compliance" }] }),
  validateSearch: (s: Record<string, unknown>): { tab?: DeskSetting } =>
    DESK_SETTINGS.includes(s["tab"] as DeskSetting) ? { tab: s["tab"] as DeskSetting } : {},
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Settings"
      subtitle="Methodology, references, requirements and integration"
      actions={<ReviewerSwitch seat="partner" />}
    >
      <DeskSettings tab={tab ?? DESK_SETTINGS[0]} />
    </AppShell>
  );
}
