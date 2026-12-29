import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { ActivateReviewer } from "@/verticals/warehousing/practice/reviewer";

export const Route = createFileRoute("/warehousing/partner/activate")({
  head: () => ({
    meta: [
      { title: "Activate invited reviewer profile | Beldium Warehousing Compliance" },
      {
        name: "description",
        content: "Activate an administrator-issued warehousing compliance reviewer invitation.",
      },
    ],
  }),
  component: () => (
    <AppShell
      role="partner"
      title="Activate invited reviewer profile"
      subtitle="Compliance access is restricted to authorized personnel"
    >
      <ActivateReviewer />
    </AppShell>
  ),
});
