import { createFileRoute } from "@tanstack/react-router";

import { AssignmentsScreen } from "@/verticals/processing/processor/workspace";

export const Route = createFileRoute("/processing/processor/assignments")({
  head: () => ({
    meta: [
      { title: "Processing assignments · Beldium Processing" },
      {
        name: "description",
        content: "Incoming processing assignments linked to marketplace RFQs.",
      },
    ],
  }),
  component: AssignmentsScreen,
});
