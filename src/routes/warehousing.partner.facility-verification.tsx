import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { VerificationQueue } from "@/verticals/warehousing/practice/verification";

export const Route = createFileRoute("/warehousing/partner/facility-verification")({
  head: () => ({
    meta: [
      { title: "Facility verification | Beldium Warehousing Compliance" },
      {
        name: "description",
        content: "Independent verification of each warehouse facility.",
      },
    ],
  }),
  component: () => (
    <AppShell
      role="partner"
      title="Facility verification"
      subtitle="Each facility decided independently"
    >
      <VerificationQueue surface="facilities" />
    </AppShell>
  ),
});
