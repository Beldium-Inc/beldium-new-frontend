import { createFileRoute } from "@tanstack/react-router";
import { CheckCheck } from "lucide-react";
import { AppShell } from "@/verticals/logistics/AppShell";
import { PageHeader } from "@/verticals/logistics/bits";
import { NotificationList } from "@/verticals/logistics/notification-list";
import { useApp } from "@/verticals/logistics/store";

export const Route = createFileRoute("/logistics/partner/activity")({
  head: () => ({
    meta: [
      { title: "Notifications | Beldium Logistics Partner Portal" },
      {
        name: "description",
        content: "Messages from Beldium compliance about your company's application.",
      },
      { property: "og:title", content: "Notifications | Beldium Logistics Partner Portal" },
      {
        property: "og:description",
        content: "Information requests, document reviews and decisions.",
      },
    ],
  }),
  component: ActivityPage,
});

function ActivityPage() {
  const { myCompany, markAllRead } = useApp();

  return (
    <AppShell
      role="partner"
      breadcrumbs={[
        { label: myCompany?.name ?? "Your company", to: "/logistics/partner" },
        { label: "Notifications" },
      ]}
    >
      <PageHeader
        title="Notifications"
        description="What Beldium compliance has asked for, reviewed and decided. Open one to act on it."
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
      <NotificationList side="partner" />
    </AppShell>
  );
}
