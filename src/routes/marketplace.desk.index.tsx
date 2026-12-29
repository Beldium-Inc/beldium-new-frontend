import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskOverview } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/")({
  head: () => ({ meta: [{ title: "Overview | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      title="Marketplace compliance"
      subtitle="Buyer institutional eligibility and purchasing capacity"
    >
      {(seat) => <DeskOverview seat={seat} />}
    </AppShell>
  );
}
