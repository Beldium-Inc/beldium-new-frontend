import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  Field,
  FieldGrid,
  FormDialog,
  ResourceTable,
  errorMessage,
  fieldCls,
  fmtDateTime,
  pretty,
  type Column,
} from "@/components/beldium/ops";
import { PageHeader } from "@/components/beldium/shell";
import { Panel } from "@/components/beldium/stat-card";
import { StatusBadge } from "@/components/beldium/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AssignTripDialog,
  AssignmentsPanel,
  CargoChecksPanel,
  HoldBanner,
  RaiseHoldDialog,
  ReceiptPanel,
  ReleasedHoldsPanel,
} from "@/components/beldium/trip-checks";
import { TripStepper } from "@/components/beldium/trip-stepper";
import { listDrivers, listVehicles } from "@/lib/api/logistics";
import {
  downloadProof,
  downloadWeighingEvidence,
  listDeliveries,
  listIncidents,
  type Delivery,
  type Incident,
  type IncidentSeverity,
  type Movement,
  type MovementStatus,
} from "@/lib/api/operations";
import {
  useAssignMovement,
  useCompleteDelivery,
  useConfirmReceipt,
  useMovement,
  useMovementCheckRecord,
  useOpsList,
  useRaiseHold,
  useRecordWeighing,
  useReleaseHold,
  useReportIncident,
  useSetMovementStatus,
} from "@/lib/api/operations-queries";
import { assignStopped, checksServed, fmtTonnes, statusMoves } from "@/lib/trips/checks";
import { stageForMovement } from "@/lib/trips/model";
import { useWorkspace } from "@/lib/workspace";

export const Route = createFileRoute("/portal/movements_/$movementId")({
  head: () => ({ meta: [{ title: "Movement - Beldium Logistics Hub" }] }),
  component: MovementPage,
});

const deliveryColumns: Column<Delivery>[] = [
  { header: "Delivery", cell: (d) => d.reference },
  { header: "Destination", cell: (d) => `${d.destination} (${pretty(d.destination_type)})` },
  { header: "Expected", cell: (d) => `${d.expected_quantity} ${d.quantity_unit}` },
  {
    header: "Received",
    cell: (d) => (d.received_quantity ? `${d.received_quantity} ${d.quantity_unit}` : "-"),
  },
  { header: "Status", cell: (d) => <StatusBadge value={pretty(d.status)} /> },
];

const incidentColumns: Column<Incident>[] = [
  { header: "Incident", cell: (i) => i.reference },
  { header: "Type", cell: (i) => i.incident_type },
  { header: "Severity", cell: (i) => <StatusBadge value={pretty(i.severity)} /> },
  { header: "Occurred", cell: (i) => fmtDateTime(i.occurred_at) },
  { header: "Status", cell: (i) => <StatusBadge value={i.status} /> },
];

