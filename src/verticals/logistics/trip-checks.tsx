// The trip checks on the compliance desk: HOLD and its release, the seal and
// weights at loading and arrival, truck and driver changes, and the receiver's
// confirmation. The haulier and the receiver record theirs in the Logistics
// Hub. Shown only once the backend serves the checks (`on_hold` on a movement).

import { OctagonAlert } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  checksServed,
  downloadProof,
  downloadWeighingEvidence,
  useConfirmReceipt,
  useMovementRecord,
  useRaiseHold,
  useReleaseHold,
  type Delivery,
  type Movement,
  type MovementHold,
  type RaisedHoldReason,
  type ReceiptCondition,
  type Weighing,
} from "@/lib/api/logistics-operations";
import { Panel, Pill } from "./bits";
import { differenceText, fmtTonnes, fmtWhen, pretty } from "./trip-format";

const describeError = (err: unknown) => (err instanceof Error ? err.message : "Please try again.");

const save = (download: Promise<void>) => {
  download.catch((err) =>
    toast.error("Could not open the file", { description: describeError(err) }),
  );
};

/** The HOLD notice at the top of a trip, with the release for those who may give it. */
export function TripHold({ movement, readOnly }: { movement: Movement; readOnly: boolean }) {
  const [dialog, setDialog] = useState<null | "raise" | MovementHold>(null);
  if (!checksServed(movement)) return null;
  const holds = movement.open_holds ?? [];
  const mayRelease = !readOnly && Boolean(movement.can?.release_hold);
  const mayRaise = !readOnly && Boolean(movement.can?.raise_hold);

  return (
    <>
      {movement.on_hold && (
        <section
          role="alert"
          className="mb-4 rounded-xl border border-destructive/40 bg-destructive/10 p-5"
        >
          <div className="flex items-start gap-3">
            <OctagonAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <h2 className="font-display text-sm font-semibold text-destructive">
                  This trip is on HOLD{holds.length > 1 ? ` for ${holds.length} reasons` : ""}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  It can't move on, be handed over or be confirmed until each reason is released by
                  a reviewer outside the haulage company.
                </p>
              </div>
              <ul className="space-y-2">
                {holds.map((h) => (
                  <li
                    key={h.id}
                    className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-brand">{h.reason_label || pretty(h.reason)}</p>
                      {h.detail && <p className="mt-0.5 break-words">{h.detail}</p>}
                      <p className="mt-1 text-xs text-muted-foreground">
                        {h.automatic
                          ? "Raised by an automatic check"
                          : `Raised by ${h.raised_by_name}`}{" "}
                        · {fmtWhen(h.raised_at)}
                      </p>
                    </div>
                    {mayRelease && (
                      <Button size="sm" variant="outline" onClick={() => setDialog(h)}>
                        Release
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
      {mayRaise && (
        <div className="mb-4 flex justify-end">
          <Button size="sm" variant="outline" onClick={() => setDialog("raise")}>
            {movement.on_hold ? "Add another HOLD" : "Put on HOLD"}
          </Button>
        </div>
      )}
      {dialog === "raise" && (
        <RaiseHoldDialog movement={movement} onClose={() => setDialog(null)} />
      )}
      {dialog !== null && dialog !== "raise" && (
        <ReleaseHoldDialog movement={movement} hold={dialog} onClose={() => setDialog(null)} />
      )}
    </>
  );
}

function RaiseHoldDialog({ movement, onClose }: { movement: Movement; onClose: () => void }) {
  const raise = useRaiseHold();
  const [reason, setReason] = useState<RaisedHoldReason>("manual");
  const [detail, setDetail] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    if (!detail.trim()) return setError("Say why the trip has to stop.");
    try {
      await raise.mutateAsync({ id: movement.id, reason, detail: detail.trim() });
      toast.success(`${movement.reference} is on HOLD`);
      onClose();
    } catch (err) {
      setError(describeError(err));
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Put {movement.reference} on HOLD</DialogTitle>
          <DialogDescription>
            The trip stops until another reviewer releases it. You can't release a HOLD you raised
            yourself.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="hold-reason">Reason</Label>
          <Select value={reason} onValueChange={(v) => setReason(v as RaisedHoldReason)}>
            <SelectTrigger id="hold-reason">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="manual">Something is wrong with this trip</SelectItem>
              <SelectItem value="documents">A paper is in doubt</SelectItem>
              <SelectItem value="route_blocked">The route is blocked</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="hold-detail">What is wrong</Label>
          <Textarea
            id="hold-detail"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            rows={3}
          />
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
        <DialogFooter className="gap-2">
          <Button variant="outline" disabled={raise.isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={raise.isPending} onClick={() => void submit()}>
            Put on HOLD
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ReleaseHoldDialog({
  movement,
  hold,
  onClose,
}: {
  movement: Movement;
  hold: MovementHold;
  onClose: () => void;
}) {
  const release = useReleaseHold();
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    if (!reason.trim()) return setError("Write the reason for the release.");
    try {
      await release.mutateAsync({ id: movement.id, holdId: hold.id, reason: reason.trim() });
      toast.success("HOLD released");
      onClose();
    } catch (err) {
      setError(describeError(err));
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Release HOLD: {hold.reason_label || pretty(hold.reason)}</DialogTitle>
          <DialogDescription>{hold.detail || "No detail was given."}</DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="release-reason">Reason for release (kept on the record)</Label>
          <Textarea
            id="release-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
          />
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
        <DialogFooter className="gap-2">
          <Button variant="outline" disabled={release.isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={release.isPending} onClick={() => void submit()}>
            Release HOLD
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Seal and weights, receipt, and who changed what, under the trip's cargo. */
export function TripChecks({
  movement: m,
  delivery,
  readOnly,
}: {
  movement: Movement;
  delivery: Delivery | null;
  readOnly: boolean;
}) {
  const record = useMovementRecord(m.id, true);
  const assignments = record.assignments.data ?? [];
  const released = (record.holds.data ?? []).filter((h) => !h.is_open);
  const corrected = (record.weighings.data ?? []).filter((w) => !w.is_current);
  const failed = record.holds.error ?? record.assignments.error ?? record.weighings.error;

  const rows: [string, (w: Weighing) => React.ReactNode][] = [
    ["Seal number", (w) => <span className="font-mono text-xs font-medium">{w.seal_number}</span>],
    [
      "Seal",
      (w) =>
        w.seal_intact ? <Pill tone="success">Intact</Pill> : <Pill tone="danger">Broken</Pill>,
    ],
    ["Gross (truck and load)", (w) => fmtTonnes(w.gross_tonnes)],
    ["Tare (empty truck)", (w) => fmtTonnes(w.tare_tonnes)],
    ["Net (the load)", (w) => <span className="font-medium">{fmtTonnes(w.net_tonnes)}</span>],
    ["Weighbridge ticket", (w) => w.weighbridge_reference || "—"],
    [
      "Ticket file",
      (w) =>
        w.evidence_name ? (
          <button
            type="button"
            className="text-left break-all text-link hover:underline"
            onClick={() => save(downloadWeighingEvidence(m.id, w))}
          >
            {w.evidence_name}
          </button>
        ) : (
          "—"
        ),
    ],
    ["Recorded", (w) => `${w.recorded_by_name}, ${fmtWhen(w.recorded_at)}`],
  ];

  return (
    <>
      <Panel
        title="Seal and weights"
        description="Recorded at loading and again at arrival"
        className="mt-4"
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Check</th>
                <th className="px-4 py-2.5 font-medium">Loading</th>
                <th className="px-4 py-2.5 font-medium">Arrival</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map(([label, cell]) => (
                <tr key={label}>
                  <th scope="row" className="px-4 py-3 text-left font-normal text-muted-foreground">
                    {label}
                  </th>
                  <td className="px-4 py-3">{m.loading ? cell(m.loading) : "Not recorded"}</td>
                  <td className="px-4 py-3">{m.arrival ? cell(m.arrival) : "Not recorded"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 border-t border-border px-5 py-3.5 text-xs text-muted-foreground">
          <p>{differenceText(m)}</p>
          {corrected.length > 0 && (
            <details>
              <summary className="cursor-pointer font-medium text-link">
                Earlier readings ({corrected.length})
              </summary>
              <ul className="mt-2 space-y-1.5">
                {corrected.map((w) => (
                  <li key={w.id}>
                    {pretty(w.point)}: seal {w.seal_number}, net {fmtTonnes(w.net_tonnes)}, by{" "}
                    {w.recorded_by_name}, {fmtWhen(w.recorded_at)}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </Panel>

      <ReceiptPanel movement={m} delivery={delivery} readOnly={readOnly} />

      <Panel
        title="Truck and driver record"
        description="Every assignment on this trip, with the reason for each change"
        className="mt-4"
        bodyClassName="p-0"
      >
        {assignments.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">
            {record.assignments.isLoading ? "Loading…" : "No truck or driver assigned yet."}
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {assignments.map((a) => (
              <li key={a.id} className="px-5 py-4 text-sm">
                <p className="font-medium text-brand">
                  {a.vehicle_registration || "No truck"} · {a.driver_name || "No driver"}
                </p>
                {(a.previous_vehicle_registration || a.previous_driver_name) && (
                  <p className="mt-0.5">
                    Before: {a.previous_vehicle_registration || "no truck"} ·{" "}
                    {a.previous_driver_name || "no driver"}. Reason: {a.reason || "none given"}
                  </p>
                )}
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {a.assigned_by_name} · {fmtWhen(a.assigned_at)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {released.length > 0 && (
        <Panel title="Released HOLDs" className="mt-4" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {released.map((h) => (
              <li key={h.id} className="px-5 py-4 text-sm">
                <p className="font-medium text-brand">{h.reason_label || pretty(h.reason)}</p>
                {h.detail && <p className="mt-0.5">{h.detail}</p>}
                <p className="mt-0.5">Released because: {h.release_reason}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {h.released_by_name} · {fmtWhen(h.released_at)}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      )}
      {failed && (
        <p className="mt-4 text-sm text-destructive">
          Part of this trip's record could not be loaded: {describeError(failed)}
        </p>
      )}
    </>
  );
}

function ReceiptPanel({
  movement,
  delivery,
  readOnly,
}: {
  movement: Movement;
  delivery: Delivery | null;
  readOnly: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const receipt = delivery?.receipt ?? null;
  const receiver = movement.receiver_name || "the receiver";
  // The server allows a reviewer only when the receiver is not on Beldium.
  const mayConfirm =
    !readOnly &&
    Boolean(movement.can?.confirm_receipt) &&
    !movement.on_hold &&
    delivery?.status === "awaiting_receipt";

  return (
    <Panel
      title="Receipt"
      description="What the receiver confirmed, separate from the haulier's handover"
      className="mt-4"
      actions={
        mayConfirm ? (
          <Button size="sm" onClick={() => setConfirming(true)}>
            Confirm for the receiver
          </Button>
        ) : undefined
      }
    >
      {receipt && delivery ? (
        <div className="space-y-2 text-sm">
          <p>
            {receipt.received_by_name} received{" "}
            <span className="font-medium">{fmtTonnes(delivery.received_quantity)}</span>. The load
            was {fmtTonnes(delivery.expected_quantity)}.
          </p>
          <Pill tone={receipt.condition === "good" ? "success" : "danger"}>
            Condition: {receipt.condition}
          </Pill>
          {receipt.note && <p>Note: {receipt.note}</p>}
          <p className="text-xs text-muted-foreground">
            Confirmed by {receipt.confirmed_by_name}
            {receipt.on_behalf ? ` for ${receiver}, who is not on Beldium` : ""} ·{" "}
            {fmtWhen(receipt.confirmed_at)}
          </p>
          <Button size="sm" variant="outline" onClick={() => save(downloadProof(delivery))}>
            Download proof
          </Button>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {delivery?.status === "awaiting_receipt"
            ? `Handed over. Waiting for ${receiver} to confirm what arrived.`
            : "Nothing is confirmed yet."}
        </p>
      )}
      {confirming && delivery && (
        <ConfirmReceiptDialog
          delivery={delivery}
          receiver={receiver}
          onClose={() => setConfirming(false)}
        />
      )}
    </Panel>
  );
}

function ConfirmReceiptDialog({
  delivery,
  receiver,
  onClose,
}: {
  delivery: Delivery;
  receiver: string;
  onClose: () => void;
}) {
  const confirm = useConfirmReceipt();
  const [f, setF] = useState({ quantity: "", name: "", reference: "", note: "" });
  const [condition, setCondition] = useState<ReceiptCondition | "">("");
  const [proof, setProof] = useState<File | null>(null);
  const [error, setError] = useState("");
  const set = (key: keyof typeof f) => (e: { target: { value: string } }) =>
    setF({ ...f, [key]: e.target.value });

  const submit = async () => {
    if (!(Number(f.quantity) > 0)) return setError("Enter the quantity received.");
    if (!f.name.trim()) return setError("Enter who received the load.");
    if (!condition) return setError("Choose the condition of the load.");
    if (condition !== "good" && !f.note.trim())
      return setError("Describe what is wrong with the load.");
    if (!proof) return setError("Attach the signed delivery note.");
    try {
      await confirm.mutateAsync({
        id: delivery.id,
        receipt: {
          received_quantity: f.quantity,
          received_by_name: f.name.trim(),
          condition,
          receipt_reference: f.reference.trim(),
          note: f.note.trim(),
          proof_file: proof,
        },
      });
      toast.success("Receipt confirmed");
      onClose();
    } catch (err) {
      setError(describeError(err));
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Confirm receipt for {receiver}</DialogTitle>
          <DialogDescription>
            Only for a receiver who is not on Beldium. The record shows that you confirmed for them.
            The load was {fmtTonnes(delivery.expected_quantity)}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="receipt-quantity">Quantity received (t)</Label>
            <Input
              id="receipt-quantity"
              type="number"
              step="0.001"
              min="0"
              value={f.quantity}
              onChange={set("quantity")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="receipt-name">Received by (full name)</Label>
            <Input id="receipt-name" value={f.name} onChange={set("name")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="receipt-condition">Condition</Label>
            <Select value={condition} onValueChange={(v) => setCondition(v as ReceiptCondition)}>
              <SelectTrigger id="receipt-condition">
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="damaged">Damaged</SelectItem>
                <SelectItem value="disputed">Disputed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="receipt-reference">Receipt reference (optional)</Label>
            <Input id="receipt-reference" value={f.reference} onChange={set("reference")} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="receipt-note">
            {condition && condition !== "good" ? "What is wrong" : "Note (optional)"}
          </Label>
          <Textarea id="receipt-note" rows={2} value={f.note} onChange={set("note")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="receipt-proof">Signed delivery note (PDF or photo)</Label>
          <Input
            id="receipt-proof"
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => setProof(e.target.files?.[0] ?? null)}
          />
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
        <DialogFooter className="gap-2">
          <Button variant="outline" disabled={confirm.isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={confirm.isPending} onClick={() => void submit()}>
            Confirm receipt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
