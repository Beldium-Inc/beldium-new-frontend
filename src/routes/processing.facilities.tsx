import { createFileRoute } from "@tanstack/react-router";

import { FacilitiesRegister } from "@/verticals/processing/compliance/registers";

export const Route = createFileRoute("/processing/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities · Beldium Processing Compliance" },
      { name: "description", content: "Processing plants and their facility-level decisions." },
    ],
  }),
  component: FacilitiesRegister,
});
