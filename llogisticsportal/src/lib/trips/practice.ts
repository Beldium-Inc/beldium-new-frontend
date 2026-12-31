// One made up trip that runs from assignment to receipt in this browser, so the
// seal, weight, HOLD, swap and receiver steps can be tried before the logistics
// API serves them. It answers the way the API is asked to answer, with the same
// field names, so the practice page and the live page share their panels.
// Nothing here reads or writes a live trip.

import type {
  ConfirmReceiptInput,
  Delivery,
  Movement,
  MovementAssignment,
  MovementHold,
  MovementStatus,
  NewWeighingInput,
  RaisedHoldReason,
  Weighing,
} from "@/lib/api/operations";
import { MOVEMENT_TRANSITIONS } from "@/lib/api/operations";

import {
  assignStopped,
  fmtTonnes,
  netTonnes,
  sameSeal,
  statusMoves,
  weightDifference,
} from "./checks";

export const PRACTICE_ROLES = {
  haulier: { label: "Haulier", person: "Practice dispatcher" },
  receiver: { label: "Receiver", person: "Practice store clerk" },
  officer: { label: "Compliance officer", person: "Practice officer one" },
  officer2: { label: "Second compliance officer", person: "Practice officer two" },
} as const;
export type PracticeRole = keyof typeof PRACTICE_ROLES;

export interface PracticeAsset {
  id: string;
  label: string;
  /** Set when the asset can't be used, with the server's reason. */
  problem?: string;
}

export const PRACTICE_TRUCKS: (PracticeAsset & { payloadTonnes: number })[] = [
  { id: "truck-a", label: "PRC-101-XA", payloadTonnes: 32 },
  { id: "truck-b", label: "PRC-102-XA", payloadTonnes: 32 },
  { id: "truck-c", label: "PRC-103-XA", payloadTonnes: 25 },
  {
    id: "truck-d",
    label: "PRC-104-XA",
    payloadTonnes: 32,
    problem: "Vehicle insurance has expired.",
  },
];

export const PRACTICE_DRIVERS: PracticeAsset[] = [
  { id: "driver-a", label: "Practice Driver One" },
  { id: "driver-b", label: "Practice Driver Two" },
  { id: "driver-c", label: "Practice Driver Three", problem: "Driver licence has expired." },
];

/** The practice limit. On a live trip compliance sets it. */
export const PRACTICE_TOLERANCE_PERCENT = "1";

export interface PracticeEvent {
  id: string;
  at: string;
  who: string;
  text: string;
}

export interface PracticeState {
  movement: Movement;
  /** All of these are newest first. */
  holds: MovementHold[];
  weighings: Weighing[];
  assignments: MovementAssignment[];
  delivery: Delivery | null;
  events: PracticeEvent[];
}

const COMPANY = "practice-company";

export function newPracticeState(at = new Date().toISOString()): PracticeState {
  return {
    movement: {
      id: "practice-movement",
      company: COMPANY,
      created_at: at,
      updated_at: at,
      metadata: {},
      reference: "MOV-PRACTICE",
      request: null,
      batch_id: "BATCH-PRACTICE",
      rfq_id: "",
      transaction_id: "",
      movement_type: "Mine to Warehouse",
      miner: "Practice Mine Ltd",
      buyer: "Practice Buyer Ltd",
      mineral: "Lead ore",
      quantity: "30.000",
      quantity_unit: "MT",
      quantity_display: "30 MT",
      origin: "Practice mine site",
      destination: "Practice warehouse",
      vehicle: null,
      driver: null,
      pickup_at: null,
      eta_at: null,
      delivered_at: null,
      status: "scheduled",
      last_latitude: null,
      last_longitude: null,
      last_gps_at: null,
    },
    holds: [],
    weighings: [],
    assignments: [],
    delivery: null,
    events: [],
  };
}

const current = (s: PracticeState, point: "loading" | "arrival") =>
  s.weighings.find((w) => w.point === point && w.is_current) ?? null;

/** The movement as the API would answer it for the person in this role. */
export function practiceMovement(s: PracticeState, role: PracticeRole): Movement {
  const open = s.holds.filter((h) => h.is_open);
  const loading = current(s, "loading");
  const arrival = current(s, "arrival");
  const haulier = role === "haulier";
  const receiver = role === "receiver";
  const officer = role === "officer" || role === "officer2";
  const live = s.movement.status !== "cancelled";
  return {
    ...s.movement,
    on_hold: open.length > 0,
    open_holds: open,
    loading,
    arrival,
    weight_difference_tonnes:
      loading && arrival
        ? (Number(arrival.net_tonnes) - Number(loading.net_tonnes)).toFixed(3)
        : null,
    weight_tolerance_percent: PRACTICE_TOLERANCE_PERCENT,
    receiver_organisation: "practice-receiver",
    receiver_name: "Practice Warehouse Ltd",
    payload_limit_tonnes:
      PRACTICE_TRUCKS.find((t) => t.id === s.movement.vehicle)?.payloadTonnes.toFixed(3) ?? null,
    can: {
      assign: haulier && live,
      update_status: haulier && live,
      raise_hold: live && s.delivery?.status !== "completed",
      release_hold: officer,
      record_loading: haulier,
      record_arrival: haulier || receiver,
      complete_delivery: haulier,
      confirm_receipt: receiver,
      approve_dispatch: false,
    },
  };
}

