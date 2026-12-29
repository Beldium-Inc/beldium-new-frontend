import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { CASE_TABS, DeskCasePage } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/regulator/institutions/$id")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Institution record | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active = tab && (CASE_TABS as readonly string[]).includes(tab) ? tab : CASE_TABS[0]!;
  const { id } = Route.useParams();
  return (
    <AppShell role="regulator" title="Institution record" subtitle="Read only">
      <DeskCasePage id={id} seat="regulator" tab={active} />
    </AppShell>
  );
}
