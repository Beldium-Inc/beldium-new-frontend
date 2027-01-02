import * as React from "react";
import { toast } from "sonner";

import {
  takeBatchStep,
  type Batch,
  type BatchStep,
  type BatchStepInput,
  type CommitteeOutcome,
  type FailDispute,
} from "@/lib/api/quality-batches";
import { useBatchStep } from "@/lib/api/quality-batch-queries";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { WAITING_TEXT } from "./approval-rules";
import { COMMITTEE_OUTCOMES, disputeState } from "./dispute-rules";
import { usePartnerOptions } from "./partner-options";
import { PendingApprovalNote, usePendingApprovals } from "./pending-approval";
import { isSimulation } from "./simulation";
import { SimulationPill } from "./simulation-mark";
import { FormField, SelectField, StepDialog, YesNoField } from "./step-dialog";
import { Pill, SectionTitle, Surface } from "./ui";

type FormProps = { batch: Batch; onClose: () => void };

/** Who may take each of these is the server's call, through `my_actions`. */
const ACTIONS: { action: string; label: string; Form: React.ComponentType<FormProps> }[] = [
  { action: "dispute_fail", label: "Dispute this FAIL", Form: DisputeForm },
  { action: "review_dispute", label: "Review the dispute", Form: ReviewForm },
  { action: "order_retest", label: "Order the retest", Form: RetestForm },
  {
    action: "record_committee_decision",
    label: "Record the Committee decision",
    Form: CommitteeForm,
  },
];

const when = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
    : "no date yet";

