import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskRegister } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/institutions")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Institutions | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Institutions"
      subtitle="Buyer eligibility, purchasing capacity and participation records"
    >
      {(seat) => <DeskRegister seat={seat} section="Institutions" tab={tab ?? ""} />}
    </AppShell>
  );
}
