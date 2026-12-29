import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { IntelligencePage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/intelligence")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Intelligence | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell title="Intelligence" subtitle="Benchmark provenance and commercial intelligence">
      <IntelligencePage tab={tab} />
    </AppShell>
  );
}
