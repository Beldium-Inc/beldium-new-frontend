import { createFileRoute } from "@tanstack/react-router";

import { IntakeScreen } from "@/verticals/processing/processor/operations";

export const Route = createFileRoute("/processing/processor/intake")({
  head: () => ({
    meta: [
      { title: "Mineral intake · Beldium Processing" },
      {
        name: "description",
        content: "Record mineral intake at authorized processing facilities.",
      },
    ],
  }),
  component: IntakeScreen,
});