function MovementPage() {
  const { movementId } = Route.useParams();
  const movement = useMovement(movementId);
  const workspace = useWorkspace();
  const deliveries = useOpsList("deliveries", listDeliveries, { movement: movementId });
  const incidents = useOpsList("incidents", listIncidents, { movement: movementId });
  const [dialog, setDialog] = useState<null | "assign" | "status" | "incident" | "hold">(null);
  const m = movement.data;
  const checks = m !== undefined && checksServed(m);
  const record = useMovementCheckRecord(movementId, checks);
  const raiseHold = useRaiseHold();
  const releaseHold = useReleaseHold();
  const weigh = useRecordWeighing();
  const handover = useCompleteDelivery();
  const confirm = useConfirmReceipt();

  if (movement.isLoading) return <p className="text-sm text-muted-foreground">Loading movement…</p>;
  if (movement.error || !m)
    return (
      <p className="text-sm text-destructive">
        {errorMessage(movement.error, "Could not load this movement.")}
      </p>
    );

  const closed = m.status === "delivered" || m.status === "cancelled";
  const custodyDone = (deliveries.data?.results ?? []).some(
    (d) => d.status === "completed" || d.status === "variance_flagged",
  );
  const lifecycle = stageForMovement(m.status, custodyDone);
  const delivery = deliveries.data?.results[0] ?? null;
  // Until the backend says who may do what, the buttons stay as they were.
  const mayAssign = m.can ? m.can.assign && !assignStopped(m) : !closed;
  // Incidents belong to the haulage company, so a receiver isn't offered one.
  const mayReport = !m.can || m.company === workspace.record?.companyId;
  const mayMove = m.can ? m.can.update_status && !closed : !closed;
  const hasFix = m.last_latitude && m.last_longitude;

  return (
    <>
      <Link
        to="/portal/movements"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Movements
      </Link>
      <PageHeader
        title={`${m.reference} · ${m.mineral || m.movement_type}`}
        description={`${m.origin} → ${m.destination}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {m.on_hold ? <StatusBadge value="On HOLD" /> : null}
            <StatusBadge value={pretty(m.status)} />
            {mayAssign ? (
              <Button variant="outline" onClick={() => setDialog("assign")}>
                {m.vehicle || m.driver ? "Reassign" : "Assign vehicle & driver"}
              </Button>
            ) : null}
            {mayMove ? <Button onClick={() => setDialog("status")}>Update status</Button> : null}
            {m.can?.raise_hold ? (
              <Button variant="outline" onClick={() => setDialog("hold")}>
                Put on HOLD
              </Button>
            ) : null}
            {mayReport ? (
              <Button variant="outline" onClick={() => setDialog("incident")}>
                Report incident
              </Button>
            ) : null}
          </div>
        }
      />

      <div className="space-y-4">
        <HoldBanner
          movement={m}
          onRelease={async (input) => {
            await releaseHold.mutateAsync({ id: m.id, ...input });
          }}
        />
        <Panel
          title="Trip lifecycle"
          description="Requested → Accepted → Scheduled → Mobilized → Arrived at Pickup → Loaded → In Transit → Arrived at Destination → Delivered → Closed"
        >
          <TripStepper
            trip={
              m.status === "delayed"
                ? { status: "Exception", resumeStatus: "In Transit" }
                : { status: lifecycle.stage, resumeStatus: undefined }
            }
          />
          <p className="mt-3 text-xs text-muted-foreground">
            {m.status === "delayed"
              ? "Delayed: the movement resumes at In Transit. "
              : lifecycle.inferred
                ? `“${lifecycle.stage}” is inferred: the movement API has no separate status for it. `
                : ""}
            {m.status === "delivered" && !custodyDone
              ? checks
                ? "The trip closes when the receiver confirms the load."
                : "Confirm the received quantity under Deliveries to finish custody."
              : null}
          </p>
        </Panel>

        <Panel title="Movement">
          <FieldGrid
            items={[
              ["Type", m.movement_type],
              ["Quantity", m.quantity_display],
              ["Batch", m.batch_id],
              ["Miner", m.miner],
              ["Buyer", m.buyer],
              ["Transaction", m.transaction_id],
              ["RFQ", m.rfq_id],
              ["Vehicle", m.vehicle_registration],
              ["Driver", m.driver_name],
              ...(checks
                ? ([
                    ["Receiver", m.receiver_name],
                    ["Load limit", fmtTonnes(m.payload_limit_tonnes)],
                  ] as [string, React.ReactNode][])
                : []),
              ["Pickup", fmtDateTime(m.pickup_at)],
              ["ETA", fmtDateTime(m.eta_at)],
              ["Delivered", fmtDateTime(m.delivered_at)],
            ]}
          />
          {m.request ? (
            <Link
              to="/portal/transport-requests/$requestId"
              params={{ requestId: m.request }}
              className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
            >
              View transport request
            </Link>
          ) : null}
        </Panel>

        {checks ? (
          <>
            <CargoChecksPanel
              movement={m}
              weighings={record.weighings.data ?? []}
              onRecord={async (weighing) => {
                await weigh.mutateAsync({ id: m.id, weighing });
              }}
              onOpenEvidence={(weighing) => {
                downloadWeighingEvidence(m.id, weighing).catch((e) => toast.error(errorMessage(e)));
              }}
            />
            <ReceiptPanel
              movement={m}
              delivery={delivery}
              onHandover={async ({ received, receipt }) => {
                if (!delivery) return;
                await handover.mutateAsync({
                  id: delivery.id,
                  received_quantity: received,
                  receipt_reference: receipt || undefined,
                });
              }}
              onConfirm={async (receipt) => {
                if (delivery) await confirm.mutateAsync({ id: delivery.id, receipt });
              }}
              onOpenProof={
                delivery
                  ? () => {
                      downloadProof(delivery).catch((e) => toast.error(errorMessage(e)));
                    }
                  : undefined
              }
            />
            {record.assignments.data ? (
              <AssignmentsPanel assignments={record.assignments.data} />
            ) : null}
            <ReleasedHoldsPanel holds={record.holds.data ?? []} />
            {record.holds.error || record.weighings.error || record.assignments.error ? (
              <p className="text-sm text-destructive">
                Part of this trip's record could not be loaded. Refresh the page to try again.
              </p>
            ) : null}
          </>
        ) : (
          <Panel title="Seal, weights, HOLD and receipt">
            <p className="text-sm text-muted-foreground">
              These checks are not switched on yet, so nothing is recorded or stopped here. You can
              try them on the{" "}
              <Link to="/practice-trip" className="font-medium text-primary hover:underline">
                practice trip
              </Link>
              .
            </p>
          </Panel>
        )}

        <Panel title="Last position">
          {hasFix ? (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <MapPin className="size-4 text-accent" />
              <span>
                {m.last_latitude}, {m.last_longitude} · {fmtDateTime(m.last_gps_at)}
              </span>
              <a
                href={`https://www.openstreetmap.org/?mlat=${m.last_latitude}&mlon=${m.last_longitude}#map=12/${m.last_latitude}/${m.last_longitude}`}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary hover:underline"
              >
                Open map
              </a>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No GPS position reported yet. Add coordinates when updating the status.
            </p>
          )}
        </Panel>

        <Panel title="Deliveries">
          <ResourceTable
            columns={deliveryColumns}
            data={deliveries.data}
            isLoading={deliveries.isLoading}
            error={deliveries.error}
            empty="No delivery recorded for this movement yet."
          />
        </Panel>

        <Panel title="Incidents">
          <ResourceTable
            columns={incidentColumns}
            data={incidents.data}
            isLoading={incidents.isLoading}
            error={incidents.error}
            empty="No incidents on this movement."
          />
        </Panel>
      </div>

      {dialog === "assign" ? <AssignDialog movement={m} onClose={() => setDialog(null)} /> : null}
      {dialog === "status" ? <StatusDialog movement={m} onClose={() => setDialog(null)} /> : null}
      {dialog === "hold" ? (
        <RaiseHoldDialog
          reference={m.reference}
          onClose={() => setDialog(null)}
          onSubmit={async (input) => {
            await raiseHold.mutateAsync({ id: m.id, ...input });
          }}
        />
      ) : null}
      {dialog === "incident" ? (
        <IncidentDialog movement={m} onClose={() => setDialog(null)} />
      ) : null}
    </>
  );
}

