import { createFileRoute } from "@tanstack/react-router";

import { DocumentsRegister } from "@/verticals/processing/compliance/registers";

export const Route = createFileRoute("/processing/documents")({
  head: () => ({
    meta: [
      { title: "Documents · Beldium Processing Compliance" },
      {
        name: "description",
        content: "Applicant evidence by requirement, version and verification outcome.",
      },
    ],
  }),
  component: DocumentsRegister,
});
