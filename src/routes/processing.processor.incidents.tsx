import { createFileRoute } from "@tanstack/react-router";

import { IncidentsScreen } from "@/shared/sectors/processing/screens/incidents";

export const Route = createFileRoute("/processing/processor/incidents")({
  head: () => ({
    meta: [
      { title: "Incidents · Beldium Processing" },
      { name: "description", content: "Incidents reported at your facility." },
    ],
  }),
  component: IncidentsScreen,
});
