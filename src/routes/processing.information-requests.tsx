import { createFileRoute } from "@tanstack/react-router";

import { InformationRequestsRegister } from "@/verticals/processing/compliance/registers";

export const Route = createFileRoute("/processing/information-requests")({
  head: () => ({
    meta: [
      { title: "Information requests · Beldium Processing Compliance" },
      {
        name: "description",
        content: "Clarification and replacement-evidence requests sent to processing operators.",
      },
    ],
  }),
  component: InformationRequestsRegister,
});
