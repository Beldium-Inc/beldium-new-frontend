import { createFileRoute } from "@tanstack/react-router";

import { OperatorApplicationNotice } from "@/components/onboarding/operator-application-notice";
import { ApplicantDashboard } from "@/verticals/processing/processor/applicant-dashboard";
import { PracticeOverview } from "@/verticals/processing/processor/practice-overview";

export const Route = createFileRoute("/processing/processor/")({
  head: () => ({
    meta: [
      { title: "Operator dashboard · Beldium Processing" },
      {
        name: "description",
        content:
          "Your processing compliance application, organisation, facilities, equipment, operations and compliance status.",
      },
    ],
  }),
  component: ProcessorDashboard,
});

/**
 * The live compliance application first (it is on the API), then the operator
 * workspace overview, which is practice data until the API holds it.
 */
function ProcessorDashboard() {
  return (
    <>
      <OperatorApplicationNotice sector="processing" />
      <ApplicantDashboard />
      <div className="border-t border-border pt-6">
        <PracticeOverview />
      </div>
    </>
  );
}
