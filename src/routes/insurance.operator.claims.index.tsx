import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { CLAIM_TABS, Claims } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/claims/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Claims | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active = tab && (CLAIM_TABS as readonly string[]).includes(tab) ? tab : CLAIM_TABS[0]!;
  return (
    <AppShell role="operator" title="Claims" subtitle="Incidents to settlement">
      <Claims tab={active} />
    </AppShell>
  );
}
