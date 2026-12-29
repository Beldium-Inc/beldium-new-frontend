import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { VerificationQueue } from "@/verticals/warehousing/practice/verification";

export const Route = createFileRoute("/warehousing/partner/information-requests")({
  head: () => ({
    meta: [
      { title: "Information requests | Beldium Warehousing Compliance" },
      {
        name: "description",
        content:
          "Information requests raised during warehousing verification and the operators' responses.",
      },
    ],
  }),
  component: () => (
    <AppShell
      role="partner"
      title="Information requests"
      subtitle="Requests raised by reviewers and operators' responses"
    >
      <VerificationQueue surface="requests" />
    </AppShell>
  ),
});
