import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { ProfessionalAccess } from "@/verticals/marketplace/desk/access-screens";

export const Route = createFileRoute("/marketplace/desk/access")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Professional access | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Professional access"
      subtitle="Invitations, onboarding, verification and assessment entitlement"
    >
      {(seat) => <ProfessionalAccess seat={seat} tab={tab ?? ""} />}
    </AppShell>
  );
}
