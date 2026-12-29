import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { MarketplacePage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/marketplace")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Marketplace | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell title="Marketplace" subtitle="Verified mineral supply and sector capabilities">
      <MarketplacePage tab={tab} />
    </AppShell>
  );
}
