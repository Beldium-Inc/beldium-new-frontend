import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { CaseRegister } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/regulator/applications")({
  head: () => ({ meta: [{ title: "Institutions | Beldium Finance Compliance" }] }),
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" && s["filter"] ? { filter: s["filter"] } : {},
  component: Page,
});

function Page() {
  const { filter } = Route.useSearch();
  return (
    <AppShell
      role="regulator"
      title="Institutions"
      subtitle="Institution and professional register"
      actions={<ReviewerSwitch seat="regulator" />}
    >
      <CaseRegister seat="regulator" page="Applications" filter={filter ?? "All"} />
    </AppShell>
  );
}
