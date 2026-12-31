import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { FieldGrid, PillTabs, fmtDateTime, pretty } from "@/components/beldium/ops";
import { PageHeader } from "@/components/beldium/shell";
import { Panel } from "@/components/beldium/stat-card";
import { StatusBadge } from "@/components/beldium/status-badge";
import {
  AssignTripDialog,
  AssignmentsPanel,
  CargoChecksPanel,
  HoldBanner,
  PracticeBanner,
  RaiseHoldDialog,
  ReceiptPanel,
  ReleasedHoldsPanel,
} from "@/components/beldium/trip-checks";
import { TripStepper } from "@/components/beldium/trip-stepper";
import { BeldiumLockup } from "@/components/beldium-logo";
import { GetHelpLink } from "@/components/get-help-link";
import { Button } from "@/components/ui/button";
import { assignStopped, fmtTonnes, statusMoves } from "@/lib/trips/checks";
import { stageForMovement } from "@/lib/trips/model";
import {
  PRACTICE_DRIVERS,
  PRACTICE_ROLES,
  PRACTICE_TRUCKS,
  applyPractice,
  newPracticeState,
  practiceMovement,
  type PracticeAction,
  type PracticeRole,
  type PracticeState,
} from "@/lib/trips/practice";

// Opens without signing in: every record is made up and stays in this browser,
// and no page data comes from or goes to the API.
export const Route = createFileRoute("/practice-trip")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Practice trip - Beldium Logistics Hub" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PracticeTripPage,
});

const STORE_KEY = "beldium-logistics-practice-trip-v1";

function readState(): PracticeState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as PracticeState;
  } catch {
    // Unreadable storage falls through to a fresh trip.
  }
  return newPracticeState();
}

const ROLES = Object.entries(PRACTICE_ROLES).map(([value, { label }]) => ({ value, label }));

/** What this person can do next, in one sentence. */
function nextStep(state: PracticeState, role: PracticeRole): string {
  const m = practiceMovement(state, role);
  const d = state.delivery;
  if (m.status === "cancelled") return "This trip is cancelled. Start again to try another.";
  if (m.on_hold)
    return m.can?.release_hold
      ? "The trip is on HOLD. Read the reason, then release it below."
      : "The trip is on HOLD. Switch to a compliance officer to release it.";
  if (d?.status === "completed") return "The trip is finished. Start again to try another ending.";
  const step: [PracticeRole, string] =
    m.status === "scheduled"
      ? ["haulier", "assign a truck and driver"]
      : !m.loading && ["assigned", "loading"].includes(m.status)
        ? ["haulier", "record the loading check: the seal and the weights"]
        : ["assigned", "loading"].includes(m.status)
          ? ["haulier", "send the truck off: move the trip to In transit"]
          : ["in_transit", "delayed"].includes(m.status)
            ? ["haulier", "mark the trip as Arrived"]
            : !m.arrival
              ? ["receiver", "record the arrival check: the seal and the weights"]
              : d?.status === "arrived"
                ? ["haulier", "record the handover"]
                : ["receiver", "confirm receipt and attach any file as the delivery note"];
  const allowed = role === step[0] || (step[0] === "receiver" && !m.arrival && role === "haulier");
  return allowed
    ? `Your next step: ${step[1]}.`
    : `Next, the ${PRACTICE_ROLES[step[0]].label.toLowerCase()} has to ${step[1]}. Switch to that person.`;
}

