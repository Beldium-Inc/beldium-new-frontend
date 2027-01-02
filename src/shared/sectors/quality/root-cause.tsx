import * as React from "react";
import { toast } from "sonner";

import {
  useAddCorrectiveAction,
  useReviewRootCause,
  useSubmitRootCause,
} from "@/lib/api/quality-queries";
import type { RootCauseSubmission } from "@/lib/api/quality";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, StepDialog, YesNoField } from "./step-dialog";
import type { NonConformity } from "./types";
import { Pill } from "./ui";

function stateOf(row: RootCauseSubmission) {
  if (row.accepted === null) return <Pill tone="warning">With Q&C</Pill>;
  return row.accepted ? <Pill tone="success">Accepted</Pill> : <Pill tone="danger">Sent back</Pill>;
}

/**
 * The root cause as the responsible company gave it, every version of it. The
 * server says through `my_actions` who may send one and who may review it.
 */
export function RootCauses({ ncr }: { ncr: NonConformity }) {
  const [sending, setSending] = React.useState(false);
  const [reviewing, setReviewing] = React.useState<RootCauseSubmission | null>(null);
  const open = ncr.status !== "closed";
  const canSend = open && ncr.myActions.includes("submit_root_cause");
  const canReview = open && ncr.myActions.includes("review_root_cause");
  if (!canSend && ncr.rootCauses.length === 0) return null;
  return (
    <div className="mt-5">
      <p className="text-xs font-semibold tracking-wide text-navy uppercase">Root cause</p>
      {ncr.rootCauses.length ? (
        <div className="mt-2 divide-y divide-border rounded-xl border border-border">
          {ncr.rootCauses.map((row) => (
            <div
              key={row.id}
              className="flex flex-wrap items-start justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-sm text-navy">{row.root_cause}</p>
                <p className="text-sm text-muted-foreground">
                  Corrective action: {row.corrective_action}
                </p>
                <p className="text-xs text-muted-foreground">
                  Sent by {row.submitted_by}
                  {row.submitted_at ? `, ${new Date(row.submitted_at).toLocaleDateString()}` : ""}
                </p>
                {row.review_reason ? (
                  <p className="text-xs text-muted-foreground">
                    {row.reviewed_by ?? "Q&C"}: {row.review_reason}
                  </p>
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                {stateOf(row)}
                {canReview && row.accepted === null ? (
                  <Button size="sm" variant="outline" onClick={() => setReviewing(row)}>
                    Review
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {canSend ? (
        <Button size="sm" className="mt-3" onClick={() => setSending(true)}>
          {ncr.rootCauses.length ? "Send another root cause" : "Send the root cause"}
        </Button>
      ) : null}
      {sending ? <RootCauseForm ncr={ncr} onClose={() => setSending(false)} /> : null}
      {reviewing ? (
        <ReviewForm ncr={ncr} submission={reviewing} onClose={() => setReviewing(null)} />
      ) : null}
    </div>
  );
}

function RootCauseForm({ ncr, onClose }: { ncr: NonConformity; onClose: () => void }) {
  const send = useSubmitRootCause();
  const [cause, setCause] = React.useState("");
  const [action, setAction] = React.useState("");
  return (
    <StepDialog
      title="Send the root cause"
      description={`${ncr.ref}: ${ncr.title}. Once sent, it can't be changed. You can send a new one.`}
      submitLabel="Send to Q&C"
      ready={Boolean(cause.trim()) && Boolean(action.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await send.mutateAsync({
          id: ncr.id,
          root_cause: cause.trim(),
          corrective_action: action.trim(),
        });
        toast.success("Root cause sent to Q&C.");
      }}
    >
      <FormField id="root-cause" label="What caused it">
        <Textarea id="root-cause" value={cause} onChange={(e) => setCause(e.target.value)} />
      </FormField>
      <FormField id="root-cause-action" label="What you are doing about it">
        <Textarea
          id="root-cause-action"
          value={action}
          onChange={(e) => setAction(e.target.value)}
        />
      </FormField>
    </StepDialog>
  );
}

function ReviewForm({
  ncr,
  submission,
  onClose,
}: {
  ncr: NonConformity;
  submission: RootCauseSubmission;
  onClose: () => void;
}) {
  const review = useReviewRootCause();
  const [accepted, setAccepted] = React.useState<boolean | null>(null);
  const [reason, setReason] = React.useState("");
  return (
    <StepDialog
      title="Review the root cause"
      description={submission.root_cause}
      submitLabel="Save the review"
      ready={accepted !== null && Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await review.mutateAsync({
          id: ncr.id,
          submissionId: submission.id,
          accepted: accepted!,
          reason: reason.trim(),
        });
        toast.success(accepted ? "Root cause accepted." : "Sent back to the company.");
      }}
    >
      <YesNoField
        name="root-cause-accepted"
        label="Do you accept it?"
        value={accepted}
        onChange={setAccepted}
        yes="Yes, accept it"
        no="No, send it back"
      />
      <FormField id="root-cause-reason" label="Reason">
        <Textarea
          id="root-cause-reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </FormField>
    </StepDialog>
  );
}

/** Q&C records a corrective action, with who does it and by when. */
export function CorrectiveActionForm({ ncr }: { ncr: NonConformity }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Add a corrective action
      </Button>
      {open ? <ActionDialog ncr={ncr} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function ActionDialog({ ncr, onClose }: { ncr: NonConformity; onClose: () => void }) {
  const add = useAddCorrectiveAction();
  const [action, setAction] = React.useState("");
  const [owner, setOwner] = React.useState(ncr.against);
  const [due, setDue] = React.useState("");
  return (
    <StepDialog
      title="Add a corrective action"
      description={`${ncr.ref}: ${ncr.title}`}
      submitLabel="Add it"
      ready={Boolean(action.trim()) && Boolean(owner.trim()) && Boolean(due)}
      onClose={onClose}
      onSubmit={async () => {
        await add.mutateAsync({ id: ncr.id, action: action.trim(), owner: owner.trim(), due });
        toast.success("Corrective action added.");
      }}
    >
      <FormField id="capa-action" label="What has to be done">
        <Textarea id="capa-action" value={action} onChange={(e) => setAction(e.target.value)} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="capa-owner" label="Who does it">
          <Input id="capa-owner" value={owner} onChange={(e) => setOwner(e.target.value)} />
        </FormField>
        <FormField id="capa-due" label="Due date">
          <Input id="capa-due" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </FormField>
      </div>
    </StepDialog>
  );
}
