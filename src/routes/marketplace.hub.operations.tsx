import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { OperationsPage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/operations")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Operations view | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Operations view (demonstration)"
      subtitle="How Beldium's Marketplace Operations Hub sees procurement"
      mode="operations"
    >
      <OperationsPage tab={tab} />
    </AppShell>
  );
}
