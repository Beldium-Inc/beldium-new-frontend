import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { ASSESSMENT_TABS, DeskAssessments } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/partner/assessments")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Assessments | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (ASSESSMENT_TABS as readonly string[]).includes(tab) ? tab : ASSESSMENT_TABS[0]!;
  return (
    <AppShell
      role="partner"
      title="Assessments"
      subtitle="Specialist findings and decision dossiers"
    >
      <DeskAssessments tab={active} />
    </AppShell>
  );
}
