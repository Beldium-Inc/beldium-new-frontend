import { FlaskConical, OctagonAlert } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Field, FormDialog, fieldCls, fmtDateTime, pretty } from "@/components/beldium/ops";
import { Panel } from "@/components/beldium/stat-card";
import { StatusBadge } from "@/components/beldium/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  ConfirmReceiptInput,
  Delivery,
  Movement,
  MovementAssignment,
  MovementHold,
  NewWeighingInput,
  RaisedHoldReason,
  ReceiptCondition,
  Weighing,
  WeighingPoint,
} from "@/lib/api/operations";
import {
  canWeigh,
  checksServed,
  fmtTonnes,
  isSwap,
  netTonnes,
  openHolds,
  weighingProblem,
  weightDifference,
  type WeighingForm,
} from "@/lib/trips/checks";

// The check panels of one trip: HOLD, seal and weights, truck or driver
// changes, and the receiver's confirmation. They draw what they are given, so
// the live movement page and the practice trip use the same ones.

/** The step a dialog runs. Throws with the reason when it is refused. */
export type Submit<T> = (input: T) => Promise<void> | void;

/** Runs a dialog's step, keeps its error on screen and closes on success. */
function useStep(done: () => void) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const run = async (step: () => Promise<void> | void, success: string) => {
    setBusy(true);
    setError("");
    try {
      await step();
      toast.success(success);
      done();
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message
          ? cause.message
          : "Something went wrong. Try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, setError, run };
}

/** The practice data notice, worded and drawn as in every other sector. */
export function PracticeBanner({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-foreground"
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Practice data.</span> {children}
      </p>
    </div>
  );
}

// --- HOLD ------------------------------------------------------------------------

export function HoldBanner({
  movement,
  onRelease,
}: {
  movement: Movement;
  onRelease?: Submit<{ holdId: string; reason: string }> | undefined;
}) {
  const [releasing, setReleasing] = useState<MovementHold | null>(null);
  const holds = openHolds(movement);
  if (!movement.on_hold) return null;
  const canRelease = Boolean(onRelease && movement.can?.release_hold);

  return (
    <section
      role="alert"
      className="rounded-md border border-destructive/40 bg-destructive/10 p-5 text-foreground"
    >
      <div className="flex items-start gap-3">
        <OctagonAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-destructive">
              This trip is on HOLD
              {holds.length > 1 ? ` for ${holds.length} reasons` : ""}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              It can't move on, be handed over or be confirmed until each reason is released by a
              compliance reviewer outside the haulage company.
            </p>
          </div>
          <ul className="space-y-2">
            {holds.map((h) => (
              <li
                key={h.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-md border border-border bg-card px-3 py-2.5 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{h.reason_label || pretty(h.reason)}</p>
                  {h.detail ? <p className="mt-0.5 break-words">{h.detail}</p> : null}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {h.automatic ? "Raised by an automatic check" : `Raised by ${h.raised_by_name}`}{" "}
                    · {fmtDateTime(h.raised_at)}
                  </p>
                </div>
                {canRelease ? (
                  <Button size="sm" variant="outline" onClick={() => setReleasing(h)}>
                    Release
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {releasing && onRelease ? (
        <ReleaseHoldDialog
          hold={releasing}
          onClose={() => setReleasing(null)}
          onSubmit={onRelease}
        />
      ) : null}
    </section>
  );
}

function ReleaseHoldDialog({
  hold,
  onClose,
  onSubmit,
}: {
  hold: MovementHold;
  onClose: () => void;
  onSubmit: Submit<{ holdId: string; reason: string }>;
}) {
  const step = useStep(onClose);
  const [reason, setReason] = useState("");
  return (
    <FormDialog
      open
      onClose={onClose}
      title={`Release HOLD: ${hold.reason_label || pretty(hold.reason)}`}
      submitLabel="Release HOLD"
      busy={step.busy}
      error={step.error}
      onSubmit={() => {
        if (!reason.trim()) return step.setError("Write the reason for the release.");
        void step.run(() => onSubmit({ holdId: hold.id, reason: reason.trim() }), "HOLD released");
      }}
    >
      {hold.detail ? <p className="text-sm text-muted-foreground">{hold.detail}</p> : null}
      <Field label="Reason for release (kept on the record)">
        <Textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
      </Field>
    </FormDialog>
  );
}

const RAISE_REASONS: { value: RaisedHoldReason; label: string }[] = [
  { value: "manual", label: "Something is wrong with this trip" },
  { value: "documents", label: "A paper is in doubt" },
  { value: "route_blocked", label: "The route is blocked" },
];

export function RaiseHoldDialog({
  reference,
  onClose,
  onSubmit,
}: {
  reference: string;
  onClose: () => void;
  onSubmit: Submit<{ reason: RaisedHoldReason; detail: string }>;
}) {
  const step = useStep(onClose);
  const [reason, setReason] = useState<RaisedHoldReason>("manual");
  const [detail, setDetail] = useState("");
  return (
    <FormDialog
      open
      onClose={onClose}
      title={`Put ${reference} on HOLD`}
      submitLabel="Put on HOLD"
      busy={step.busy}
      error={step.error}
      onSubmit={() => {
        if (!detail.trim()) return step.setError("Say why the trip has to stop.");
        void step.run(() => onSubmit({ reason, detail: detail.trim() }), `${reference} is on HOLD`);
      }}
    >
      <Field label="Reason">
        <select
          className={fieldCls}
          value={reason}
          onChange={(e) => setReason(e.target.value as RaisedHoldReason)}
        >
          {RAISE_REASONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="What is wrong">
        <Textarea rows={3} value={detail} onChange={(e) => setDetail(e.target.value)} />
      </Field>
      <p className="text-xs text-muted-foreground">
        The trip stops until a compliance reviewer outside the haulage company releases it. You
        can't release a HOLD you raised yourself.
      </p>
    </FormDialog>
  );
}

// --- seal and weights --------------------------------------------------------------

export function CargoChecksPanel({
  movement,
  weighings,
  onRecord,
  onOpenEvidence,
}: {
  movement: Movement;
  weighings: Weighing[];
  onRecord?: Submit<NewWeighingInput> | undefined;
  onOpenEvidence?: ((weighing: Weighing) => void) | undefined;
}) {
  const [point, setPoint] = useState<WeighingPoint | null>(null);
  const loading = movement.loading ?? null;
  const arrival = movement.arrival ?? null;
  const corrected = weighings.filter((w) => !w.is_current);
  const difference =
    loading && arrival
      ? weightDifference(loading, arrival.net_tonnes, movement.weight_tolerance_percent)
      : null;

  const rows: [string, (w: Weighing) => React.ReactNode][] = [
    ["Seal number", (w) => <span className="font-medium">{w.seal_number}</span>],
    [
      "Seal",
      (w) =>
        w.seal_intact ? (
          <StatusBadge value="Intact" tone="success" />
        ) : (
          <StatusBadge value="Broken" tone="danger" />
        ),
    ],
    ["Gross (truck and load)", (w) => fmtTonnes(w.gross_tonnes)],
    ["Tare (empty truck)", (w) => fmtTonnes(w.tare_tonnes)],
    ["Net (the load)", (w) => <span className="font-medium">{fmtTonnes(w.net_tonnes)}</span>],
    ["Weighbridge ticket", (w) => w.weighbridge_reference || "-"],
    [
      "Ticket file",
      (w) =>
        !w.evidence_name ? (
          "-"
        ) : onOpenEvidence ? (
          <button
            type="button"
            className="text-left font-medium break-all text-primary hover:underline"
            onClick={() => onOpenEvidence(w)}
          >
            {w.evidence_name}
          </button>
        ) : (
          w.evidence_name
        ),
    ],
    ["Recorded", (w) => `${w.recorded_by_name}, ${fmtDateTime(w.recorded_at)}`],
  ];

  return (
    <Panel
      title="Seal and weights"
      description="Recorded at loading and again at arrival. A different seal, a broken seal or a weight outside the limit puts the trip on HOLD."
      action={
        onRecord ? (
          <div className="flex flex-wrap gap-2">
            {canWeigh(movement, "loading") ? (
              <Button size="sm" variant="outline" onClick={() => setPoint("loading")}>
                {loading ? "Correct loading" : "Record loading"}
              </Button>
            ) : null}
            {canWeigh(movement, "arrival") ? (
              <Button size="sm" variant="outline" onClick={() => setPoint("arrival")}>
                {arrival ? "Correct arrival" : "Record arrival"}
              </Button>
            ) : null}
          </div>
        ) : undefined
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              <th className="py-2 pr-3">Check</th>
              <th className="px-3 py-2">Loading</th>
              <th className="py-2 pl-3">Arrival</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, cell]) => (
              <tr key={label} className="border-b border-border/60">
                <th scope="row" className="py-2 pr-3 text-left font-normal text-muted-foreground">
                  {label}
                </th>
                <td className="px-3 py-2">{loading ? cell(loading) : "Not recorded"}</td>
                <td className="py-2 pl-3">{arrival ? cell(arrival) : "Not recorded"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {difference
          ? `Difference in the load: ${difference.tonnes > 0 ? "+" : ""}${fmtTonnes(difference.tonnes)}. `
          : ""}
        {movement.weight_tolerance_percent
          ? `Allowed difference: ${Number(movement.weight_tolerance_percent)}% of the loaded weight, set by compliance.`
          : "No allowed difference is set, so any difference puts the trip on HOLD."}
        {movement.payload_limit_tonnes
          ? ` This truck's load limit is ${fmtTonnes(movement.payload_limit_tonnes)}.`
          : ""}
      </p>
      {corrected.length ? (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-xs font-medium text-primary">
            Earlier readings ({corrected.length})
          </summary>
          <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
            {corrected.map((w) => (
              <li key={w.id}>
                {pretty(w.point)}: seal {w.seal_number}, net {fmtTonnes(w.net_tonnes)}, by{" "}
                {w.recorded_by_name}, {fmtDateTime(w.recorded_at)}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
      {point && onRecord ? (
        <WeighingDialog
          point={point}
          previous={point === "loading" ? loading : arrival}
          onClose={() => setPoint(null)}
          onSubmit={onRecord}
        />
      ) : null}
    </Panel>
  );
}

function WeighingDialog({
  point,
  previous,
  onClose,
  onSubmit,
}: {
  point: WeighingPoint;
  /** The reading this one corrects, if there is one. */
  previous: Weighing | null;
  onClose: () => void;
  onSubmit: Submit<NewWeighingInput>;
}) {
  const step = useStep(onClose);
  const [f, setF] = useState<WeighingForm>({
    seal: "",
    sealIntact: "",
    gross: "",
    tare: "",
    ticket: "",
  });
  const [evidence, setEvidence] = useState<File | undefined>();
  const [reason, setReason] = useState("");
  const set = (key: keyof WeighingForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF({ ...f, [key]: e.target.value });
  const net = netTonnes(f.gross, f.tare);
  const at = point === "loading" ? "loading" : "arrival";

  return (
    <FormDialog
      open
      onClose={onClose}
      title={previous ? `Correct the ${at} check` : `Record the ${at} check`}
      submitLabel="Save check"
      busy={step.busy}
      error={step.error}
      onSubmit={() => {
        const problem = weighingProblem(f);
        if (problem) return step.setError(problem);
        if (previous && !reason.trim()) return step.setError("Give the reason for the correction.");
        void step.run(
          () =>
            onSubmit({
              point,
              gross_tonnes: f.gross,
              tare_tonnes: f.tare,
              weighbridge_reference: f.ticket.trim(),
              seal_number: f.seal.trim(),
              seal_intact: f.sealIntact === "yes",
              evidence,
              ...(previous ? { replaces: previous.id, reason: reason.trim() } : {}),
            }),
          `${pretty(at)} check saved`,
        );
      }}
    >
      {previous ? (
        <p className="text-sm text-muted-foreground">
          The first reading stays on the record. A correction does not release a HOLD.
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Seal number">
          <Input value={f.seal} onChange={set("seal")} autoComplete="off" />
        </Field>
        <Field label="Is the seal intact?">
          <select
            className={fieldCls}
            value={f.sealIntact}
            onChange={(e) =>
              setF({ ...f, sealIntact: e.target.value as WeighingForm["sealIntact"] })
            }
          >
            <option value="">Choose</option>
            <option value="yes">Yes, intact</option>
            <option value="no">No, broken or missing</option>
          </select>
        </Field>
        <Field label="Gross weight (t), truck and load">
          <Input type="number" step="0.001" min="0" value={f.gross} onChange={set("gross")} />
        </Field>
        <Field label="Tare weight (t), empty truck">
          <Input type="number" step="0.001" min="0" value={f.tare} onChange={set("tare")} />
        </Field>
      </div>
      <p className="text-sm" aria-live="polite">
        Net weight: <span className="font-medium">{net ? fmtTonnes(net) : "-"}</span>
      </p>
      <Field label="Weighbridge ticket number">
        <Input value={f.ticket} onChange={set("ticket")} autoComplete="off" />
      </Field>
      <Field label="Photo or scan of the ticket (optional)">
        <Input
          type="file"
          accept=".pdf,image/*"
          onChange={(e) => setEvidence(e.target.files?.[0])}
        />
      </Field>
      {previous ? (
        <Field label="Reason for the correction">
          <Textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
        </Field>
      ) : null}
    </FormDialog>
  );
}

// --- truck and driver changes --------------------------------------------------------

export interface AssignOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export function AssignTripDialog({
  movement,
  vehicles,
  drivers,
  onClose,
  onSubmit,
}: {
  movement: Movement;
  vehicles: AssignOption[];
  drivers: AssignOption[];
  onClose: () => void;
  onSubmit: Submit<{ vehicle: string; driver: string; reason: string }>;
}) {
  const step = useStep(onClose);
  const [vehicle, setVehicle] = useState(movement.vehicle ?? "");
  const [driver, setDriver] = useState(movement.driver ?? "");
  const [reason, setReason] = useState("");
  // The reason is asked for only where the server keeps it.
  const swap = checksServed(movement) && isSwap(movement, vehicle, driver);
  const options = (list: AssignOption[]) =>
    list.map((o) => (
      <option key={o.id} value={o.id} disabled={o.disabled}>
        {o.label}
      </option>
    ));

  return (
    <FormDialog
      open
      onClose={onClose}
      title={`Assign ${movement.reference}`}
      submitLabel={swap ? "Save change" : "Assign"}
      busy={step.busy}
      error={step.error}
      onSubmit={() => {
        if (!vehicle && !driver) return step.setError("Choose a vehicle, a driver, or both.");
        if (swap && !reason.trim())
          return step.setError("Give the reason for changing the truck or driver.");
        void step.run(
          () => onSubmit({ vehicle, driver, reason: swap ? reason.trim() : "" }),
          `${movement.reference} assigned`,
        );
      }}
    >
      <Field label="Vehicle">
        <select className={fieldCls} value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
          <option value="">Keep current / none</option>
          {options(vehicles)}
        </select>
      </Field>
      <Field label="Driver">
        <select className={fieldCls} value={driver} onChange={(e) => setDriver(e.target.value)}>
          <option value="">Keep current / none</option>
          {options(drivers)}
        </select>
      </Field>
      {swap ? (
        <>
          <Field label="Reason for the change (kept on the record)">
            <Textarea rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
          </Field>
          {movement.loading ? (
            <p className="text-xs text-muted-foreground">
              The loading check will no longer count. Record a new one for the new truck or driver.
            </p>
          ) : null}
        </>
      ) : null}
      <p className="text-xs text-muted-foreground">
        Vehicles and drivers with expired insurance, roadworthiness, licence or medical can't be
        assigned.
      </p>
    </FormDialog>
  );
}

export function AssignmentsPanel({ assignments }: { assignments: MovementAssignment[] }) {
  return (
    <Panel
      title="Truck and driver record"
      description="Every assignment on this trip, with the reason for each change."
    >
      {assignments.length === 0 ? (
        <p className="text-sm text-muted-foreground">No truck or driver assigned yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {assignments.map((a) => {
            const swap = Boolean(a.previous_vehicle_registration || a.previous_driver_name);
            return (
              <li key={a.id} className="py-3 text-sm first:pt-0 last:pb-0">
                <p className="font-medium">
                  {a.vehicle_registration || "No truck"} · {a.driver_name || "No driver"}
                </p>
                {swap ? (
                  <p className="mt-0.5">
                    Before: {a.previous_vehicle_registration || "no truck"} ·{" "}
                    {a.previous_driver_name || "no driver"}. Reason: {a.reason || "none given"}
                  </p>
                ) : null}
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {a.assigned_by_name} · {fmtDateTime(a.assigned_at)}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

/** Holds that were released, with who released them and why. */
export function ReleasedHoldsPanel({ holds }: { holds: MovementHold[] }) {
  const released = holds.filter((h) => !h.is_open);
  if (!released.length) return null;
  return (
    <Panel title="Released HOLDs">
      <ul className="divide-y divide-border">
        {released.map((h) => (
          <li key={h.id} className="py-3 text-sm first:pt-0 last:pb-0">
            <p className="font-medium">{h.reason_label || pretty(h.reason)}</p>
            {h.detail ? <p className="mt-0.5">{h.detail}</p> : null}
            <p className="mt-0.5">Released because: {h.release_reason}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {h.released_by_name} · {fmtDateTime(h.released_at)}
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

// --- handover and receipt ---------------------------------------------------------------

const CONDITIONS: { value: ReceiptCondition; label: string }[] = [
  { value: "good", label: "Good" },
  { value: "damaged", label: "Damaged" },
  { value: "disputed", label: "Disputed" },
];

export function ReceiptPanel({
  movement,
  delivery,
  onHandover,
  onConfirm,
  onOpenProof,
}: {
  movement: Movement;
  delivery: Delivery | null;
  onHandover?: Submit<{ received: string; receipt: string }> | undefined;
  onConfirm?: Submit<ConfirmReceiptInput> | undefined;
  onOpenProof?: (() => void) | undefined;
}) {
  const [dialog, setDialog] = useState<null | "handover" | "receipt">(null);
  const receipt = delivery?.receipt ?? null;
  const held = Boolean(movement.on_hold);
  const receiver = movement.receiver_name || "the receiver";
  const atDestination = movement.status === "arrived" || movement.status === "delivered";
  const mayHandOver =
    Boolean(onHandover && movement.can?.complete_delivery) &&
    delivery?.status === "arrived" &&
    atDestination;
  const mayConfirm =
    Boolean(onConfirm && movement.can?.confirm_receipt) && delivery?.status === "awaiting_receipt";

  const waiting = !delivery
    ? "The handover opens when the truck arrives."
    : delivery.status === "awaiting_receipt"
      ? `Handed over. Waiting for ${receiver} to confirm what arrived.`
      : !movement.arrival
        ? "Record the seal and weights at arrival, then the haulier records the handover."
        : "Waiting for the haulier to record the handover.";

  return (
    <Panel
      title="Handover and receipt"
      description="The haulier hands over, then the receiver confirms what arrived and attaches the signed delivery note."
      action={
        mayHandOver ? (
          <Button
            size="sm"
            variant="outline"
            disabled={held || !movement.arrival}
            onClick={() => setDialog("handover")}
          >
            Record handover
          </Button>
        ) : mayConfirm ? (
          <Button size="sm" disabled={held} onClick={() => setDialog("receipt")}>
            Confirm receipt
          </Button>
        ) : undefined
      }
    >
      {receipt && delivery ? (
        <div className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge value={pretty(delivery.status)} />
            <StatusBadge
              value={`Condition: ${receipt.condition}`}
              tone={receipt.condition === "good" ? "success" : "danger"}
            />
          </div>
          <p>
            {receipt.received_by_name} received{" "}
            <span className="font-medium">{fmtTonnes(delivery.received_quantity)}</span>. The load
            was {fmtTonnes(delivery.expected_quantity)}.
          </p>
          {receipt.note ? <p>Note: {receipt.note}</p> : null}
          <p className="text-xs text-muted-foreground">
            Confirmed by {receipt.confirmed_by_name}
            {receipt.on_behalf ? ` for ${receiver}, who is not on Beldium` : ""} ·{" "}
            {fmtDateTime(receipt.confirmed_at)}
          </p>
          {onOpenProof ? (
            <Button size="sm" variant="outline" onClick={onOpenProof}>
              Download proof
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">Proof: {receipt.proof_name}</p>
          )}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {waiting}
          {held && delivery ? " The trip is on HOLD, so this waits for the release." : ""}
        </p>
      )}
      {dialog === "handover" && delivery && onHandover ? (
        <HandoverDialog
          expected={movement.arrival?.net_tonnes ?? delivery.expected_quantity}
          onClose={() => setDialog(null)}
          onSubmit={onHandover}
        />
      ) : null}
      {dialog === "receipt" && delivery && onConfirm ? (
        <ConfirmReceiptDialog
          delivery={delivery}
          onClose={() => setDialog(null)}
          onSubmit={onConfirm}
        />
      ) : null}
    </Panel>
  );
}

function HandoverDialog({
  expected,
  onClose,
  onSubmit,
}: {
  expected: string;
  onClose: () => void;
  onSubmit: Submit<{ received: string; receipt: string }>;
}) {
  const step = useStep(onClose);
  const [received, setReceived] = useState(expected);
  const [receipt, setReceipt] = useState("");
  return (
    <FormDialog
      open
      onClose={onClose}
      title="Record handover"
      submitLabel="Record handover"
      busy={step.busy}
      error={step.error}
      onSubmit={() => {
        if (!(Number(received) > 0)) return step.setError("Enter the quantity handed over.");
        void step.run(
          () => onSubmit({ received, receipt: receipt.trim() }),
          "Handover recorded. The receiver confirms next.",
        );
      }}
    >
      <p className="text-sm text-muted-foreground">
        This is the haulier's side only. The delivery is not complete until the receiver confirms.
      </p>
      <Field label="Quantity handed over (t)">
        <Input
          type="number"
          step="0.001"
          min="0"
          value={received}
          onChange={(e) => setReceived(e.target.value)}
        />
      </Field>
      <Field label="Receipt / weighbridge reference">
        <Input value={receipt} onChange={(e) => setReceipt(e.target.value)} />
      </Field>
    </FormDialog>
  );
}

export function ConfirmReceiptDialog({
  delivery,
  onClose,
  onSubmit,
}: {
  delivery: Delivery;
  onClose: () => void;
  onSubmit: Submit<ConfirmReceiptInput>;
}) {
  const step = useStep(onClose);
  // Left empty on purpose: the receiver types what they weighed.
  const [quantity, setQuantity] = useState("");
  const [name, setName] = useState("");
  const [condition, setCondition] = useState<ReceiptCondition | "">("");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [proof, setProof] = useState<File | undefined>();

  return (
    <FormDialog
      open
      onClose={onClose}
      title={`Confirm receipt · ${delivery.reference}`}
      submitLabel="Confirm receipt"
      busy={step.busy}
      error={step.error}
      onSubmit={() => {
        if (!(Number(quantity) > 0)) return step.setError("Enter the quantity you received.");
        if (!name.trim()) return step.setError("Enter who received the load.");
        if (!condition) return step.setError("Choose the condition of the load.");
        if (condition !== "good" && !note.trim())
          return step.setError("Describe what is wrong with the load.");
        if (!proof) return step.setError("Attach the signed delivery note.");
        void step.run(
          () =>
            onSubmit({
              received_quantity: quantity,
              received_by_name: name.trim(),
              condition,
              receipt_reference: reference.trim() || undefined,
              note: note.trim() || undefined,
              proof_file: proof,
            }),
          "Receipt confirmed",
        );
      }}
    >
      <p className="text-sm text-muted-foreground">
        The load was {fmtTonnes(delivery.expected_quantity)} at loading. You can confirm once. A
        difference outside the limit, or a load that is not in good condition, puts the trip on
        HOLD.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Quantity received (t)">
          <Input
            type="number"
            step="0.001"
            min="0"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </Field>
        <Field label="Received by (full name)">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Condition">
          <select
            className={fieldCls}
            value={condition}
            onChange={(e) => setCondition(e.target.value as ReceiptCondition | "")}
          >
            <option value="">Choose</option>
            {CONDITIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Receipt reference (optional)">
          <Input value={reference} onChange={(e) => setReference(e.target.value)} />
        </Field>
      </div>
      <Field label={condition && condition !== "good" ? "What is wrong" : "Note (optional)"}>
        <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <Field label="Signed delivery note (PDF or photo)">
        <Input type="file" accept=".pdf,image/*" onChange={(e) => setProof(e.target.files?.[0])} />
      </Field>
    </FormDialog>
  );
}
