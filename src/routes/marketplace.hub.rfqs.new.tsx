import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { RfqNew } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/rfqs/new")({
  validateSearch: (search: Record<string, unknown>): { site?: string; edit?: string } => ({
    ...(typeof search["site"] === "string" ? { site: search["site"] } : {}),
    ...(typeof search["edit"] === "string" ? { edit: search["edit"] } : {}),
  }),
  head: () => ({ meta: [{ title: "Create RFQ | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { site, edit } = Route.useSearch();
  return (
    <AppShell
      title="Create RFQ"
      subtitle="One request for mineral supply and every required service"
    >
      <RfqNew key={`${site ?? ""}-${edit ?? ""}`} site={site} edit={edit} />
    </AppShell>
  );
}
