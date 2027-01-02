import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useHasTokens,
  useParticipantApplications,
  usesSteps,
  type ParticipantApplication,
} from "@/lib/api";
import { STEP_TITLES, type StepNumber, type StepSector } from "@/lib/onboarding/operator-fields";
import { OPERATOR_STATUS } from "@/lib/onboarding/operator-status";
import { rememberOnboardingSector } from "@/lib/onboarding/store";

/** The company's eight step application for the sector, or null when it has none. */
function useStepApplication(sector: StepSector): ParticipantApplication | null {
  const applications = useParticipantApplications(useHasTokens());
  return applications.data?.results.find((a) => a.sector === sector && usesSteps(a)) ?? null;
}

function Notice({
  application,
  sector,
}: {
  application: ParticipantApplication;
  sector: StepSector;
}) {
  const draft = application.status === "draft";
  const step = Math.min(Math.max(application.last_step ?? 1, 1), 8) as StepNumber;
  const copy = OPERATOR_STATUS[application.status];
  return (
    <section
      aria-label="Your Beldium application"
      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card px-5 py-4 shadow-card"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold">
          {draft ? "Your Beldium application is not submitted yet" : copy.title}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {draft
            ? `Last saved on step ${step} of 8, ${STEP_TITLES[sector][step].toLowerCase()}.`
            : `${application.reference ? `Reference ${application.reference}. ` : ""}Status: ${copy.label}.`}
        </p>
      </div>
      <Button size="sm" variant={draft ? "default" : "outline"} asChild>
        <Link
          to="/onboarding/application"
          onClick={() => rememberOnboardingSector(sector, "participant")}
        >
          {draft ? "Continue application" : "View application"} <ArrowRight className="size-4" />
        </Link>
      </Button>
    </section>
  );
}

/** The way back into the application from a workspace. Draws nothing for anyone without one. */
export function OperatorApplicationNotice({ sector }: { sector: StepSector }) {
  const application = useStepApplication(sector);
  return application ? <Notice application={application} sector={sector} /> : null;
}

/**
 * Around a practice form: a company with a real application sees the way to it
 * instead, so it never fills in the one that goes nowhere.
 */
export function InsteadOfPracticeForm({
  sector,
  frame = (notice) => notice,
  children,
}: {
  sector: StepSector;
  /** The page around the notice, where the practice form draws its own. */
  frame?: (notice: ReactNode) => ReactNode;
  children: ReactNode;
}) {
  const application = useStepApplication(sector);
  return (
    <>{application ? frame(<Notice application={application} sector={sector} />) : children}</>
  );
}
