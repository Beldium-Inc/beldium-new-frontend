import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { VerificationQueue } from "@/verticals/warehousing/practice/verification";

export const Route = createFileRoute("/warehousing/partner/operators")({
  head: () => ({
    meta: [
      { title: "Organization verification | Beldium Warehousing Compliance" },
      {
        name: "description",
        content:
          "Corporate registration, operating authorizations, insurance and custody evidence of each warehouse operator.",
      },
    ],
  }),
  component: () => (
    <AppShell
      role="partner"
      title="Organization verification"
      subtitle="Operator organizations under independent review"
    >
      <VerificationQueue surface="operators" />
    </AppShell>
  ),
});
