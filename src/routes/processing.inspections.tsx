import { createFileRoute } from "@tanstack/react-router";

import { InspectionsScreen } from "@/shared/sectors/processing/screens/inspections";

export const Route = createFileRoute("/processing/inspections")({
  /** `?ref=` deep-links a single record, so the notification bell can open it. */
  validateSearch: (search: Record<string, unknown>): { ref?: string } => {
    const ref = search["ref"];
    return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Inspections · Beldium Processing Compliance" },
      {
        name: "description",
        content:
          "Inspection queue covering pre-approval, routine, follow-up and incident-triggered site visits.",
      },
      { property: "og:title", content: "Inspections · Beldium Processing Compliance" },
      {
        property: "og:description",
        content: "Inspection queue and site-visit outcomes across registered facilities.",
      },
    ],
  }),
  component: InspectionsScreen,
});
