import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { ApplicationPage } from "@/verticals/marketplace/hub/application";

export const Route = createFileRoute("/marketplace/hub/application")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Application | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Application and status"
      subtitle="Institutional onboarding and independent assessment"
    >
      <ApplicationPage tab={tab} />
    </AppShell>
  );
}
