import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskInstitutions } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/regulator/institutions")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Eligibility register | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell role="regulator" title="Eligibility register" subtitle="Read only">
      <DeskInstitutions seat="regulator" tab={tab ?? ""} />
    </AppShell>
  );
}
