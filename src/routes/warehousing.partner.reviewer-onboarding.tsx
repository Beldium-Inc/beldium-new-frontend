import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { ReviewerOnboarding } from "@/verticals/warehousing/practice/reviewer";

export const Route = createFileRoute("/warehousing/partner/reviewer-onboarding")({
  head: () => ({
    meta: [
      { title: "Compliance reviewer onboarding | Beldium Warehousing Compliance" },
      {
        name: "description",
        content:
          "Professional identity, assigned role, verification scope, competence and protocols for warehousing compliance reviewers.",
      },
    ],
  }),
  component: () => (
    <AppShell
      role="partner"
      title="Compliance reviewer onboarding"
      subtitle="Your verification responsibilities"
    >
      <ReviewerOnboarding />
    </AppShell>
  ),
});