function AssignDialog({ movement, onClose }: { movement: Movement; onClose: () => void }) {
  const vehicles = useOpsList("vehicles", listVehicles, {
    company: movement.company,
    is_active: true,
    page_size: 100,
  });
  const drivers = useOpsList("drivers", listDrivers, {
    company: movement.company,
    is_active: true,
    page_size: 100,
  });
  const assign = useAssignMovement();
  const label = (text: string, status: string) =>
    status === "expired" ? `${text} (credentials expired)` : text;

  return (
    <AssignTripDialog
      movement={movement}
      vehicles={(vehicles.data?.results ?? []).map((v) => ({
        id: v.id,
        label: label(
          `${v.registration} · ${v.vehicle_type} · ${v.capacity} ${v.capacity_unit}`,
          v.credential_status,
        ),
        disabled: v.credential_status === "expired",
      }))}
      drivers={(drivers.data?.results ?? []).map((d) => ({
        id: d.id,
        label: label(`${d.full_name} · class ${d.licence_class}`, d.credential_status),
        disabled: d.credential_status === "expired",
      }))}
      onClose={onClose}
      onSubmit={async ({ vehicle, driver, reason }) => {
        await assign.mutateAsync({
          id: movement.id,
          vehicle: vehicle || undefined,
          driver: driver || undefined,
          reason: reason || undefined,
        });
      }}
    />
  );
}

