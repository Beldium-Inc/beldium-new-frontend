import * as React from "react";

import { Button } from "@/components/ui/button";
import { PageHeader, Panel } from "@/shared/sectors/processing/bpc";
import {
  SAMPLE_ASSIGNMENTS,
  authorizedFacilities,
  fmt,
  now,
  reconciliationDifference,
  rid,
  type Batch,
  type Intake,
  type Output,
} from "@/shared/sectors/processing/practice/data";
import { usePracticeOperator } from "@/verticals/processing/practice/operator";
import { audit, mutate, SELF_ID } from "@/shared/sectors/processing/practice/store";
import {
  DataTable,
  Loading,
  Notice,
  PracticeBanner,
  SelectField,
  StatusPill,
  TextField,
} from "@/shared/sectors/processing/practice/ui";

// Intake, production batches and output lots. Only facilities with a final
// Verified or Conditionally Eligible decision may record operations, and only
// the operator's own personnel create these records: reviewers read them.

const LOCKED_NOTICE =
  "Operations unlock for facilities with a final Verified or Conditionally Eligible decision.";

function Failure({ message }: { message: string }) {
  return message ? (
    <p role="alert" className="mt-2 text-sm text-destructive">
      {message}
    </p>
  ) : null;
}

export function IntakeScreen() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  const { db, app, actor } = ctx;
  const facilities = authorizedFacilities(app);
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Mineral intake"
        description="Records are created by authorized operator personnel only. Compliance reviewers can inspect, never edit."
      />
      <PracticeBanner />
      {facilities.length ? (
        <IntakeForm
          facilities={facilities.map((f) => f.name)}
          by={actor}
          onSave={(i) =>
            mutate((d) => {
              (d.intake[SELF_ID] ??= []).unshift(i);
              audit(
                d,
                actor,
                "Processing Operator",
                "Mineral intake recorded",
                i.id,
                `${i.quantity} ${i.unit} (${i.basis}) ${i.mineral}`,
              );
            })
          }
        />
      ) : (
        <Notice>
          No facility currently holds a final Verified or Conditionally Eligible decision, so
          operations cannot be recorded yet.
        </Notice>
      )}
      <DataTable
        head={[
          "Intake",
          "Assignment",
          "Facility",
          "Mineral",
          "Source",
          "Quantity",
          "Received",
          "Quality / weighbridge",
        ]}
        rows={(db.intake[SELF_ID] ?? []).map((i) => [
          <span key="i" className="font-mono text-xs">
            {i.id}
          </span>,
          i.assignment,
          i.facility,
          i.mineral,
          i.source,
          `${i.quantity} ${i.unit} (${i.basis})`,
          `${fmt(i.at)} · ${i.receivedBy}`,
          `${i.qualityRef} · ${i.weighRef}`,
        ])}
      />
    </div>
  );
}

function IntakeForm({
  facilities,
  by,
  onSave,
}: {
  facilities: string[];
  by: string;
  onSave: (intake: Intake) => void;
}) {
  const blank = {
    assignment: "",
    facility: "",
    mineral: "",
    source: "",
    quantity: "",
    unit: "t",
    basis: "Wet",
    qualityRef: "",
    weighRef: "",
  };
  const [f, setF] = React.useState(blank);
  const [error, setError] = React.useState("");
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  return (
    <Panel className="p-5">
      <h2 className="font-semibold">Record intake</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <SelectField
          label="Assignment"
          value={f.assignment}
          options={SAMPLE_ASSIGNMENTS.map((a) => a.id)}
          onChange={(v) => {
            const a = SAMPLE_ASSIGNMENTS.find((x) => x.id === v);
            setF({
              ...f,
              assignment: v,
              mineral: a?.mineral ?? f.mineral,
              source: a?.owner ?? f.source,
              qualityRef: a?.quality ?? f.qualityRef,
            });
          }}
        />
        <SelectField
          label="Facility"
          value={f.facility}
          onChange={set("facility")}
          options={facilities}
        />
        <TextField label="Mineral type" value={f.mineral} onChange={set("mineral")} />
        <TextField label="Source organization" value={f.source} onChange={set("source")} />
        <TextField
          label="Received quantity"
          type="number"
          value={f.quantity}
          onChange={set("quantity")}
        />
        <SelectField
          label="Measurement basis"
          value={f.basis}
          onChange={set("basis")}
          options={["Wet", "Dry"]}
        />
        <TextField
          label="Quality evidence reference"
          value={f.qualityRef}
          onChange={set("qualityRef")}
        />
        <TextField
          label="Weighbridge / measurement ref"
          value={f.weighRef}
          onChange={set("weighRef")}
        />
      </div>
      <Failure message={error} />
      <Button
        className="mt-4"
        onClick={() => {
          if (!f.facility || !f.mineral || !(Number(f.quantity) > 0))
            return setError("Facility, mineral and a positive quantity are required.");
          setError("");
          onSave({
            id: rid("BPC-INT"),
            assignment: f.assignment,
            facility: f.facility,
            mineral: f.mineral,
            source: f.source,
            quantity: Number(f.quantity),
            unit: f.unit,
            basis: f.basis as Intake["basis"],
            at: now(),
            receivedBy: by,
            qualityRef: f.qualityRef,
            weighRef: f.weighRef,
          });
          setF(blank);
        }}
      >
        Save intake
      </Button>
    </Panel>
  );
}

