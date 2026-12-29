import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { AccessManagement } from "@/verticals/manufacturing/access-screens";

export const Route = createFileRoute("/manufacturing/partner/access")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Professional access | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Professional access"
      subtitle="Applications, invitations, eligibility records and assignments"
    >
      <AccessManagement tab={tab ?? ""} />
    </AppShell>
  );
}