function StatusDialog({ movement, onClose }: { movement: Movement; onClose: () => void }) {
  const setStatus = useSetMovementStatus();
  // Only the moves the backend allows from here, with what has to happen first.
  const { offer: options, stopped } = statusMoves(movement);
  const [status, setStatusValue] = useState<MovementStatus | "">(options[0] ?? "");
  // datetime-local works in the viewer's local time; the API speaks UTC.
  const initialEta = toLocalInput(movement.eta_at);
  const [eta, setEta] = useState(initialEta);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function useCurrentLocation() {
    if (!navigator.geolocation) return setError("This browser can't share its location.");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
      },
      () => setError("Location permission was denied."),
    );
  }

  return (
    <FormDialog
      open
      onClose={onClose}
      title={`Update ${movement.reference}`}
      submitLabel="Save status"
      busy={setStatus.isPending}
      error={error}
      onSubmit={() => {
        if (!status) return setError(stopped[0] ?? "This movement's status can't change now.");
        if ((latitude && !longitude) || (!latitude && longitude))
          return setError("Enter both latitude and longitude, or neither.");
        setStatus.mutate(
          {
            id: movement.id,
            status,
            ...(eta && eta !== initialEta ? { eta_at: new Date(eta).toISOString() } : {}),
            ...(latitude ? { latitude, longitude } : {}),
            ...(note.trim() ? { note: note.trim() } : {}),
          },
          {
            onSuccess: () => {
              toast.success(
                status === "arrived" || status === "delivered"
                  ? checksServed(movement)
                    ? `${movement.reference}: ${pretty(status)}. Record the arrival check and the handover next.`
                    : `${movement.reference}: ${pretty(status)}. Confirm the received quantity under Deliveries to complete handover.`
                  : `${movement.reference}: ${pretty(status)}`,
              );
              onClose();
            },
            onError: (e) => setError(errorMessage(e)),
          },
        );
      }}
    >
      {stopped.length ? (
        <ul className="space-y-1 rounded-md border border-border bg-muted/50 p-3 text-sm">
          {stopped.map((why) => (
            <li key={why}>{why}</li>
          ))}
        </ul>
      ) : null}
      <Field label="Status">
        <select
          className={fieldCls}
          value={status}
          onChange={(e) => setStatusValue(e.target.value as MovementStatus)}
        >
          {options.map((s) => (
            <option key={s} value={s}>
              {pretty(s)}
            </option>
          ))}
        </select>
      </Field>
      <Field label="ETA (optional)">
        <Input type="datetime-local" value={eta} onChange={(e) => setEta(e.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Latitude">
          <Input
            inputMode="decimal"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            placeholder="10.5264"
          />
        </Field>
        <Field label="Longitude">
          <Input
            inputMode="decimal"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            placeholder="7.4381"
          />
        </Field>
      </div>
      <Button type="button" variant="ghost" size="sm" onClick={useCurrentLocation}>
        <MapPin /> Use my current location
      </Button>
      <Field label="Note (added to the activity feed)">
        <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
    </FormDialog>
  );
}

/** ISO timestamp to the `YYYY-MM-DDTHH:mm` a datetime-local input expects, in local time. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const INCIDENT_TYPES = [
  "Vehicle breakdown",
  "Accident",
  "Delay",
  "Route deviation",
  "Theft / security",
  "Quantity variance",
  "Spillage / loss",
  "Seal tampering",
  "Documentation issue",
  "Other",
];

function IncidentDialog({ movement, onClose }: { movement: Movement; onClose: () => void }) {
  const report = useReportIncident();
  const [form, setForm] = useState({
    incident_type: INCIDENT_TYPES[0]!,
    severity: "medium" as IncidentSeverity,
    location: "",
    description: "",
    immediate_action: "",
  });
  const [error, setError] = useState("");

  return (
    <FormDialog
      open
      onClose={onClose}
      title={`Report incident on ${movement.reference}`}
      submitLabel="Report incident"
      busy={report.isPending}
      error={error}
      onSubmit={() => {
        if (!form.description.trim()) return setError("Describe what happened.");
        report.mutate(
          {
            company: movement.company,
            movement: movement.id,
            occurred_at: new Date().toISOString(),
            ...form,
          },
          {
            onSuccess: (incident) => {
              toast.success(`${incident.reference} reported`);
              onClose();
            },
            onError: (e) => setError(errorMessage(e)),
          },
        );
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Type">
          <select
            className={fieldCls}
            value={form.incident_type}
            onChange={(e) => setForm({ ...form, incident_type: e.target.value })}
          >
            {INCIDENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Severity">
          <select
            className={fieldCls}
            value={form.severity}
            onChange={(e) => setForm({ ...form, severity: e.target.value as IncidentSeverity })}
          >
            {(["low", "medium", "high", "critical"] as const).map((s) => (
              <option key={s} value={s}>
                {pretty(s)}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Location">
        <Input
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
      </Field>
      <Field label="What happened">
        <Textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </Field>
      <Field label="Immediate action taken">
        <Textarea
          rows={2}
          value={form.immediate_action}
          onChange={(e) => setForm({ ...form, immediate_action: e.target.value })}
        />
      </Field>
    </FormDialog>
  );
}
