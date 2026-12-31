// Rules behind the trip check screens: HOLD, seals, weights, truck or driver
// swaps and the receiver's confirmation. The server decides on a live trip.
// These explain its answer, catch typing mistakes before a form is sent, and
// run the practice trip. The compliance desk in the main app has its own copy
// of the display rules in src/verticals/logistics/trip-checks.ts.

import {
  MOVEMENT_TRANSITIONS,
  type Movement,
  type MovementHold,
  type MovementStatus,
  type Weighing,
} from "@/lib/api/operations";

/** False while the backend does not serve the checks; no check is shown then. */
export const checksServed = (m: Pick<Movement, "on_hold">) => m.on_hold !== undefined;

export const openHolds = (m: Pick<Movement, "open_holds">): MovementHold[] => m.open_holds ?? [];

const round = (n: number) => Math.round(n * 1000) / 1000;

export const fmtTonnes = (value: string | number | null | undefined) =>
  value === null || value === undefined || value === ""
    ? "-"
    : `${Number(value).toLocaleString("en-GB", { maximumFractionDigits: 3 })} t`;

/** Gross less tare, or null until both make sense. */
export function netTonnes(gross: string, tare: string): string | null {
  const g = Number(gross);
  const t = Number(tare);
  return g > 0 && t > 0 && g > t ? round(g - t).toFixed(3) : null;
}

/** Seal numbers are compared without spaces or letter case, as the server does. */
export const sameSeal = (a: string, b: string) => {
  const clean = (s: string) => s.replace(/\s/g, "").toUpperCase();
  return clean(a) === clean(b);
};

export interface WeighingForm {
  gross: string;
  tare: string;
  ticket: string;
  seal: string;
  /** "" until answered, so nobody confirms an unbroken seal by accident. */
  sealIntact: "" | "yes" | "no";
}

/** The first thing wrong with a typed reading, or "". */
export function weighingProblem(f: WeighingForm): string {
  if (!f.seal.trim()) return "Enter the seal number as it is written on the seal.";
  if (!f.sealIntact) return "Say whether the seal is intact.";
  if (!(Number(f.gross) > 0)) return "Enter the gross weight: the truck and its load.";
  if (!(Number(f.tare) > 0)) return "Enter the tare weight: the empty truck.";
  if (Number(f.gross) <= Number(f.tare)) return "The gross weight must be above the tare weight.";
  if (!f.ticket.trim()) return "Enter the weighbridge ticket number.";
  return "";
}

export interface Difference {
  tonnes: number;
  /** Null when no limit is set, which means any difference stops the trip. */
  limitTonnes: number | null;
  outside: boolean;
}

export function weightDifference(
  loading: Pick<Weighing, "net_tonnes">,
  arrivalNet: string,
  tolerancePercent: string | null | undefined,
): Difference {
  const loaded = Number(loading.net_tonnes);
  const tonnes = round(Number(arrivalNet) - loaded);
  const limitTonnes =
    tolerancePercent === null || tolerancePercent === undefined
      ? null
      : round((loaded * Number(tolerancePercent)) / 100);
  return { tonnes, limitTonnes, outside: Math.abs(tonnes) > (limitTonnes ?? 0) };
}

/** Moves an open hold stops. A truck already on the road may still arrive. */
const HELD_MOVES: MovementStatus[] = ["loading", "in_transit", "delivered"];

/** The statuses to offer, or what has to happen first when a move is stopped. */
export function statusMoves(m: Movement): { offer: MovementStatus[]; stopped: string[] } {
  const all = MOVEMENT_TRANSITIONS[m.status];
  if (!checksServed(m)) return { offer: all, stopped: [] };
  const held = openHolds(m).length > 0;
  const stopped = new Set<string>();
  const offer = all.filter((next) => {
    if (next === "assigned") {
      stopped.add("Assign a truck and driver to move this trip on.");
      return false;
    }
    if (held && HELD_MOVES.includes(next)) {
      stopped.add("The trip is on HOLD, so it can't move on until compliance releases it.");
      return false;
    }
    if ((next === "loading" || next === "in_transit") && !(m.vehicle && m.driver)) {
      stopped.add("The trip needs both a truck and a driver.");
      return false;
    }
    if (next === "in_transit" && !m.loading) {
      stopped.add("Record the seal and weights at loading before the truck leaves.");
      return false;
    }
    if (next === "in_transit" && m.loading && !m.loading.seal_intact) {
      stopped.add("The seal was recorded as broken. Record a new loading check with a sound seal.");
      return false;
    }
    if (next === "delivered" && !m.arrival) {
      stopped.add("Record the seal and weights at arrival first.");
      return false;
    }
    return true;
  });
  return { offer, stopped: [...stopped] };
}

/** Why the truck or driver can't be changed now, or "". */
export function assignStopped(m: Movement): string {
  if (!checksServed(m)) return "";
  if (["arrived", "delivered", "cancelled"].includes(m.status))
    return "The truck and driver can't change after arrival.";
  if ((m.status === "in_transit" || m.status === "delayed") && openHolds(m).length === 0)
    return "On the road, the truck or driver can only change while the trip is on HOLD.";
  return "";
}

/** Changing a truck or driver that is already set needs a reason. */
export const isSwap = (m: Movement, vehicle: string, driver: string) =>
  Boolean(
    (m.vehicle && vehicle && vehicle !== m.vehicle) || (m.driver && driver && driver !== m.driver),
  );

/** Whether a reading can be recorded at each point right now. */
export function canWeigh(m: Movement, point: "loading" | "arrival"): boolean {
  if (!m.can) return false;
  if (point === "arrival") return m.can.record_arrival && m.status === "arrived";
  const onRoadHeld =
    (m.status === "in_transit" || m.status === "delayed") && openHolds(m).length > 0 && !m.loading;
  return (
    m.can.record_loading &&
    Boolean(m.vehicle && m.driver) &&
    (m.status === "assigned" || m.status === "loading" || onRoadHeld)
  );
}
