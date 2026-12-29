import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { CaseRegister } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/partner/assessments")({
  head: () => ({ meta: [{ title: "Assessments | Beldium Finance Compliance" }] }),
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" && s["filter"] ? { filter: s["filter"] } : {},
  component: Page,
});

function Page() {
  const { filter } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Assessments"
      subtitle="Shared cases and independent assessment"
      actions={<ReviewerSwitch seat="partner" />}
    >
      <CaseRegister seat="partner" page="Assessments" filter={filter ?? "All"} />
    </AppShell>
  );
}
