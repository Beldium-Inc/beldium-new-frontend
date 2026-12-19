import { createFileRoute } from "@tanstack/react-router";

import { FacilitiesScreen } from "@/verticals/processing/processor/workspace";

export const Route = createFileRoute("/processing/processor/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities · Beldium Processing" },
      {
        name: "description",
        content: "Registered processing plants and plant-specific compliance status.",
      },
    ],
  }),
  component: FacilitiesScreen,
});
