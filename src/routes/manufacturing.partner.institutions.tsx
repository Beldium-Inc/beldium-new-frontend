import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskInstitutions } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/partner/institutions")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Institutions | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      role="partner"
      title="Institutions"
      subtitle="Registers, approved scope and eligibility records"
    >
      <DeskInstitutions seat="partner" tab={tab ?? ""} />
    </AppShell>
  );
}
