import { createFileRoute } from "@tanstack/react-router";

import { FindingsScreen } from "@/shared/sectors/processing/screens/nonconformities";

export const Route = createFileRoute("/processing/nonconformities")({
  /** `?ref=` deep-links a single record, so the notification bell can open it. */
  validateSearch: (search: Record<string, unknown>): { ref?: string } => {
    const ref = search["ref"];
    return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Non-conformities · Beldium Processing Compliance" },
      {
        name: "description",
        content:
          "Non-conformity register with severity, corrective-action due dates and submitted evidence.",
      },
      { property: "og:title", content: "Non-conformities · Beldium Processing Compliance" },
      {
        property: "og:description",
        content: "Non-conformity register and corrective-action tracking.",
      },
    ],
  }),
  component: FindingsScreen,
});
