import * as React from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import {
  useDecideSecondApproval,
  useWithdrawSecondApproval,
  type SecondApproval,
} from "@/lib/api/quality-approvals";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { approvalLabel, detailRows, onApprovalText } from "./approval-rules";
import { isSimulation } from "./simulation";
import { SimulationPill } from "./simulation-mark";
import { FormField, StepDialog } from "./step-dialog";
import { Pill, StatusPill } from "./ui";

const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "";

/** One request, with everything the approver needs to decide it. */
export function ApprovalRow({ request }: { request: SecondApproval }) {
  const [doing, setDoing] = React.useState<"approved" | "rejected" | "withdraw" | null>(null);
  const waiting = request.status === "pending";
  // The server always has the last word. Until it says who may decide, the
  // buttons show to everyone who has the queue, and it refuses the others.
  const mayDecide = waiting && request.can_decide !== false;

  return (
    <div className="flex flex-wrap items-start justify-between gap-4 px-6 py-5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-navy">{approvalLabel(request.target_type)}</p>
          {isSimulation(request) ? <SimulationPill /> : null}
          <StatusPill value={request.status} />
          {request.decided_as_deputy ? <Pill tone="info">Decided by the deputy</Pill> : null}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{request.summary}</p>
        <Details request={request} />
        <p className="mt-2 text-xs text-muted-foreground">
          Asked for by {request.requested_by}, {when(request.requested_at)}
          {request.on_behalf_of ? `. On behalf of ${request.on_behalf_of}` : ""}
          {request.decided_by
            ? `. Decided by ${request.decided_by}, ${when(request.decided_at)}`
            : ""}
          {request.reason ? `: ${request.reason}` : ""}
        </p>
        {request.batch_id ? (
          <Link
            to="/quality/batches/$id"
            params={{ id: request.batch_id }}
            className="mt-2 inline-block text-xs font-medium text-link hover:underline"
          >
            Open batch {request.batch_reference}
          </Link>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {mayDecide ? (
          <>
            <Button size="sm" onClick={() => setDoing("approved")}>
              Approve
            </Button>
            <Button size="sm" variant="outline" onClick={() => setDoing("rejected")}>
              Reject
            </Button>
          </>
        ) : null}
        {waiting && request.can_withdraw ? (
          <Button size="sm" variant="ghost" onClick={() => setDoing("withdraw")}>
            Withdraw
          </Button>
        ) : null}
      </div>
      {doing === "withdraw" ? (
        <WithdrawForm request={request} onClose={() => setDoing(null)} />
      ) : doing ? (
        <DecideForm request={request} decision={doing} onClose={() => setDoing(null)} />
      ) : null}
    </div>
  );
}

function Details({ request }: { request: SecondApproval }) {
  const rows = detailRows(request.details);
  if (rows.length === 0) return null;
  return (
    <dl className="mt-3 grid gap-x-6 gap-y-1 text-xs sm:grid-cols-[max-content_1fr]">
      {rows.map((row) => (
        <React.Fragment key={row.name}>
          <dt className="text-muted-foreground">{row.name}</dt>
          <dd className="font-medium text-navy">{row.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

function DecideForm({
  request,
  decision,
  onClose,
}: {
  request: SecondApproval;
  decision: "approved" | "rejected";
  onClose: () => void;
}) {
  const decide = useDecideSecondApproval();
  const [reason, setReason] = React.useState("");
  const approving = decision === "approved";
  return (
    <StepDialog
      title={approving ? "Approve this request?" : "Reject this request?"}
      description={
        approving
          ? `${onApprovalText(request.target_type)} This happens as soon as you approve.`
          : "The action never happens, and the record stays as it is."
      }
      submitLabel={approving ? "Approve" : "Reject"}
      danger={!approving}
      ready={approving || Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        const after = await decide.mutateAsync({
          id: request.id,
          decision,
          reason: reason.trim(),
        });
        toast.success(after.status === "approved" ? "Approved." : "Rejected.");
      }}
    >
      <div className="rounded-lg border border-border px-4 py-3">
        <p className="text-sm font-medium text-navy">{approvalLabel(request.target_type)}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{request.summary}</p>
        <Details request={request} />
      </div>
      <FormField id="approval-reason" label={approving ? "Note (optional)" : "Reason"}>
        <Textarea id="approval-reason" value={reason} onChange={(e) => setReason(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}

function WithdrawForm({ request, onClose }: { request: SecondApproval; onClose: () => void }) {
  const withdraw = useWithdrawSecondApproval();
  const [reason, setReason] = React.useState("");
  return (
    <StepDialog
      title="Withdraw your request?"
      description="It stays on the record as withdrawn, and the action doesn't happen."
      submitLabel="Withdraw"
      ready={Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await withdraw.mutateAsync({ id: request.id, reason: reason.trim() });
        toast.success("Request withdrawn.");
      }}
    >
      <FormField id="withdraw-reason" label="Reason">
        <Textarea id="withdraw-reason" value={reason} onChange={(e) => setReason(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}
