import { createFileRoute } from "@tanstack/react-router";

import { EquipmentScreen } from "@/verticals/processing/processor/workspace";

export const Route = createFileRoute("/processing/processor/equipment")({
  head: () => ({
    meta: [
      { title: "Equipment · Beldium Processing" },
      {
        name: "description",
        content: "Registered processing equipment, readiness declarations and maintenance status.",
      },
    ],
  }),
  component: EquipmentScreen,
});
