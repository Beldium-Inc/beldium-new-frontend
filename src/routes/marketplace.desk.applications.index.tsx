import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/desk/app-shell";
import { DeskRegister } from "@/verticals/marketplace/desk/desk";

export const Route = createFileRoute("/marketplace/desk/applications/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({ meta: [{ title: "Applications | Beldium Marketplace Compliance" }] }),
  component: Page,
});

function Page() {
  const { tab } = Route.useSearch();
  return (
    <AppShell
      title="Applications"
      subtitle="Buyer institution applications and assessment referrals"
    >
      {(seat) => <DeskRegister seat={seat} section="Applications" tab={tab ?? ""} />}
    </AppShell>
  );
}
