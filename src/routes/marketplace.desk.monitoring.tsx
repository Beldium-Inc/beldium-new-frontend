import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskRegister } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/monitoring")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Monitoring | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Monitoring"
      subtitle="Continuous eligibility, utilisation, readiness and appeals"
    >
      {(seat) => <DeskRegister seat={seat} section="Monitoring" tab={tab ?? ""} />}
    </AppShell>
  );
}