export type PracticeAction =
  | { type: "assign"; vehicle: string; driver: string; reason: string }
  | { type: "status"; status: MovementStatus; note?: string | undefined }
  | { type: "weigh"; weighing: Omit<NewWeighingInput, "evidence">; evidenceName: string }
  | { type: "hold"; reason: RaisedHoldReason; detail: string }
  | { type: "release"; holdId: string; reason: string }
  | { type: "handover"; received: string; receipt: string }
  | { type: "receipt"; receipt: Omit<ConfirmReceiptInput, "proof_file">; proofName: string };

export const HOLD_LABELS: Record<string, string> = {
  manual: "Stopped by a person",
  documents: "Paper in doubt",
  route_blocked: "Route blocked",
  overweight: "Over the load limit",
  seal_mismatch: "Seal does not match",
  seal_broken: "Seal broken",
  weight_mismatch: "Weight does not match",
  short_delivery: "Delivery differs from the load",
};

/** Applies one step, or throws an Error whose message says why it is refused. */
export function applyPractice(
  s: PracticeState,
  role: PracticeRole,
  action: PracticeAction,
  at = new Date().toISOString(),
): PracticeState {
  const who: string = PRACTICE_ROLES[role].person;
  const uid = () => crypto.randomUUID();
  const m = practiceMovement(s, role);
  const can = m.can!;
  const refuse = (message: string): never => {
    throw Error(message);
  };
  const log = (next: PracticeState, text: string, by = who): PracticeState => ({
    ...next,
    events: [{ id: uid(), at, who: by, text }, ...next.events],
  });
  const raise = (
    next: PracticeState,
    reason: string,
    detail: string,
    automatic: boolean,
  ): PracticeState => {
    // One open automatic hold per reason: a second failed reading adds to it.
    const same =
      automatic && next.holds.find((h) => h.is_open && h.automatic && h.reason === reason);
    if (same)
      return {
        ...next,
        holds: next.holds.map((h) =>
          h.id === same.id ? { ...h, detail: `${h.detail} ${detail}` } : h,
        ),
      };
    const hold: MovementHold = {
      id: uid(),
      reason,
      reason_label: HOLD_LABELS[reason] ?? reason,
      detail,
      automatic,
      raised_by_name: automatic ? "Automatic check" : who,
      raised_at: at,
      trip_status: next.movement.status,
      released_by_name: "",
      released_at: null,
      release_reason: "",
      is_open: true,
    };
    return log(
      { ...next, holds: [hold, ...next.holds] },
      `HOLD: ${hold.reason_label}. ${detail}`,
      hold.raised_by_name,
    );
  };
  const notHeld = () => {
    if (m.on_hold) refuse("The trip is on HOLD. Compliance has to release it first.");
  };

  switch (action.type) {
    case "assign": {
      if (!can.assign) refuse("Only the haulier assigns the truck and driver.");
      const stopped = assignStopped(m);
      if (stopped) refuse(stopped);
      const truck = PRACTICE_TRUCKS.find((t) => t.id === action.vehicle);
      const driver = PRACTICE_DRIVERS.find((d) => d.id === action.driver);
      if (!truck || !driver) return refuse("Choose a truck and a driver.");
      if (truck.id === m.vehicle && driver.id === m.driver)
        refuse("That truck and driver are already on this trip.");
      const swap = Boolean(m.vehicle || m.driver);
      if (swap && !action.reason.trim()) refuse("Give the reason for the change.");
      if (truck.problem) refuse(truck.problem);
      if (driver.problem) refuse(driver.problem);
      if (Number(m.quantity) > truck.payloadTonnes)
        refuse(
          `The load is ${fmtTonnes(m.quantity)}. This truck's legal limit is ${fmtTonnes(truck.payloadTonnes)}.`,
        );
      const row: MovementAssignment = {
        id: uid(),
        vehicle: truck.id,
        vehicle_registration: truck.label,
        driver: driver.id,
        driver_name: driver.label,
        previous_vehicle_registration: m.vehicle_registration ?? "",
        previous_driver_name: m.driver_name ?? "",
        reason: action.reason.trim(),
        assigned_by_name: who,
        assigned_at: at,
      };
      return log(
        {
          ...s,
          movement: {
            ...s.movement,
            vehicle: truck.id,
            vehicle_registration: truck.label,
            driver: driver.id,
            driver_name: driver.label,
            status: s.movement.status === "scheduled" ? "assigned" : s.movement.status,
          },
          assignments: [row, ...s.assignments],
          // The load or the seal has changed hands, so the old reading no longer counts.
          weighings: s.weighings.map((w) =>
            w.point === "loading" ? { ...w, is_current: false } : w,
          ),
        },
        swap
          ? `Changed to ${truck.label} and ${driver.label}: ${row.reason}`
          : `Assigned ${truck.label} and ${driver.label}.`,
      );
    }

    case "status": {
      if (!can.update_status) refuse("Only the haulier moves the trip on.");
      if (!MOVEMENT_TRANSITIONS[m.status].includes(action.status))
        refuse("That status can't follow the current one.");
      const moves = statusMoves(m);
      if (!moves.offer.includes(action.status))
        refuse(moves.stopped[0] ?? "That status can't follow the current one.");
      const next: PracticeState = {
        ...s,
        movement: {
          ...s.movement,
          status: action.status,
          delivered_at: action.status === "delivered" ? at : s.movement.delivered_at,
        },
        delivery:
          action.status === "arrived" && !s.delivery
            ? {
                id: "practice-delivery",
                company: COMPANY,
                created_at: at,
                updated_at: at,
                metadata: {},
                reference: "DEL-PRACTICE",
                movement: s.movement.id,
                movement_reference: s.movement.reference,
                transaction_id: "",
                destination_type: "warehouse",
                destination: s.movement.destination,
                expected_quantity: m.loading?.net_tonnes ?? s.movement.quantity,
                received_quantity: null,
                quantity_unit: "MT",
                receipt_reference: "",
                arrived_at: at,
                custody_transferred_at: null,
                status: "arrived",
                variance: null,
                receipt: null,
              }
            : s.delivery,
      };
      const label = action.status.replace(/_/g, " ");
      return log(next, `Trip status: ${label}.${action.note ? ` ${action.note}` : ""}`);
    }

    case "weigh": {
      const w = action.weighing;
      const loadingPoint = w.point === "loading";
      if (loadingPoint && !can.record_loading) refuse("The haulier records the loading check.");
      if (!loadingPoint && !can.record_arrival)
        refuse("The haulier or the receiver records the arrival check.");
      if (loadingPoint && !(m.vehicle && m.driver)) refuse("Assign a truck and driver first.");
      const onRoadHeld = ["in_transit", "delayed"].includes(m.status) && m.on_hold && !m.loading;
      if (loadingPoint && !["assigned", "loading"].includes(m.status) && !onRoadHeld)
        refuse("The loading check is recorded before the truck leaves.");
      if (!loadingPoint && m.status !== "arrived")
        refuse("The arrival check is recorded once the trip has arrived.");
      const net = netTonnes(w.gross_tonnes, w.tare_tonnes);
      if (!net) return refuse("The gross weight must be above the tare weight.");
      const previous = current(s, w.point);
      if (previous && !w.reason?.trim()) refuse("Give the reason for the correction.");
      const row: Weighing = {
        id: uid(),
        point: w.point,
        gross_tonnes: Number(w.gross_tonnes).toFixed(3),
        tare_tonnes: Number(w.tare_tonnes).toFixed(3),
        net_tonnes: net,
        weighbridge_reference: w.weighbridge_reference,
        seal_number: w.seal_number,
        seal_intact: w.seal_intact,
        recorded_by_name: who,
        recorded_at: at,
        occurred_at: null,
        evidence_name: action.evidenceName,
        replaces: previous?.id ?? null,
        reason: w.reason?.trim() ?? "",
        is_current: true,
      };
      let next = log(
        {
          ...s,
          weighings: [
            row,
            ...s.weighings.map((x) => (x.point === w.point ? { ...x, is_current: false } : x)),
          ],
        },
        `${loadingPoint ? "Loading" : "Arrival"} check${previous ? " corrected" : ""}: seal ${row.seal_number}, net ${fmtTonnes(net)}.`,
      );
      if (loadingPoint) {
        const limit = m.payload_limit_tonnes;
        if (limit && Number(net) > Number(limit))
          next = raise(
            next,
            "overweight",
            `The load is ${fmtTonnes(net)}. The truck's legal limit is ${fmtTonnes(limit)}.`,
            true,
          );
        return next;
      }
      if (!m.loading) return next;
      if (!sameSeal(m.loading.seal_number, row.seal_number))
        next = raise(
          next,
          "seal_mismatch",
          `Seal at loading ${m.loading.seal_number}, at arrival ${row.seal_number}.`,
          true,
        );
      if (!row.seal_intact)
        next = raise(next, "seal_broken", `Seal ${row.seal_number} was not intact.`, true);
      const difference = weightDifference(m.loading, net, m.weight_tolerance_percent);
      if (difference.outside)
        next = raise(
          next,
          "weight_mismatch",
          `Net weight at loading ${fmtTonnes(m.loading.net_tonnes)}, at arrival ${fmtTonnes(net)}.`,
          true,
        );
      return next;
    }

    case "hold": {
      if (!can.raise_hold) refuse("This trip is finished.");
      if (!action.detail.trim()) refuse("Say why the trip has to stop.");
      return raise(s, action.reason, action.detail.trim(), false);
    }

    case "release": {
      if (!can.release_hold)
        refuse("Only a compliance officer outside the haulage company can release a HOLD.");
      const hold = s.holds.find((h) => h.id === action.holdId && h.is_open);
      if (!hold) return refuse("That HOLD is already released.");
      if (!hold.automatic && hold.raised_by_name === who)
        refuse("You raised this HOLD, so someone else has to release it.");
      if (!action.reason.trim()) refuse("Write the reason for the release.");
      const settles = hold.reason === "short_delivery" && s.delivery?.receipt;
      return log(
        {
          ...s,
          holds: s.holds.map((h) =>
            h.id === hold.id
              ? {
                  ...h,
                  is_open: false,
                  released_by_name: who,
                  released_at: at,
                  release_reason: action.reason.trim(),
                }
              : h,
          ),
          delivery: settles && s.delivery ? { ...s.delivery, status: "completed" } : s.delivery,
        },
        `Released the HOLD "${hold.reason_label}": ${action.reason.trim()}`,
      );
    }

    case "handover": {
      if (!can.complete_delivery) refuse("Only the haulier records the handover.");
      const d = s.delivery;
      if (!d || !["arrived", "delivered"].includes(m.status))
        return refuse("The handover is recorded after arrival.");
      if (!m.arrival) refuse("Record the seal and weights at arrival first.");
      notHeld();
      if (d.status !== "arrived") refuse("The handover is already recorded.");
      if (!(Number(action.received) > 0)) refuse("Enter the quantity handed over.");
      return log(
        {
          ...s,
          delivery: {
            ...d,
            status: "awaiting_receipt",
            received_quantity: Number(action.received).toFixed(3),
            receipt_reference: action.receipt,
            custody_transferred_at: at,
          },
        },
        `Handed over ${fmtTonnes(action.received)}. Waiting for the receiver.`,
      );
    }

    case "receipt": {
      if (!can.confirm_receipt) refuse("Only the receiver confirms receipt.");
      const d = s.delivery;
      if (d?.receipt) refuse("This receipt is already confirmed.");
      if (!d || d.status !== "awaiting_receipt")
        return refuse("The haulier has to record the handover first.");
      notHeld();
      const r = action.receipt;
      if (!(Number(r.received_quantity) > 0)) refuse("Enter the quantity received.");
      if (!r.received_by_name.trim()) refuse("Enter who received the load.");
      if (!action.proofName) refuse("Attach the signed delivery note.");
      if (r.condition !== "good" && !r.note?.trim()) refuse("Describe what is wrong.");
      const difference = weightDifference(
        { net_tonnes: d.expected_quantity },
        r.received_quantity,
        m.weight_tolerance_percent,
      );
      const good = r.condition === "good" && !difference.outside;
      const next = log(
        {
          ...s,
          delivery: {
            ...d,
            status: good ? "completed" : "variance_flagged",
            received_quantity: Number(r.received_quantity).toFixed(3),
            variance: difference.tonnes.toFixed(3),
            receipt_reference: r.receipt_reference || d.receipt_reference,
            receipt: {
              received_by_name: r.received_by_name.trim(),
              condition: r.condition,
              note: r.note?.trim() ?? "",
              confirmed_by_name: who,
              confirmed_at: at,
              on_behalf: false,
              proof_name: action.proofName,
            },
          },
        },
        `Receiver confirmed ${fmtTonnes(r.received_quantity)}, condition ${r.condition}.`,
      );
      if (good) return next;
      return raise(
        next,
        "short_delivery",
        `Loaded ${fmtTonnes(d.expected_quantity)}, received ${fmtTonnes(r.received_quantity)}, condition ${r.condition}.`,
        true,
      );
    }
  }
}
