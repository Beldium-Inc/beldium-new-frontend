import { createFileRoute } from "@tanstack/react-router";

import { PersonnelScreen } from "@/verticals/processing/processor/personnel";

export const Route = createFileRoute("/processing/processor/personnel")({
  head: () => ({
    meta: [
      { title: "Personnel · Beldium Processing" },
      {
        name: "description",
        content: "Processing organization personnel and their assigned facilities.",
      },
    ],
  }),
  component: PersonnelScreen,
});
