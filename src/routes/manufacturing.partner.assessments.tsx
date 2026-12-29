import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskAssessments } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/partner/assessments")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Assessments | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Assessments"
      subtitle="Specialist assessments, capacity and eligibility decisions"
    >
      <DeskAssessments tab={tab ?? ""} />
    </AppShell>
  );
}
