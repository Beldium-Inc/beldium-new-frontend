import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { CaseRegister } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/partner/applications")({
  head: () => ({ meta: [{ title: "Applications | Beldium Finance Compliance" }] }),
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" && s["filter"] ? { filter: s["filter"] } : {},
  component: Page,
});

function Page() {
  const { filter } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Applications"
      subtitle="Onboarding applications and preliminary review"
      actions={<ReviewerSwitch seat="partner" />}
    >
      <CaseRegister seat="partner" page="Applications" filter={filter ?? "All"} />
    </AppShell>
  );
}
