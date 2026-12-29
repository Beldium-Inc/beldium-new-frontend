import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { DeskOverview } from "@/verticals/manufacturing/desk";

export const Route = createFileRoute("/manufacturing/regulator/")({
  head: () => ({ meta: [{ title: "Manufacturing oversight | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell role="regulator" title="Manufacturing oversight" subtitle="Read only">
      <DeskOverview seat="regulator" />
    </AppShell>
  );
}
