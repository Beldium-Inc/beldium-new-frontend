import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { InsuranceApplication } from "@/verticals/insurance/application";

export const Route = createFileRoute("/insurance/operator/application")({
  head: () => ({ meta: [{ title: "Institution application | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="operator"
      title="Institution application"
      subtitle="Your application to the insurance compliance desk"
    >
      <InsuranceApplication />
    </AppShell>
  );
}
