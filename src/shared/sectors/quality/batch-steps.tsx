import * as React from "react";
import { toast } from "sonner";

import {
  releaseBatchHold,
  reviewBatchEvidence,
  submitAssayReport,
  takeBatchStep,
  uploadBatchEvidence,
  type Batch,
  type BatchHold,
  type BatchStep,
  type BatchStepInput,
  type DecisionOutcome,
  type EvidenceEntry,
} from "@/lib/api/quality-batches";
import { useBatchStep } from "@/lib/api/quality-batch-queries";
import { useQualitySettings, useRoleAssignments } from "@/lib/api/quality-admin-queries";
import { useOrganisationDirectory } from "@/lib/api/queries";
import type { OrganisationType } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { borderlineByHand, limitText, sealProblems, signOffSealReadings } from "./batch-rules";
import { isSimulation } from "./simulation";
import { SimulationPill } from "./simulation-mark";
import {
  FormField,
  PositionField,
  SelectField,
  StepDialog,
  YesNoField,
  withPhoneTime,
  type Coordinates,
} from "./step-dialog";
import { useBeldium } from "./store";
import { SealTable } from "./seal-table";

type StepProps = { batch: Batch; onClose: () => void };

/** The steps a person can take from the batch page, in the order they come up. */
const STEPS: {
  action: string;
  label: string;
  Form: React.ComponentType<StepProps>;
  quiet?: boolean;
}[] = [
  { action: "advance", label: "Move to the next stage", Form: AdvanceForm },
  {
    action: "assign_site_inspection",
    label: "Assign an inspector",
    Form: (props) => <AssignForm {...props} kind="site_inspection" />,
  },
  { action: "submit_site_inspection", label: "Report on the site", Form: SiteInspectionForm },
  {
    action: "assign_sampling",
    label: "Assign a sampler",
    Form: (props) => <AssignForm {...props} kind="sampling" />,
  },
  { action: "submit_sampling_record", label: "Record the sample", Form: SamplingForm },
  { action: "create_test_request", label: "Request the test", Form: TestRequestForm },
  { action: "hand_over", label: "Hand the sample over", Form: HandoverForm },
  { action: "confirm_handover", label: "Confirm you received it", Form: ConfirmHandoverForm },
  { action: "record_lab_receipt", label: "Receive at the laboratory", Form: LabReceiptForm },
  { action: "submit_assay_report", label: "Submit the assay report", Form: AssayForm },
  { action: "record_decision", label: "Record the decision", Form: DecisionForm },
  { action: "sign_off_evidence", label: "Sign off the evidence", Form: SignOffForm },
  { action: "issue_certificate", label: "Issue the certificate", Form: CertificateForm },
  { action: "raise_hold", label: "Put on HOLD", Form: RaiseHoldForm, quiet: true },
];

