import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { VerificationQueue } from "@/verticals/warehousing/practice/verification";

export const Route = createFileRoute("/warehousing/partner/verification/")({
  head: () => ({
    meta: [
      { title: "Verification engine | Beldium Warehousing Compliance" },
      {
        name: "description",
        content:
          "Independent verification of warehouse operator applications: evidence examination, information requests and scoped decisions.",
      },
    ],
  }),
  component: () => (
    <AppShell
      role="partner"
      title="Verification engine"
      subtitle="Application review queue · assigned mineral warehousing verification scope"
    >
      <VerificationQueue surface="applications" />
    </AppShell>
  ),
});
