import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner";
import { AuthShell, InfoRow } from "@/components/onboarding/ui";
import { Button } from "@/components/ui/button";
import { fetchParticipantApplication, type ParticipantApplication } from "@/lib/api";
import { SECTOR_NOUN, type StepSector } from "@/lib/onboarding/operator-fields";
import { OPERATOR_STATUS, type OperatorStatusTone } from "@/lib/onboarding/operator-status";
import { seatFor } from "@/lib/onboarding/seat";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";

const LOOK: Record<OperatorStatusTone, { box: string; Icon: typeof Clock }> = {
  waiting: { box: "border-brand/30 bg-brand-soft/60", Icon: Clock },
  attention: { box: "border-warning/50 bg-warning/15", Icon: AlertTriangle },
  good: { box: "border-success/50 bg-success/20", Icon: CheckCircle2 },
  bad: { box: "border-danger/50 bg-danger/15", Icon: AlertTriangle },
};

/** Where a submitted eight step application stands, as the sector's desk has it. */
export function OperatorApplicationStatus({
  application: first,
  justSubmitted = false,
}: {
  application: ParticipantApplication;
  justSubmitted?: boolean;
}) {
  const navigate = useNavigate();
  const { signIn } = useSession();
  const [application, setApplication] = useState(first);
  const [checking, setChecking] = useState(false);
  const sector = application.sector as StepSector;
  const copy = OPERATOR_STATUS[application.status];
  const { box, Icon } = LOOK[copy.tone];

  const check = async () => {
    setChecking(true);
    try {
      setApplication(await fetchParticipantApplication(application.id));
    } catch {
      toast.error("The status could not be read just now. Try again in a moment.");
    } finally {
      setChecking(false);
    }
  };

  const openWorkspace = () => {
    const seat = seatFor(sector, "participant");
    signIn(sector, seat);
    navigate({ to: homeFor(sector, seat) });
  };

  return (
    <AuthShell
      eyebrow={`${SECTOR_NOUN[sector]} application`}
      title={justSubmitted ? "Your application has been submitted" : "Your application"}
      description={
        justSubmitted ? "Beldium has received it. Keep the reference for your records." : ""
      }
    >
      <div className={`flex items-start gap-3 rounded-[20px] border p-5 ${box}`}>
        <Icon className="mt-0.5 size-6 shrink-0" />
        <div>
          <p className="font-display text-sm font-semibold">{copy.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{copy.body}</p>
        </div>
      </div>

      <div className="mt-6 space-y-1 rounded-[18px] border border-border p-5">
        <InfoRow label="Company" value={application.organisation.name} />
        <InfoRow label="Application reference" value={application.reference} />
        <InfoRow label="Status" value={copy.label} />
        <InfoRow
          label="Submitted"
          value={
            application.submitted_at
              ? new Date(application.submitted_at).toLocaleDateString("en-GB")
              : ""
          }
        />
        <InfoRow
          label="Documents uploaded"
          value={`${application.documents.filter((d) => d.is_current !== false).length}`}
        />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Submitting an application is not a regulatory approval or an export permit.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button size="lg" onClick={openWorkspace}>
          Open my workspace
        </Button>
        <Button size="lg" variant="outline" disabled={checking} onClick={() => void check()}>
          {checking ? "Checking" : "Check the status again"}
        </Button>
      </div>
    </AuthShell>
  );
}