export function BatchSteps({ batch }: { batch: Batch }) {
  const [open, setOpen] = React.useState<string | null>(null);
  const steps = STEPS.filter((step) => batch.my_actions.includes(step.action));
  const current = steps.find((step) => step.action === open);
  if (steps.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {steps.map((step) => (
        <Button
          key={step.action}
          variant={step.quiet ? "outline" : "default"}
          onClick={() => setOpen(step.action)}
        >
          {step.label}
        </Button>
      ))}
      {current ? <current.Form batch={batch} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}

/** Sends one plain step and says what came of it, going by the batch that came back. */
function useStep(batch: Batch) {
  const run = useBatchStep();
  return async <S extends BatchStep>(step: S, body: BatchStepInput[S], done: string) => {
    const after = await run.mutateAsync(() => takeBatchStep(batch.id, step, body));
    announce(batch, after, done);
    return after;
  };
}

function announce(before: Batch, after: Batch, done: string) {
  const known = new Set(before.holds.map((hold) => hold.id));
  const raised = after.holds.filter((hold) => !hold.released && !known.has(hold.id));
  if (raised.length) {
    toast.warning(`${done} The batch is now on HOLD: ${raised.map(holdWords).join(" ")}`, {
      duration: 12_000,
    });
  } else if (after.on_hold && !before.on_hold) {
    toast.warning(`${done} The batch is now on HOLD.`, { duration: 12_000 });
  } else {
    toast.success(done);
  }
}

const holdWords = (hold: BatchHold) => `${hold.reason_label}. ${hold.detail}`;

// --- choosing an organisation -----------------------------------------------------

/**
 * Organisations that hold one of the Q&C roles. Q&C reads the role assignments,
 * which name exactly who is approved. Anyone else gets the register by type,
 * and the server refuses a company that is not approved.
 */
function usePartnerOptions(role: "INS" | "SMP" | "LAB" | "LOG", type: OrganisationType | null) {
  const { canDo } = useBeldium();
  const assigned = useRoleAssignments(
    { role_code: role, status: "active" },
    canDo("users_and_roles", "read"),
  );
  const register = useOrganisationDirectory(
    type ? { organisation_type: type, page_size: 100 } : {},
    { enabled: type !== null },
  );
  const names = new Map<string, string>();
  for (const row of assigned.data?.results ?? []) {
    if (row.organisation_id) names.set(row.organisation_id, row.organisation_name);
  }
  for (const org of type ? (register.data?.results ?? []) : []) names.set(org.id, org.name);
  return [...names]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

// --- forms -----------------------------------------------------------------------

function AdvanceForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  return (
    <StepDialog
      title="Move this batch to its next stage?"
      description="Everything the next stage needs is in."
      submitLabel="Move on"
      ready
      onClose={onClose}
      onSubmit={async () => void (await step("advance", {}, "The batch moved on."))}
    />
  );
}

function AssignForm({
  batch,
  kind,
  onClose,
}: StepProps & { kind: "site_inspection" | "sampling" }) {
  const step = useStep(batch);
  const inspecting = kind === "site_inspection";
  const options = usePartnerOptions(
    inspecting ? "INS" : "SMP",
    inspecting ? "inspection_body" : null,
  );
  const [organisation, setOrganisation] = React.useState("");
  return (
    <StepDialog
      title={inspecting ? "Assign an inspector" : "Assign a sampler"}
      description="The supplier can't inspect or sample its own batch."
      submitLabel="Assign"
      ready={Boolean(organisation)}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "assign",
          { kind, organisation_id: organisation },
          inspecting ? "Inspector assigned." : "Sampler assigned.",
        ))
      }
    >
      <SelectField
        id="assign-organisation"
        label={inspecting ? "Third-Party Inspector" : "Field Sampler"}
        hint={
          options.length
            ? undefined
            : `No organisation holds the ${inspecting ? "Third-Party Inspector" : "Field Sampler"} role yet. Give the role under Users and roles first.`
        }
        value={organisation}
        onChange={setOrganisation}
        options={options}
      />
    </StepDialog>
  );
}

function SiteInspectionForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const [position, setPosition] = React.useState<Coordinates | null>(null);
  const [matches, setMatches] = React.useState<boolean | null>(null);
  const [findings, setFindings] = React.useState("");
  return (
    <StepDialog
      title="Site inspection report"
      description="Once sent, the report can't be changed."
      submitLabel="Send report"
      ready={position !== null && matches !== null && (matches || Boolean(findings.trim()))}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "site-inspection",
          {
            ...withPhoneTime(position!),
            findings: findings.trim(),
            site_matches_declaration: matches!,
          },
          "Site inspection report sent.",
        ))
      }
    >
      <PositionField value={position} onChange={setPosition} />
      <YesNoField
        name="site-matches"
        label="Does the site match the declaration?"
        value={matches}
        onChange={setMatches}
        no="No, this puts the batch on HOLD"
      />
      <FormField
        id="site-findings"
        label="Findings"
        hint={matches === false ? "Say what does not match." : undefined}
      >
        <Textarea
          id="site-findings"
          value={findings}
          onChange={(e) => setFindings(e.target.value)}
        />
      </FormField>
    </StepDialog>
  );
}

function SamplingForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const [position, setPosition] = React.useState<Coordinates | null>(null);
  const [seal, setSeal] = React.useState("");
  const [mass, setMass] = React.useState("");
  const [noConflict, setNoConflict] = React.useState(false);
  const [notes, setNotes] = React.useState("");
  return (
    <StepDialog
      title="Sampling record"
      description="Once sent, the record can't be changed and the chain of custody starts."
      submitLabel="Seal and send"
      ready={position !== null && Boolean(seal.trim()) && Number(mass) > 0 && noConflict}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "sampling-record",
          {
            ...withPhoneTime(position!),
            seal_number: seal.trim(),
            sample_mass_kg: mass.trim(),
            no_conflict_of_interest: noConflict,
            notes: notes.trim(),
          },
          "Sampling record sent.",
        ))
      }
    >
      <PositionField value={position} onChange={setPosition} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="sample-seal" label="Seal number">
          <Input id="sample-seal" value={seal} onChange={(e) => setSeal(e.target.value)} />
        </FormField>
        <FormField id="sample-mass" label="Sample weight (kg)">
          <Input
            id="sample-mass"
            inputMode="decimal"
            value={mass}
            onChange={(e) => setMass(e.target.value)}
          />
        </FormField>
      </div>
      <FormField id="sample-notes" label="Notes (optional)">
        <Textarea id="sample-notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </FormField>
      <label className="flex items-start gap-2 text-sm">
        <Checkbox
          checked={noConflict}
          onCheckedChange={(checked) => setNoConflict(checked === true)}
          className="mt-0.5"
        />
        I have no conflict of interest with the supplier or the buyer of this batch.
      </label>
    </StepDialog>
  );
}

function TestRequestForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const options = usePartnerOptions("LAB", "laboratory");
  const [laboratory, setLaboratory] = React.useState("");
  return (
    <StepDialog
      title="Request the test"
      description="The laboratory tests every parameter on the buyer's specification."
      submitLabel="Send request"
      ready={Boolean(laboratory)}
      onClose={onClose}
      onSubmit={async () =>
        void (await step("test-request", { laboratory_id: laboratory }, "Test request sent."))
      }
    >
      <SelectField
        id="test-laboratory"
        label="Testing Laboratory"
        value={laboratory}
        onChange={setLaboratory}
        options={options}
      />
    </StepDialog>
  );
}

function HandoverForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const carriers = usePartnerOptions("LOG", "logistics_company");
  const laboratories = usePartnerOptions("LAB", "laboratory");
  const [receiver, setReceiver] = React.useState("");
  const [position, setPosition] = React.useState<Coordinates | null>(null);
  const [seal, setSeal] = React.useState("");
  const [intact, setIntact] = React.useState<boolean | null>(null);
  const options = [
    ...carriers.map((o) => ({ ...o, label: `${o.label} (logistics)` })),
    ...laboratories.map((o) => ({ ...o, label: `${o.label} (laboratory)` })),
  ];
  return (
    <StepDialog
      title="Hand the sample over"
      description="The receiver confirms on their own account. Read the seal number from the seal itself."
      submitLabel="Hand over"
      ready={Boolean(receiver) && position !== null && Boolean(seal.trim()) && intact !== null}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "handover",
          {
            ...withPhoneTime(position!),
            to_organisation_id: receiver,
            seal_number: seal.trim(),
            seal_intact: intact!,
          },
          "Handover recorded. It waits for the receiver to confirm.",
        ))
      }
    >
      <SelectField
        id="handover-receiver"
        label="Handing to"
        hint="An approved Logistics Provider, or the laboratory on the test request."
        value={receiver}
        onChange={setReceiver}
        options={options}
      />
      <SealFields seal={seal} setSeal={setSeal} intact={intact} setIntact={setIntact} />
      <PositionField value={position} onChange={setPosition} />
    </StepDialog>
  );
}

function SealFields({
  seal,
  setSeal,
  intact,
  setIntact,
}: {
  seal: string;
  setSeal: (value: string) => void;
  intact: boolean | null;
  setIntact: (value: boolean) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField id="seal-number" label="Seal number you read">
        <Input id="seal-number" value={seal} onChange={(e) => setSeal(e.target.value)} />
      </FormField>
      <YesNoField
        name="seal-intact"
        label="Is the seal intact?"
        value={intact}
        onChange={setIntact}
        no="No, this puts the batch on HOLD"
      />
    </div>
  );
}

function ConfirmHandoverForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const [position, setPosition] = React.useState<Coordinates | null>(null);
  const [seal, setSeal] = React.useState("");
  const [intact, setIntact] = React.useState<boolean | null>(null);
  return (
    <StepDialog
      title="Confirm you received the sample"
      description="Confirm while the giver is with you. The server compares both positions."
      submitLabel="Confirm"
      ready={position !== null && Boolean(seal.trim()) && intact !== null}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "confirm-handover",
          { ...withPhoneTime(position!), seal_number: seal.trim(), seal_intact: intact! },
          "Handover confirmed.",
        ))
      }
    >
      <SealFields seal={seal} setSeal={setSeal} intact={intact} setIntact={setIntact} />
      <PositionField value={position} onChange={setPosition} />
    </StepDialog>
  );
}

function LabReceiptForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const [seal, setSeal] = React.useState("");
  const [intact, setIntact] = React.useState<boolean | null>(null);
  const [condition, setCondition] = React.useState("");
  return (
    <StepDialog
      title="Receive the sample"
      submitLabel="Record receipt"
      ready={Boolean(seal.trim()) && intact !== null}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "lab-receipt",
          { seal_number: seal.trim(), seal_intact: intact!, condition_note: condition.trim() },
          "Sample received.",
        ))
      }
    >
      <SealFields seal={seal} setSeal={setSeal} intact={intact} setIntact={setIntact} />
      <FormField id="receipt-condition" label="Condition on arrival">
        <Textarea
          id="receipt-condition"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />
      </FormField>
    </StepDialog>
  );
}

function AssayForm({ batch, onClose }: StepProps) {
  const run = useBatchStep();
  const limits = batch.test_request?.limits ?? [];
  const [file, setFile] = React.useState<File | null>(null);
  const [seal, setSeal] = React.useState("");
  const [rows, setRows] = React.useState<Record<string, { value: string; uncertainty: string }>>(
    {},
  );
  const row = (analyte: string) => rows[analyte] ?? { value: "", uncertainty: "" };
  const complete = limits.every(
    (limit) => row(limit.analyte).value.trim() && row(limit.analyte).uncertainty.trim(),
  );
  const replacing = (batch.assay_reports ?? []).length > 0;
  return (
    <StepDialog
      title={replacing ? "Send a corrected assay report" : "Submit the assay report"}
      description={
        replacing
          ? "The earlier report stays on the record, marked as replaced."
          : "Every parameter needs a measured value and its uncertainty."
      }
      submitLabel="Submit report"
      ready={file !== null && Boolean(seal.trim()) && limits.length > 0 && complete}
      onClose={onClose}
      onSubmit={async () => {
        const after = await run.mutateAsync(() =>
          submitAssayReport(batch.id, {
            file: file!,
            seal_number: seal.trim(),
            results: limits.map((limit) => ({
              analyte: limit.analyte,
              method: limit.method ?? "",
              unit: limit.unit ?? "",
              value: row(limit.analyte).value.trim(),
              uncertainty: row(limit.analyte).uncertainty.trim(),
            })),
          }),
        );
        announce(batch, after, "Assay report submitted.");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="assay-file" label="Signed report (PDF, up to 10 MB)">
          <Input
            id="assay-file"
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </FormField>
        <FormField id="assay-seal" label="Seal number on the report">
          <Input id="assay-seal" value={seal} onChange={(e) => setSeal(e.target.value)} />
        </FormField>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase">
              <th className="py-2 pr-3 font-semibold">Parameter</th>
              <th className="py-2 pr-3 font-semibold">Method</th>
              <th className="py-2 pr-3 font-semibold">Result</th>
              <th className="py-2 font-semibold">Uncertainty (±)</th>
            </tr>
          </thead>
          <tbody>
            {limits.map((limit) => (
              <tr key={limit.analyte}>
                <td className="py-2 pr-3 font-medium text-navy">
                  {limit.analyte}
                  {limit.unit ? ` (${limit.unit})` : ""}
                </td>
                <td className="py-2 pr-3 text-muted-foreground">{limit.method || "Not stated"}</td>
                {(["value", "uncertainty"] as const).map((key) => (
                  <td key={key} className="py-2 pr-3">
                    <Input
                      aria-label={`${limit.analyte} ${key === "value" ? "result" : "uncertainty"}`}
                      inputMode="decimal"
                      value={row(limit.analyte)[key]}
                      onChange={(e) =>
                        setRows((all) => ({
                          ...all,
                          [limit.analyte]: { ...row(limit.analyte), [key]: e.target.value },
                        }))
                      }
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StepDialog>
  );
}

const OUTCOMES: { value: DecisionOutcome; label: string }[] = [
  { value: "PASS", label: "PASS" },
  { value: "BORDERLINE", label: "BORDERLINE (HOLD)" },
  { value: "FAIL", label: "FAIL" },
];

function DecisionForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const simulation = isSimulation(batch);
  const settings = useQualitySettings(!simulation);
  const ruleMissing = settings.data?.results.some(
    (setting) => setting.setting_key === "borderline_rule" && setting.is_placeholder,
  );
  const report = (batch.assay_reports ?? []).filter((r) => !r.superseded).at(-1);
  const rows = (batch.test_request?.limits ?? []).map((limit) => {
    const result = report?.results.find((r) => r.analyte === limit.analyte);
    return {
      limit,
      result,
      byHand: simulation
        ? borderlineByHand(limit, result?.value ?? "", result?.uncertainty ?? "")
        : null,
    };
  });
  const [chosen, setChosen] = React.useState<Record<string, DecisionOutcome>>({});
  const [note, setNote] = React.useState("");
  const outcomes = rows.map(({ limit }) => chosen[limit.analyte]);
  const overall = outcomes.includes("FAIL")
    ? "FAIL"
    : outcomes.includes("BORDERLINE")
      ? "BORDERLINE"
      : "PASS";
  return (
    <StepDialog
      title="Record the quality decision"
      description={
        simulation
          ? "For this simulation, you apply the borderline rule by hand. PASS needs the result and its uncertainty to sit wholly inside the limit. Anything that reaches the limit is BORDERLINE and goes on HOLD."
          : "One outcome for each parameter. Any FAIL fails the batch, and any BORDERLINE puts it on HOLD."
      }
      submitLabel={outcomes.every(Boolean) ? `Record ${overall}` : "Record decision"}
      danger={overall === "FAIL" && outcomes.every(Boolean)}
      ready={rows.length > 0 && outcomes.every(Boolean)}
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "decision",
          {
            parameters: rows.map(({ limit }) => ({
              analyte: limit.analyte,
              outcome: chosen[limit.analyte]!,
            })),
            note: note.trim(),
          },
          `Decision recorded: ${overall}.`,
        ))
      }
    >
      {simulation ? <SimulationPill /> : null}
      {ruleMissing ? (
        <p className="rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-xs">
          Q&C has not set the borderline rule yet, so the server refuses decisions on real batches.
        </p>
      ) : null}
      <div className="space-y-3">
        {rows.map(({ limit, result, byHand }) => (
          <div key={limit.analyte} className="rounded-lg border border-border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <p className="font-medium text-navy">{limit.analyte}</p>
              <p className="text-muted-foreground">
                {result ? `${result.value} ± ${result.uncertainty} ${result.unit}` : "No result"}
                {" · "}
                {limitText(limit)}
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              {OUTCOMES.map(({ value, label }) => {
                // On a simulation the rule by hand shuts PASS out. The server checks it again.
                const shut = simulation && value === "PASS" && byHand !== "PASS";
                return (
                  <label
                    key={value}
                    className={
                      shut
                        ? "inline-flex items-center gap-2 opacity-50"
                        : "inline-flex items-center gap-2"
                    }
                  >
                    <input
                      type="radio"
                      name={`outcome-${limit.analyte}`}
                      disabled={shut}
                      checked={chosen[limit.analyte] === value}
                      onChange={() => setChosen((all) => ({ ...all, [limit.analyte]: value }))}
                    />
                    {label}
                  </label>
                );
              })}
            </div>
            {simulation ? (
              <p className="mt-2 text-xs text-muted-foreground">
                {byHand
                  ? `By hand, the rule gives ${byHand} here.`
                  : "The rule can't be applied: a limit, result or uncertainty is missing."}
              </p>
            ) : null}
          </div>
        ))}
      </div>
      <FormField id="decision-note" label="Note (optional)">
        <Textarea id="decision-note" value={note} onChange={(e) => setNote(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}

function SignOffForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const readings = signOffSealReadings(batch);
  const problems = sealProblems(readings);
  return (
    <StepDialog
      title="Sign off the evidence package"
      description="The seal number must be the same on the sampling record, every custody entry and the laboratory receipt."
      submitLabel="Sign off"
      ready
      onClose={onClose}
      onSubmit={async () =>
        void (await step("evidence-sign-off", {}, "Evidence package signed off."))
      }
    >
      <SealTable readings={readings} />
      {problems.length ? (
        <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs">
          These seal numbers don't all match. Signing off is likely to be refused and to put the
          batch on HOLD.
        </p>
      ) : null}
    </StepDialog>
  );
}

function CertificateForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const simulation = isSimulation(batch);
  return (
    <StepDialog
      title={simulation ? "Issue the simulation certificate?" : "Issue the certificate?"}
      description={
        simulation
          ? "It carries its own number and the SIMULATION mark, and the public check says it isn't valid."
          : "The certificate is checked against the whole record first. Once issued, it can't be changed."
      }
      submitLabel="Issue certificate"
      ready
      onClose={onClose}
      onSubmit={async () =>
        void (await step(
          "certificate",
          {},
          simulation ? "Simulation certificate issued." : "Certificate issued.",
        ))
      }
    />
  );
}

function RaiseHoldForm({ batch, onClose }: StepProps) {
  const step = useStep(batch);
  const [detail, setDetail] = React.useState("");
  return (
    <StepDialog
      title="Put this batch on HOLD"
      description="Nothing moves on until Q&C releases the HOLD."
      submitLabel="Put on HOLD"
      danger
      ready={Boolean(detail.trim())}
      onClose={onClose}
      onSubmit={async () =>
        void (await step("holds", { detail: detail.trim() }, "The HOLD is recorded."))
      }
    >
      <FormField id="hold-detail" label="Reason">
        <Textarea id="hold-detail" value={detail} onChange={(e) => setDetail(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}

/** Releases one HOLD. What it says afterwards follows the record, not the click. */
export function ReleaseHoldForm({ batch, hold, onClose }: StepProps & { hold: BatchHold }) {
  const run = useBatchStep();
  const [reason, setReason] = React.useState("");
  return (
    <StepDialog
      title="Release this HOLD?"
      description={`${hold.reason_label}. ${hold.detail}`}
      submitLabel="Release HOLD"
      ready={Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        const after = await run.mutateAsync(() =>
          releaseBatchHold(batch.id, hold.id, reason.trim()),
        );
        if (after.holds.find((row) => row.id === hold.id)?.released) {
          toast.success("HOLD released.");
        } else {
          toast.info("Sent for second approval. The batch stays on HOLD until it is approved.");
        }
      }}
    >
      <FormField id="release-reason" label="Reason">
        <Textarea id="release-reason" value={reason} onChange={(e) => setReason(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}

export function EvidenceUploadForm({ batch, item, onClose }: StepProps & { item: EvidenceEntry }) {
  const run = useBatchStep();
  const supplierId = batch.declaration?.supplier_organisation_id ?? null;
  const [file, setFile] = React.useState<File | null>(null);
  const [forSupplier, setForSupplier] = React.useState(false);
  return (
    <StepDialog
      title={item.evidence_item_id ? "Replace this evidence" : "Upload evidence"}
      description={item.item_key}
      submitLabel="Upload"
      ready={file !== null}
      onClose={onClose}
      onSubmit={async () => {
        await run.mutateAsync(() =>
          uploadBatchEvidence(batch.id, {
            item_key: item.item_key,
            file: file!,
            on_behalf_of_id: forSupplier && supplierId ? supplierId : undefined,
          }),
        );
        toast.success(
          forSupplier
            ? "Uploaded for the supplier. It waits for the second approver."
            : "Uploaded. Another Q&C person must verify it.",
        );
      }}
    >
      <FormField id="evidence-file" label="File (PDF, Word, Excel, ZIP, JPEG or PNG, up to 10 MB)">
        <Input
          id="evidence-file"
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.jpg,.jpeg,.png"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </FormField>
      {supplierId ? (
        <label className="flex items-start gap-2 text-sm">
          <Checkbox
            checked={forSupplier}
            onCheckedChange={(checked) => setForSupplier(checked === true)}
            className="mt-0.5"
          />
          I'm entering this on behalf of {batch.declaration?.supplier_name}. It then needs the
          second approver.
        </label>
      ) : null}
    </StepDialog>
  );
}

export function EvidenceReviewForm({ batch, item, onClose }: StepProps & { item: EvidenceEntry }) {
  const run = useBatchStep();
  const [verified, setVerified] = React.useState<boolean | null>(null);
  const [note, setNote] = React.useState("");
  return (
    <StepDialog
      title="Check this evidence"
      description={`${item.item_key}. Nobody verifies evidence they uploaded themselves.`}
      submitLabel="Save check"
      ready={verified !== null && (verified || Boolean(note.trim()))}
      onClose={onClose}
      onSubmit={async () => {
        await run.mutateAsync(() =>
          reviewBatchEvidence(batch.id, item.evidence_item_id!, {
            verified: verified!,
            note: note.trim(),
          }),
        );
        toast.success(verified ? "Evidence verified." : "Marked as not verified.");
      }}
    >
      <YesNoField
        name="evidence-verified"
        label="Is this evidence right?"
        value={verified}
        onChange={setVerified}
        yes="Verified"
        no="Not verified"
      />
      <FormField
        id="evidence-note"
        label={verified === false ? "What is wrong" : "Note (optional)"}
      >
        <Textarea id="evidence-note" value={note} onChange={(e) => setNote(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}