/** The dispute of a FAIL, step by step. Shown only when the server serves one. */
export function FailDisputePanel({ batch }: { batch: Batch }) {
  const pendingOn = usePendingApprovals();
  const [open, setOpen] = React.useState<string | null>(null);
  const dispute = batch.dispute;
  if (!dispute) return null;

  const overrule = pendingOn("fail_overrule", batch.id);
  const state = disputeState(dispute, new Date());
  const steps = ACTIONS.filter((step) => batch.my_actions.includes(step.action));
  const current = steps.find((step) => step.action === open);
  return (
    <Surface>
      <SectionTitle
        title="FAIL dispute"
        hint="The first decision stays on the record whatever happens here"
        action={
          <div className="flex flex-wrap items-center gap-2">
            {isSimulation(batch) ? <SimulationPill /> : null}
            <Pill tone={state.tone}>{state.label}</Pill>
          </div>
        }
      />
      <div className="space-y-4 px-6 py-5">
        <p className="text-sm text-muted-foreground">{state.text}</p>
        <PendingApprovalNote request={overrule} />
        <DisputeSteps dispute={dispute} />
        {steps.length && !overrule ? (
          <div className="flex flex-wrap gap-2">
            {steps.map((step) => (
              <Button key={step.action} onClick={() => setOpen(step.action)}>
                {step.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
      {current ? <current.Form batch={batch} onClose={() => setOpen(null)} /> : null}
    </Surface>
  );
}

function DisputeSteps({ dispute }: { dispute: FailDispute }) {
  const { raised, review, retest, committee } = dispute;
  const rows: { title: string; by: string; text: string }[] = [];
  if (raised) {
    rows.push({
      title: "Disputed by the supplier",
      by: `${raised.by}, ${when(raised.at)}`,
      text: raised.reason,
    });
  }
  if (review) {
    rows.push({
      title: review.has_grounds ? "The dispute has grounds" : "The dispute has no grounds",
      by: `${review.by}, ${when(review.at)}`,
      text: review.note,
    });
  }
  if (retest) {
    rows.push({
      title: `Retest at ${retest.laboratory}`,
      by: `Ordered ${when(retest.ordered_at)}`,
      text:
        retest.confirms_fail === null
          ? "Waiting for the second laboratory to report."
          : retest.confirms_fail
            ? `The retest confirmed the FAIL, ${when(retest.reported_at)}.`
            : `The retest differs from the first result, ${when(retest.reported_at)}.`,
    });
  }
  if (committee) {
    const outcome = COMMITTEE_OUTCOMES.find((row) => row.value === committee.outcome);
    rows.push({
      title: outcome ? `Q&C Committee: ${outcome.label}` : "With the Q&C Committee",
      by: committee.recorded_at
        ? `Recorded by ${committee.recorded_by}, ${when(committee.recorded_at)}`
        : `Decision due by ${when(committee.decide_by)}`,
      text: committee.note,
    });
  }
  if (rows.length === 0) return null;
  return (
    <ol className="space-y-4">
      {rows.map((row) => (
        <li key={row.title} className="border-l-2 border-pale pl-4">
          <p className="text-sm font-semibold text-navy">{row.title}</p>
          <p className="text-xs text-muted-foreground">{row.by}</p>
          {row.text ? <p className="mt-1 text-sm text-muted-foreground">{row.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}

function useDisputeStep(batch: Batch) {
  const run = useBatchStep();
  return <S extends BatchStep>(step: S, body: BatchStepInput[S]) =>
    run.mutateAsync(() => takeBatchStep(batch.id, step, body));
}

function DisputeForm({ batch, onClose }: FormProps) {
  const send = useDisputeStep(batch);
  const [reason, setReason] = React.useState("");
  return (
    <StepDialog
      title="Dispute this FAIL?"
      description="Q&C reviews what you write. If it has grounds, a second laboratory tests the kept sample once. Once sent, it can't be changed."
      submitLabel="Send the dispute"
      ready={Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await send("dispute", { reason: reason.trim() });
        toast.success("Dispute sent to Q&C.");
      }}
    >
      <FormField id="dispute-reason" label="Why the result is wrong">
        <Textarea id="dispute-reason" value={reason} onChange={(e) => setReason(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}

function ReviewForm({ batch, onClose }: FormProps) {
  const send = useDisputeStep(batch);
  const [grounds, setGrounds] = React.useState<boolean | null>(null);
  const [note, setNote] = React.useState("");
  return (
    <StepDialog
      title="Review the dispute"
      description={batch.dispute?.raised?.reason}
      submitLabel="Save the review"
      ready={grounds !== null && Boolean(note.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await send("dispute/review", { has_grounds: grounds!, note: note.trim() });
        toast.success("Review saved.");
      }}
    >
      <YesNoField
        name="dispute-grounds"
        label="Does the dispute have grounds?"
        value={grounds}
        onChange={setGrounds}
        yes="Yes, a retest is needed"
        no="No, the FAIL stands"
      />
      <FormField id="dispute-review-note" label="Reason">
        <Textarea id="dispute-review-note" value={note} onChange={(e) => setNote(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}

function RetestForm({ batch, onClose }: FormProps) {
  const send = useDisputeStep(batch);
  const first = batch.test_request?.laboratory_id;
  const options = usePartnerOptions("LAB", "laboratory").filter((lab) => lab.value !== first);
  const [laboratory, setLaboratory] = React.useState("");
  return (
    <StepDialog
      title="Order the retest"
      description="One retest of the kept sample, at a laboratory that did not run the first test. It sees the sample ID and what to test, never any names."
      submitLabel="Order the retest"
      ready={Boolean(laboratory)}
      onClose={onClose}
      onSubmit={async () => {
        await send("dispute/retest", { laboratory_id: laboratory });
        toast.success("Retest ordered.");
      }}
    >
      <SelectField
        id="retest-laboratory"
        label="Second laboratory"
        hint={options.length ? undefined : "No other approved laboratory is on the register yet."}
        value={laboratory}
        onChange={setLaboratory}
        options={options}
      />
    </StepDialog>
  );
}

function CommitteeForm({ batch, onClose }: FormProps) {
  const send = useDisputeStep(batch);
  const [outcome, setOutcome] = React.useState("");
  const [note, setNote] = React.useState("");
  return (
    <StepDialog
      title="Record the Q&C Committee decision"
      description="Saved as a new record. The first decision is not edited."
      submitLabel="Record the decision"
      ready={Boolean(outcome) && Boolean(note.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await send("dispute/committee-decision", {
          outcome: outcome as CommitteeOutcome,
          note: note.trim(),
        });
        if (outcome === "overrule") toast.info(WAITING_TEXT);
        else toast.success("Committee decision recorded.");
      }}
    >
      <SelectField
        id="committee-outcome"
        label="Decision"
        hint={COMMITTEE_OUTCOMES.find((row) => row.value === outcome)?.hint}
        value={outcome}
        onChange={setOutcome}
        options={COMMITTEE_OUTCOMES.map(({ value, label }) => ({ value, label }))}
      />
      <FormField id="committee-note" label="Reason">
        <Textarea id="committee-note" value={note} onChange={(e) => setNote(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}
