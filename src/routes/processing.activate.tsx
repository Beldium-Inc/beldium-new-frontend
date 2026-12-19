import { createFileRoute } from "@tanstack/react-router";

import { ActivateReviewer } from "@/verticals/processing/compliance/activate";

export const Route = createFileRoute("/processing/activate")({
  head: () => ({
    meta: [
      { title: "Activate reviewer profile · Beldium Processing Compliance" },
      {
        name: "description",
        content: "Activate an administrator-issued processing compliance reviewer invitation.",
      },
    ],
  }),
  component: ActivateReviewer,
});
