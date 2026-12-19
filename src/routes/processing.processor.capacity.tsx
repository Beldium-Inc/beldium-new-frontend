import { createFileRoute } from "@tanstack/react-router";

import { CapacityScreen } from "@/verticals/processing/processor/workspace";

export const Route = createFileRoute("/processing/processor/capacity")({
  head: () => ({
    meta: [
      { title: "Capacity · Beldium Processing" },
      {
        name: "description",
        content: "Declared versus independently verified processing capacity per facility.",
      },
    ],
  }),
  component: CapacityScreen,
});
