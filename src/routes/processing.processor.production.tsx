import { createFileRoute } from "@tanstack/react-router";

import { ProductionScreen } from "@/verticals/processing/processor/operations";

export const Route = createFileRoute("/processing/processor/production")({
  head: () => ({
    meta: [
      { title: "Production batches · Beldium Processing" },
      { name: "description", content: "Processing batches with material reconciliation." },
    ],
  }),
  component: ProductionScreen,
});
