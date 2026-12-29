import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { CASE_TABS, DeskCasePage } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/partner/applications/$id")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Application review | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active = tab && (CASE_TABS as readonly string[]).includes(tab) ? tab : CASE_TABS[0]!;
  const { id } = Route.useParams();
  return (
    <AppShell
      role="partner"
      title="Application review"
      subtitle="Evidence, assessments and decision"
    >
      <DeskCasePage id={id} seat="partner" tab={active} />
    </AppShell>
  );
}
