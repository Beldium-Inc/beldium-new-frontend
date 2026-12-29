import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { MARKET_TABS, Marketplace } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/marketplace")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Marketplace | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active = tab && (MARKET_TABS as readonly string[]).includes(tab) ? tab : MARKET_TABS[0]!;
  return (
    <AppShell
      role="operator"
      title="Marketplace"
      subtitle="Requirements, underwriting and quotations"
    >
      <Marketplace tab={active} />
    </AppShell>
  );
}
