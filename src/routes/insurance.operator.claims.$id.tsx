import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/insurance/app-shell";
import { ClaimRecord } from "@/verticals/insurance/hub";

export const Route = createFileRoute("/insurance/operator/claims/$id")({
  head: () => ({ meta: [{ title: "Claim | Beldium Insurance" }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell role="operator" title="Claim" subtitle="Claim and loss assessment">
      <ClaimRecord id={id} />
    </AppShell>
  );
}
