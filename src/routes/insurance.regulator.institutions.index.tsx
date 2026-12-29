import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { DeskInstitutions, INSTITUTION_TABS } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/regulator/institutions/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Institutions | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  const active =
    tab && (INSTITUTION_TABS as readonly string[]).includes(tab) ? tab : INSTITUTION_TABS[0]!;
  return (
    <AppShell role="regulator" title="Institutions" subtitle="Eligibility register, read only">
      <DeskInstitutions seat="regulator" tab={active} />
    </AppShell>
  );
}
