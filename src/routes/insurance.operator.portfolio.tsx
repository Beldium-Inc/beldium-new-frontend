import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { PORTFOLIO_TABS, Portfolio } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/portfolio")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Portfolio | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (PORTFOLIO_TABS as readonly string[]).includes(tab) ? tab : PORTFOLIO_TABS[0]!;
  return (
    <AppShell role="operator" title="Portfolio" subtitle="Exposure, performance and reinsurance">
      <Portfolio tab={active} />
    </AppShell>
  );
}
