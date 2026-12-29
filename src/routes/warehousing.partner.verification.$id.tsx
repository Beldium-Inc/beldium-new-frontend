import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { ReviewWorkspace } from "@/verticals/warehousing/practice/verification";

export const Route = createFileRoute("/warehousing/partner/verification/$id")({
  head: () => ({
    meta: [
      { title: "Application verification | Beldium Warehousing Compliance" },
      {
        name: "description",
        content:
          "Record evidence examinations, information requests and independent organization and facility decisions.",
      },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const { id } = Route.useParams();
  return (
    <AppShell role="partner" title="Application verification" subtitle={id}>
      <ReviewWorkspace id={id} />
    </AppShell>
  );
}
