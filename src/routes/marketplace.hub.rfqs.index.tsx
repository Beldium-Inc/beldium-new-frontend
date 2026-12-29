import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { RfqList } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/rfqs/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Requests for Quotation | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell title="Requests for Quotation" subtitle="Your institutional procurement requests">
      <RfqList tab={tab} />
    </AppShell>
  );
}
