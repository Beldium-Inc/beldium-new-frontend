import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { APPLICATION_TABS } from "@/shared/sectors/insurance/compliance-domain";
import { DeskApplications } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/partner/applications/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Applications | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (APPLICATION_TABS as readonly string[]).includes(tab) ? tab : APPLICATION_TABS[0]!;
  return (
    <AppShell
      role="partner"
      title="Applications"
      subtitle="Institution and professional applications"
    >
      <DeskApplications tab={active} />
    </AppShell>
  );
}
