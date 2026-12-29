import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { RfqRecord } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/rfqs/$id")({
  head: () => ({ meta: [{ title: "RFQ | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell title="Request for Quotation" subtitle="Sector progress, quotation and revision">
      <RfqRecord id={id} />
    </AppShell>
  );
}
