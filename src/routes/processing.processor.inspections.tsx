import { createFileRoute } from "@tanstack/react-router";

import { InspectionsScreen } from "@/shared/sectors/processing/screens/inspections";

export const Route = createFileRoute("/processing/processor/inspections")({
  /** `?ref=` deep-links a single record, so the notification bell can open it. */
  validateSearch: (search: Record<string, unknown>): { ref?: string } => {
    const ref = search["ref"];
    return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
  },
  head: () => ({
    meta: [
      { title: "Inspections · Beldium Processing" },
      { name: "description", content: "Site visits linked to your facility." },
    ],
  }),
  component: InspectionsScreen,
});
