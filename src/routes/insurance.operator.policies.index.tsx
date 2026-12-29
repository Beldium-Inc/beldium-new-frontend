import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { POLICY_TABS, Policies } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/policies/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Policies | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active = tab && (POLICY_TABS as readonly string[]).includes(tab) ? tab : POLICY_TABS[0]!;
  return (
    <AppShell role="operator" title="Policies" subtitle="Contracts, coverage and servicing">
      <Policies tab={active} />
    </AppShell>
  );
}
