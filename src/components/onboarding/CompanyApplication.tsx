import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { OperatorApplicationFlow } from "@/components/onboarding/OperatorApplicationFlow";
import {
  PARTICIPANT_DRAFT_KEY,
  ParticipantApplicationFlow,
} from "@/components/onboarding/ParticipantApplicationFlow";
import { AuthShell } from "@/components/onboarding/ui";
import {
  useHasTokens,
  useParticipantApplications,
  useReadinessCatalogue,
  type ParticipantApplication,
} from "@/lib/api";
import { chooseApplicationForm } from "@/lib/onboarding/company-application";
import { isStepSector, type StepSector } from "@/lib/onboarding/operator-fields";
import type { StepData } from "@/lib/onboarding/operator-steps";
import type { VerticalSlug } from "@/lib/verticals";

/**
 * The application of one of a sector's own companies. Exporters, processing
 * companies and warehouse operators get the eight steps once the API has them
 * switched on; everyone else, and every company until then, gets the form they
 * have today. A company that already started on one form stays on it.
 */
export function CompanyApplication({ sector }: { sector: VerticalSlug | null }) {
  const signedIn = useHasTokens();
  if (!signedIn || !isStepSector(sector)) return <ParticipantApplicationFlow />;
  return <StepSectorApplication key={sector} sector={sector} />;
}

type Steps = { application: ParticipantApplication | null; start: StepData };

function StepSectorApplication({ sector }: { sector: StepSector }) {
  const applications = useParticipantApplications();
  const existing = applications.data?.results.find((a) => a.sector === sector) ?? null;
  const unregistered = applications.isSuccess && !existing;
  const catalogue = useReadinessCatalogue(sector, unregistered);

  // Decided once. A later refetch must not swap the form under someone typing.
  const [choice, setChoice] = useState<"today" | Steps | null>(null);
  const answer = chooseApplicationForm({
    applications: applications.isPending ? "loading" : applications.isError ? "failed" : "ready",
    existing,
    catalogue: catalogue.data ?? (unregistered && catalogue.isPending ? "loading" : null),
  });
  useEffect(() => {
    if (choice || answer === "loading") return;
    setChoice(answer === "today" ? "today" : { application: existing, start: {} });
  }, [answer, choice, existing]);

  if (!choice) {
    return (
      <AuthShell title="Loading your application" width="lg">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Reading what you have saved so far.
        </p>
      </AuthShell>
    );
  }
  if (choice === "today") {
    return (
      <ParticipantApplicationFlow
        onStepApplication={(created, company) => {
          try {
            window.localStorage.removeItem(PARTICIPANT_DRAFT_KEY);
          } catch {
            // Storage blocked: there is no copy to clear.
          }
          setChoice({ application: created, start: companyAnswers(company) });
        }}
      />
    );
  }
  return (
    <OperatorApplicationFlow
      sector={sector}
      application={choice.application}
      start={choice.start}
    />
  );
}

/** The company step of the earlier form, as step 1 names the same answers. */
function companyAnswers(company: Record<string, string>): StepData {
  const text = (key: string) => (company[key] ?? "").trim();
  return {
    registeredName: text("legalName"),
    cacNumber: text("rcNumber"),
    tin: text("tin"),
    address: text("address"),
    state: text("state") === "Select…" ? "" : text("state"),
    businessEmail: text("email"),
    businessPhone: text("phone"),
    yearEstablished: text("incorporated").slice(0, 4),
  };
}
