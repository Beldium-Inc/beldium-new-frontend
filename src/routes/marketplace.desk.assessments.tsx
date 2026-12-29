import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskRegister } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/assessments")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Assessments | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell title="Assessments" subtitle="Independent findings per assessment gate">
      {(seat) => <DeskRegister seat={seat} section="Assessments" tab={tab ?? ""} />}
    </AppShell>
  );
}
