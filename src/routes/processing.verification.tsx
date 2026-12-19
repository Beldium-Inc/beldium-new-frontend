import { createFileRoute } from "@tanstack/react-router";

import { VerificationScreen } from "@/verticals/processing/compliance/verification";

export const Route = createFileRoute("/processing/verification")({
  /** `?account=` opens one operator application in the engine. */
  validateSearch: (search: Record<string, unknown>): { account?: string } => {
    const account = search["account"];
    return typeof account === "string" && account ? { account } : {};
  },
  head: () => ({
    meta: [
      { title: "Verification engine · Beldium Processing Compliance" },
      {
        name: "description",
        content:
          "Structured evidence verification, findings, information requests and scoped decisions for processing operators.",
      },
    ],
  }),
  component: VerificationScreen,
});
