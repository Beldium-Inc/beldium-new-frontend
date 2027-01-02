import * as React from "react";
import { toast } from "sonner";

import { useChangeNonConformitySeverity } from "@/lib/api/quality-queries";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SEVERITIES, WAITING_TEXT, isLowering } from "./approval-rules";
import { PendingApprovalNote, usePendingApprovals } from "./pending-approval";
import { FormField, SelectField, StepDialog } from "./step-dialog";
import type { NonConformity } from "./types";

/** Every change of severity on an NCR, and the button to change it where the server allows it. */
export function SeverityHistory({ ncr }: { ncr: NonConformity }) {
  const pendingOn = usePendingApprovals();
  const [changing, setChanging] = React.useState(false);
  const waiting = pendingOn("ncr_severity_lowering", ncr.id);
  const canChange =
    ncr.myActions.includes("change_severity") && ncr.status !== "closed" && !waiting;
  if (!canChange && !waiting && ncr.severityChanges.length === 0) return null;
  return (
    <div className="mt-4 space-y-3">
      {ncr.severityChanges.length ? (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {ncr.severityChanges.map((change, index) => (
            <li key={`${change.requested_at}-${index}`}>
              Severity changed from {change.from} to {change.to} by {change.requested_by}
              {change.approved_by ? `, approved by ${change.approved_by}` : ""}: {change.reason}
            </li>
          ))}
        </ul>
      ) : null}
      <PendingApprovalNote request={waiting} />
      {canChange ? (
        <Button size="sm" variant="outline" onClick={() => setChanging(true)}>
          Change severity
        </Button>
      ) : null}
      {changing ? <SeverityForm ncr={ncr} onClose={() => setChanging(false)} /> : null}
    </div>
  );
}

function SeverityForm({ ncr, onClose }: { ncr: NonConformity; onClose: () => void }) {
  const change = useChangeNonConformitySeverity();
  const [severity, setSeverity] = React.useState("");
  const [reason, setReason] = React.useState("");
  const chosen = SEVERITIES.find((row) => row.value === severity)?.value;
  return (
    <StepDialog
      title="Change the severity"
      description={`${ncr.ref} is ${ncr.severity} now. Raising it takes effect at once. Lowering it waits for second approval.`}
      submitLabel={chosen && isLowering(ncr.severity, chosen) ? "Ask for approval" : "Change it"}
      ready={Boolean(chosen) && Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        const after = await change.mutateAsync({
          id: ncr.id,
          severity: chosen!,
          reason: reason.trim(),
        });
        // The record that came back says whether it changed or is waiting.
        if (after.severity === chosen) toast.success("Severity changed.");
        else toast.info(WAITING_TEXT);
      }}
    >
      <SelectField
        id="ncr-severity"
        label="New severity"
        value={severity}
        onChange={setSeverity}
        options={SEVERITIES.filter((row) => row.value !== ncr.severity)}
      />
      <FormField id="ncr-severity-reason" label="Reason">
        <Textarea
          id="ncr-severity-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </FormField>
    </StepDialog>
  );
}
