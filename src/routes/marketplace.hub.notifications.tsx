import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/marketplace/hub/app-shell";
import { NotificationsPage } from "@/verticals/marketplace/hub/hub";

export const Route = createFileRoute("/marketplace/hub/notifications")({
  head: () => ({ meta: [{ title: "Notifications | Beldium Marketplace Hub" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell title="Notifications" subtitle="Procurement, onboarding and transaction events">
      <NotificationsPage />
    </AppShell>
  );
}
