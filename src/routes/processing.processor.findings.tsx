import { createFileRoute } from "@tanstack/react-router";

import { FindingsScreen } from "@/shared/sectors/processing/screens/nonconformities";

export const Route = createFileRoute("/processing/processor/findings")({
  /** `?ref=` deep-links a single record, so the notification bell can open it. */
  validateSearch: (search: Record<string, unknown>): { ref?: string } => {
    const ref = search["ref"];
    return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Findings · Beldium Processing" },
      {
        name: "description",
        content: "Findings raised against your application, with your corrective-action evidence.",
      },
    ],
  }),
  component: FindingsScreen,
});
