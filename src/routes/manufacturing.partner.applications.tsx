import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskApplications } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/partner/applications")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Applications | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Applications"
      subtitle="Institutional applications from the Manufacturing Hub"
    >
      <DeskApplications tab={tab ?? ""} />
    </AppShell>
  );
}