export function ProductionScreen() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  const { db, app, actor } = ctx;
  const facilities = authorizedFacilities(app);
  const batches = db.batches[SELF_ID] ?? [];
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Processing batches"
        description="Input = Outputs + Residues + Accounted losses + Reconciliation difference. Wet and dry tonnes are never silently equated; no recovery rates are calculated."
      />
      <PracticeBanner />
      {facilities.length ? (
        <BatchForm
          intakes={(db.intake[SELF_ID] ?? []).map((i) => i.id)}
          facilities={facilities.map((f) => f.name)}
          methods={Array.from(new Set(facilities.flatMap((f) => f.methods)))}
          operator={actor}
          onSave={(b) =>
            mutate((d) => {
              (d.batches[SELF_ID] ??= []).unshift(b);
              audit(
                d,
                b.operator,
                "Processing Operator",
                "Processing batch recorded",
                b.id,
                `${b.method} at ${b.facility}`,
              );
            })
          }
        />
      ) : (
        <Notice>{LOCKED_NOTICE}</Notice>
      )}
      <DataTable
        head={[
          "Batch",
          "Facility / method",
          "Input lot",
          "Input",
          "Outputs",
          "Residues",
          "Losses",
          "Difference",
          "Timing",
        ]}
        rows={batches.map((b) => {
          const diff = reconciliationDifference(b);
          return [
            <span key="i" className="font-mono text-xs">
              {b.id}
            </span>,
            `${b.facility} · ${b.method}`,
            b.inputLot,
            `${b.input} ${b.unit} ${b.basis}`,
            b.outputs,
            b.residues,
            b.losses,
            <StatusPill key="d" status={diff === 0 ? "Reconciled" : `Discrepancy ${diff}`} />,
            `${fmt(b.start)} → ${b.end ? fmt(b.end) : "Active"}`,
          ];
        })}
      />
    </div>
  );
}

function BatchForm({
  intakes,
  facilities,
  methods,
  operator,
  onSave,
}: {
  intakes: string[];
  facilities: string[];
  methods: string[];
  operator: string;
  onSave: (batch: Batch) => void;
}) {
  const blank = {
    facility: "",
    inputLot: "",
    method: "",
    input: "",
    outputs: "",
    residues: "",
    losses: "",
    basis: "Dry",
    conditions: "",
    outputLots: "",
    exceptions: "",
    complete: "No",
  };
  const [f, setF] = React.useState(blank);
  const [error, setError] = React.useState("");
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const n = (v: string) => Number(v) || 0;
  const diff = reconciliationDifference({
    input: n(f.input),
    outputs: n(f.outputs),
    residues: n(f.residues),
    losses: n(f.losses),
  });
  return (
    <Panel className="p-5">
      <h2 className="font-semibold">Record processing batch</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-4">
        <SelectField
          label="Facility"
          value={f.facility}
          onChange={set("facility")}
          options={facilities}
        />
        <SelectField
          label="Input lot (intake)"
          value={f.inputLot}
          onChange={set("inputLot")}
          options={intakes}
        />
        <SelectField
          label="Processing method"
          value={f.method}
          onChange={set("method")}
          options={methods}
        />
        <SelectField
          label="Measurement basis"
          value={f.basis}
          onChange={set("basis")}
          options={["Dry", "Wet"]}
        />
        <TextField
          label="Input quantity (t)"
          type="number"
          value={f.input}
          onChange={set("input")}
        />
        <TextField
          label="Recorded outputs (t)"
          type="number"
          value={f.outputs}
          onChange={set("outputs")}
        />
        <TextField
          label="Recorded residues (t)"
          type="number"
          value={f.residues}
          onChange={set("residues")}
        />
        <TextField
          label="Accounted losses (t)"
          type="number"
          value={f.losses}
          onChange={set("losses")}
        />
        <TextField
          label="Output lot references"
          value={f.outputLots}
          onChange={set("outputLots")}
        />
        <TextField
          label="Declared operating conditions"
          value={f.conditions}
          onChange={set("conditions")}
        />
        <TextField label="Exceptions" value={f.exceptions} onChange={set("exceptions")} />
        <SelectField
          label="Completed?"
          value={f.complete}
          onChange={set("complete")}
          options={["No", "Yes"]}
        />
      </div>
      <p className="mt-3 text-sm">
        Reconciliation difference:{" "}
        <strong>
          {diff} t ({f.basis})
        </strong>{" "}
        {diff !== 0 ? (
          <span className="text-warning-foreground">(will be flagged as an exception)</span>
        ) : null}
      </p>
      <Failure message={error} />
      <Button
        className="mt-3"
        onClick={() => {
          if (!f.facility || !f.method || !(n(f.input) > 0))
            return setError("Facility, method and a positive input quantity are required.");
          setError("");
          onSave({
            id: rid("BPC-BAT"),
            facility: f.facility,
            inputLot: f.inputLot,
            method: f.method,
            input: n(f.input),
            outputs: n(f.outputs),
            residues: n(f.residues),
            losses: n(f.losses),
            unit: "t",
            basis: f.basis as Batch["basis"],
            start: now(),
            end: f.complete === "Yes" ? now() : "",
            operator,
            conditions: f.conditions,
            outputLots: f.outputLots,
            exceptions:
              diff !== 0 ? `Reconciliation difference ${diff} t. ${f.exceptions}` : f.exceptions,
          });
          setF(blank);
        }}
      >
        Save batch
      </Button>
    </Panel>
  );
}

