import { createFileRoute } from "@tanstack/react-router";

import { VerticalHome } from "@/lib/vertical-home";

// The desk roles land on the dashboard; a processing company lands on its own
// workspace on processing.beldium.com.
export const Route = createFileRoute("/processing/")({
  component: () => <VerticalHome slug="processing" />,
});