function PracticeTripPage() {
  const [state, setState] = useState<PracticeState>(readState);
  const [role, setRole] = useState<PracticeRole>("haulier");
  const [dialog, setDialog] = useState<null | "assign" | "hold">(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable (private mode): the trip lasts until reload.
    }
  }, [state]);

  const m = practiceMovement(state, role);
  const act = (action: PracticeAction) => setState(applyPractice(state, role, action));
  const lifecycle = stageForMovement(m.status, state.delivery?.status === "completed");
  const moves = statusMoves(m).offer.filter((s) => s !== "cancelled");
  const mayAssign = m.can?.assign && !assignStopped(m);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
          <Link to="/">
            <BeldiumLockup />
          </Link>
          <div className="flex items-center gap-2">
            <GetHelpLink compact />
            <Button variant="outline" size="sm" asChild>
              <Link to="/portal">Open workspace</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl space-y-4 p-4 md:p-6">
        <PageHeader
          title="Practice trip"
          description="Take one made up load from the mine to the warehouse and see what stops it. Switch between the people involved to do each step."
          actions={
            <Button
              variant="outline"
              onClick={() => {
                setState(newPracticeState());
                setRole("haulier");
                toast.success("Started a new practice trip");
              }}
            >
              Start again
            </Button>
          }
        />
        <PracticeBanner>
          This trip, its companies, trucks and drivers are made up and held in this browser only.
          Files you attach are not uploaded. No live trip changes and nobody is contacted.
        </PracticeBanner>

        <Panel title="You are acting as">
          <PillTabs tabs={ROLES} value={role} onChange={(v) => setRole(v as PracticeRole)} />
          <p className="mt-3 text-sm" aria-live="polite">
            {nextStep(state, role)}
          </p>
        </Panel>

        <HoldBanner movement={m} onRelease={(input) => act({ type: "release", ...input })} />

        <Panel
          title={`${m.reference} · ${m.mineral}`}
          description={`${m.origin} → ${m.destination}`}
          action={
            <div className="flex flex-wrap items-center gap-2">
              {m.on_hold ? <StatusBadge value="On HOLD" /> : null}
              <StatusBadge value={pretty(m.status)} />
              {mayAssign ? (
                <Button size="sm" variant="outline" onClick={() => setDialog("assign")}>
                  {m.vehicle ? "Change truck or driver" : "Assign truck and driver"}
                </Button>
              ) : null}
              {m.can?.update_status
                ? moves.map((status) => (
                    <Button
                      key={status}
                      size="sm"
                      variant={status === "delayed" ? "outline" : "default"}
                      onClick={() => {
                        try {
                          act({ type: "status", status });
                        } catch (cause) {
                          toast.error((cause as Error).message);
                        }
                      }}
                    >
                      Mark {pretty(status)}
                    </Button>
                  ))
                : null}
              {m.can?.raise_hold ? (
                <Button size="sm" variant="outline" onClick={() => setDialog("hold")}>
                  Put on HOLD
                </Button>
              ) : null}
            </div>
          }
        >
          <TripStepper
            trip={
              m.status === "delayed"
                ? { status: "Exception", resumeStatus: "In Transit" }
                : { status: lifecycle.stage, resumeStatus: undefined }
            }
          />
          <div className="mt-5">
            <FieldGrid
              items={[
                ["Quantity", m.quantity_display],
                ["Miner", m.miner],
                ["Receiver", m.receiver_name],
                ["Vehicle", m.vehicle_registration],
                ["Driver", m.driver_name],
                ["Load limit", fmtTonnes(m.payload_limit_tonnes)],
              ]}
            />
          </div>
        </Panel>

        <CargoChecksPanel
          movement={m}
          weighings={state.weighings}
          onRecord={({ evidence, ...weighing }) =>
            act({ type: "weigh", weighing, evidenceName: evidence?.name ?? "" })
          }
        />
        <ReceiptPanel
          movement={m}
          delivery={state.delivery}
          onHandover={(input) => act({ type: "handover", ...input })}
          onConfirm={({ proof_file, ...receipt }) =>
            act({ type: "receipt", receipt, proofName: proof_file.name })
          }
        />
        <AssignmentsPanel assignments={state.assignments} />
        <ReleasedHoldsPanel holds={state.holds} />

        <Panel title="What happened" description="Newest first.">
          {state.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nothing yet.</p>
          ) : (
            <ol className="space-y-2 text-sm">
              {state.events.map((e) => (
                <li key={e.id}>
                  {e.text}
                  <span className="block text-xs text-muted-foreground">
                    {e.who} · {fmtDateTime(e.at)}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </Panel>
      </main>

      {dialog === "assign" ? (
        <AssignTripDialog
          movement={m}
          vehicles={PRACTICE_TRUCKS.map((t) => ({
            id: t.id,
            label: `${t.label} · limit ${t.payloadTonnes} t${t.problem ? " · insurance expired" : ""}`,
          }))}
          drivers={PRACTICE_DRIVERS.map((d) => ({
            id: d.id,
            label: `${d.label}${d.problem ? " · licence expired" : ""}`,
          }))}
          onClose={() => setDialog(null)}
          onSubmit={(input) => act({ type: "assign", ...input })}
        />
      ) : null}
      {dialog === "hold" ? (
        <RaiseHoldDialog
          reference={m.reference}
          onClose={() => setDialog(null)}
          onSubmit={(input) => act({ type: "hold", ...input })}
        />
      ) : null}
    </div>
  );
}
