import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { HubApplication } from "@/verticals/manufacturing/hub/application";

export const Route = createFileRoute("/manufacturing/operator/professional")({
  head: () => ({ meta: [{ title: "Professional application | Beldium Manufacturing Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Professional application"
      subtitle="Your 12 stage professional application"
    >
      <HubApplication kind="professional" />
    </AppShell>
  );
}
