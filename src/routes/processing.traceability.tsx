import { createFileRoute } from "@tanstack/react-router";

import { TraceabilityScreen } from "@/shared/sectors/processing/screens/traceability";

export const Route = createFileRoute("/processing/traceability")({
  head: () => ({
    meta: [
      { title: "Operational traceability · Beldium Processing Compliance" },
      {
        name: "description",
        content:
          "Input batch to production run to output batch to post-process quality, anchored to Beldium Batch IDs.",
      },
      { property: "og:title", content: "Operational traceability · Beldium Processing Compliance" },
      {
        property: "og:description",
        content: "Beldium Batch ID traceability across production runs and post-process quality.",
      },
    ],
  }),
  component: TraceabilityScreen,
});
