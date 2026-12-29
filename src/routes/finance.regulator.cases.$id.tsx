import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/finance/app-shell";
import { ReviewerSwitch } from "@/verticals/finance/compliance/desk";
import { CASE_TABS, CasePage, type CaseTab } from "@/verticals/finance/compliance/desk";

export const Route = createFileRoute("/finance/regulator/cases/$id")({
  head: () => ({ meta: [{ title: "Compliance case | Beldium Finance Compliance" }] }),
  validateSearch: (s: Record<string, unknown>): { tab?: CaseTab } =>
    CASE_TABS.includes(s["tab"] as CaseTab) ? { tab: s["tab"] as CaseTab } : {},
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="regulator"
      title="Compliance case"
      subtitle="Evidence, assessments, conditions and eligibility"
      actions={<ReviewerSwitch seat="regulator" />}
    >
      <CasePage seat="regulator" id={id} tab={tab ?? CASE_TABS[0]} />
    </AppShell>
  );
}
