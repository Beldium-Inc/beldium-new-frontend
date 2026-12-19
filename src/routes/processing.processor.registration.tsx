import { createFileRoute } from "@tanstack/react-router";

import { OperatorRegistration } from "@/verticals/processing/processor/registration";

export const Route = createFileRoute("/processing/processor/registration")({
  head: () => ({
    meta: [
      { title: "Operator application · Beldium Processing" },
      {
        name: "description",
        content: "Eight-step processing organization registration and compliance application.",
      },
    ],
  }),
  component: OperatorRegistration,
});
