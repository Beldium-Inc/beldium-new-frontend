import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskCase } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/applications/$id")({
  validateSearch: (search: Record<string, unknown>): { gate?: string } =>
    typeof search["gate"] === "string" ? { gate: search["gate"] } : {},
  head: () => ({ meta: [{ title: "Buyer case | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  const { gate } = Route.useSearch();
  return (
    <AppShell title={`Case IBAR-${id}`} subtitle="Buyer institution assessment">
      {(seat) => <DeskCase seat={seat} id={id} {...(gate ? { gate } : {})} />}
    </AppShell>
  );
}