export function OutputScreen() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  const { db, app, actor } = ctx;
  const allowed = authorizedFacilities(app).length > 0;
  const rows = db.outputs[SELF_ID] ?? [];
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Output lots & dispatch"
        description="Created by authorized operator personnel. Downstream: warehousing, logistics or export."
      />
      <PracticeBanner />
      {allowed ? (
        <OutputForm
          batches={(db.batches[SELF_ID] ?? []).map((b) => b.id)}
          onSave={(o) =>
            mutate((d) => {
              (d.outputs[SELF_ID] ??= []).unshift(o);
              audit(
                d,
                actor,
                "Processing Operator",
                "Output lot recorded",
                o.id,
                `${o.quantity} t ${o.product} from ${o.batch}`,
              );
            })
          }
        />
      ) : (
        <Notice>{LOCKED_NOTICE}</Notice>
      )}
      <DataTable
        head={[
          "Output lot",
          "Batch",
          "Product",
          "Quantity",
          "Quality evidence",
          "Storage",
          "Logistics",
          "Dispatch",
        ]}
        rows={rows.map((o) => [
          <span key="i" className="font-mono text-xs">
            {o.id}
          </span>,
          o.batch,
          o.product,
          `${o.quantity} ${o.unit}`,
          o.qualityRef,
          o.storage,
          o.logisticsRef,
          o.dispatchedAt ? `${fmt(o.dispatchedAt)} → ${o.receiver}` : "Not dispatched",
        ])}
      />
    </div>
  );
}

function OutputForm({ batches, onSave }: { batches: string[]; onSave: (output: Output) => void }) {
  const blank = {
    batch: "",
    product: "",
    quantity: "",
    qualityRef: "",
    storage: "",
    logisticsRef: "",
    receiver: "",
    dispatch: "No",
  };
  const [f, setF] = React.useState(blank);
  const [error, setError] = React.useState("");
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  return (
    <Panel className="p-5">
      <h2 className="font-semibold">Record output lot</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-4">
        <SelectField label="Batch" value={f.batch} onChange={set("batch")} options={batches} />
        <TextField label="Mineral product" value={f.product} onChange={set("product")} />
        <TextField
          label="Quantity (t)"
          type="number"
          value={f.quantity}
          onChange={set("quantity")}
        />
        <TextField label="Quality evidence ref" value={f.qualityRef} onChange={set("qualityRef")} />
        <TextField label="Storage destination" value={f.storage} onChange={set("storage")} />
        <TextField
          label="Logistics assignment ref"
          value={f.logisticsRef}
          onChange={set("logisticsRef")}
        />
        <TextField label="Receiving organization" value={f.receiver} onChange={set("receiver")} />
        <SelectField
          label="Dispatched now?"
          value={f.dispatch}
          onChange={set("dispatch")}
          options={["No", "Yes"]}
        />
      </div>
      <Failure message={error} />
      <Button
        className="mt-3"
        onClick={() => {
          if (!f.batch || !f.product || !(Number(f.quantity) > 0))
            return setError("Batch, product and a positive quantity are required.");
          setError("");
          onSave({
            id: rid("BPC-OUT"),
            batch: f.batch,
            product: f.product,
            quantity: Number(f.quantity),
            unit: "t",
            qualityRef: f.qualityRef,
            storage: f.storage,
            logisticsRef: f.logisticsRef,
            dispatchedAt: f.dispatch === "Yes" ? now() : "",
            receiver: f.receiver,
          });
          setF(blank);
        }}
      >
        Save output lot
      </Button>
    </Panel>
  );
}
