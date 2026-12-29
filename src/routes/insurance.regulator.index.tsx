import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { DeskOverview } from "@/verticals/insurance/desk";

export const Route = createFileRoute("/insurance/regulator/")({
  head: () => ({ meta: [{ title: "Oversight | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell role="regulator" title="Insurance oversight" subtitle="Read only">
      <DeskOverview seat="regulator" />
    </AppShell>
  );
}
