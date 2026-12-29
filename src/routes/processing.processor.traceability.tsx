import { createFileRoute } from "@tanstack/react-router";

import { TraceabilityScreen } from "@/shared/sectors/processing/screens/traceability";

export const Route = createFileRoute("/processing/processor/traceability")({
  head: () => ({
    meta: [
      { title: "Operational traceability · Beldium Processing" },
      { name: "description", content: "Input to output batch runs logged by your facility." },
    ],
  }),
  component: TraceabilityScreen,
});
