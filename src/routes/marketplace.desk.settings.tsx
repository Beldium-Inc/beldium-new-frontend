import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskSettings } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/settings")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Settings | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Settings"
      subtitle="Profile, delegated authority, requirements and integration"
    >
      {(seat) => <DeskSettings seat={seat} tab={tab ?? ""} />}
    </AppShell>
  );
}
