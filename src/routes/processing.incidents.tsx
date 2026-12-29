import { createFileRoute } from "@tanstack/react-router";

import { IncidentsScreen } from "@/shared/sectors/processing/screens/incidents";

export const Route = createFileRoute("/processing/incidents")({
  head: () => ({
    meta: [
      { title: "Incidents · Beldium Processing Compliance" },
      {
        name: "description",
        content:
          "Reported health, safety and environmental incidents at licensed processing facilities with investigation status.",
      },
      { property: "og:title", content: "Incidents · Beldium Processing Compliance" },
      {
        property: "og:description",
        content: "HSE incident register for licensed processing facilities.",
      },
    ],
  }),
  component: IncidentsScreen,
});
