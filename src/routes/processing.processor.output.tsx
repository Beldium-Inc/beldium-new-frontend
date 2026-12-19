import { createFileRoute } from "@tanstack/react-router";

import { OutputScreen } from "@/verticals/processing/processor/operations";

export const Route = createFileRoute("/processing/processor/output")({
  head: () => ({
    meta: [
      { title: "Output & dispatch · Beldium Processing" },
      { name: "description", content: "Output lots, quality evidence and dispatch records." },
    ],
  }),
  component: OutputScreen,
});
