import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubApplication } from "@/verticals/manufacturing/hub/application";

export const Route = createFileRoute("/manufacturing/operator/application")({
  head: () => ({ meta: [{ title: "Institution application | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Institution application"
      subtitle="Your 18 stage application to the manufacturing compliance desk"
    >
      <HubApplication kind="institution" />
    </AppShell>
  );
}
