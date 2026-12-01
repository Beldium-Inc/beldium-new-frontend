import { createFileRoute } from "@tanstack/react-router";
import { CheckCheck } from "lucide-react";
import { AppShell } from "@/verticals/logistics/AppShell";
import { PageHeader } from "@/verticals/logistics/bits";
import { NotificationList } from "@/verticals/logistics/notification-list";
import { useApp } from "@/verticals/logistics/store";

export const Route = createFileRoute("/logistics/operator/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications | Beldium Compliance Operations" },
      {
        name: "description",
        content:
          "Platform alerts for compliance operators: new applications, expiries and SLA risks.",
      },
      { property: "og:title", content: "Notifications | Beldium Compliance Operations" },
      { property: "og:description", content: "Compliance alerts and monitoring notices." },
    ],
  }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const { markAllRead } = useApp();

  return (
    <AppShell
      role="operator"
      breadcrumbs={[
        { label: "Compliance Operations", to: "/logistics/operator" },
        { label: "Notifications" },
      ]}
    >
      <PageHeader
        title="Notifications"
        description="New applications, new uploads, responses and monitoring alerts. Open one to go straight to it."
        actions={
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50"
          >
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </button>
        }
      />
      <NotificationList side="operator" />
    </AppShell>
  );
}
