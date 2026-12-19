import { createFileRoute } from "@tanstack/react-router";

import { OperatorsRegister } from "@/verticals/processing/compliance/registers";

export const Route = createFileRoute("/processing/operators")({
  head: () => ({
    meta: [
      { title: "Operators · Beldium Processing Compliance" },
      {
        name: "description",
        content: "Processing organizations that submitted an operator application.",
      },
    ],
  }),
  component: OperatorsRegister,
});
