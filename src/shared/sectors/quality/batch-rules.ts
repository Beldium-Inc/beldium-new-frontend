import type {
  Batch,
  BatchHold,
  BatchLimit,
  BatchStage,
  DecisionOutcome,
} from "@/lib/api/quality-batches";

export const BATCH_STAGES: { code: Exclude<BatchStage, "FAILED">; label: string }[] = [
  { code: "S01", label: "Batch declared" },
  { code: "S02", label: "Site verified" },
  { code: "S03", label: "Sampling assigned" },
  { code: "S04", label: "Sampled and sealed" },
  { code: "S05", label: "In custody" },
  { code: "S06", label: "Received at laboratory" },
  { code: "S07", label: "Assay reported" },
  { code: "S08", label: "Quality decision PASS" },
  { code: "S09", label: "Evidence complete" },
  { code: "S10", label: "Certificate issued" },
];

// --- the borderline rule, by hand ----------------------------------------------

/** A plain decimal as a whole number of 10^-scale, so 5.45 and 5.5 compare exactly. */
function toScaled(text: string, scale: number): bigint | null {
  const match = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(text.trim());
  if (!match || !(match[2] || match[3])) return null;
  const digits = (match[2] || "0") + (match[3] ?? "").padEnd(scale, "0");
  const value = BigInt(digits);
  return match[1] === "-" ? -value : value;
}

const decimals = (text: string) => text.trim().split(".")[1]?.length ?? 0;

/**
 * What the rule gives for one result: PASS only when the result, with its
 * uncertainty either side, sits wholly inside the limit; FAIL when it sits
 * wholly outside; BORDERLINE in between, which is a HOLD. A result whose
 * uncertainty just reaches the limit is BORDERLINE. Null when a number is
 * missing or there is no limit to compare with.
 *
 * Used on simulation batches only. A real batch waits for the rule setting.
 */
export function borderlineByHand(
  limit: Pick<BatchLimit, "min" | "max">,
  value: string,
  uncertainty: string,
): DecisionOutcome | null {
  const min = (limit.min ?? "").trim();
  const max = (limit.max ?? "").trim();
  if (!min && !max) return null;
  const scale = Math.max(...[min, max, value, uncertainty].map(decimals));
  const v = toScaled(value, scale);
  const u = toScaled(uncertainty, scale);
  const lo = min ? toScaled(min, scale) : null;
  const hi = max ? toScaled(max, scale) : null;
  if (v === null || u === null || u < 0n) return null;
  if ((min && lo === null) || (max && hi === null)) return null;

  if ((lo !== null && v + u < lo) || (hi !== null && v - u > hi)) return "FAIL";
  const clearOf = (gap: bigint) => gap > u || (u === 0n && gap === 0n);
  const inside = (lo === null || clearOf(v - lo)) && (hi === null || clearOf(hi - v));
  return inside ? "PASS" : "BORDERLINE";
}

/** A limit in words. */
export function limitText(limit: { min?: string; max?: string; unit?: string }): string {
  const unit = limit.unit ? ` ${limit.unit}` : "";
  const bounds = [
    limit.min ? `at least ${limit.min}${unit}` : "",
    limit.max ? `at most ${limit.max}${unit}` : "",
  ].filter(Boolean);
  return bounds.join(" and ") || "no limit set";
}

/** The rule text kept on a decision, as something a person can read. */
export function ruleText(rule: unknown): string {
  if (rule === null || rule === undefined || rule === "") return "";
  return typeof rule === "string" ? rule : JSON.stringify(rule);
}

// --- HOLDs --------------------------------------------------------------------------

export type HoldState = "released" | "no_deadline" | "open" | "due_today" | "past_deadline";

/**
 * Where a HOLD stands against its deadline. The server sets the deadline and
 * decides what releasing it takes; this only picks the words on the screen.
 */
export function holdState(hold: Pick<BatchHold, "released" | "deadline">, now: Date): HoldState {
  if (hold.released) return "released";
  if (!hold.deadline) return "no_deadline";
  const deadline = new Date(hold.deadline);
  if (now > deadline) return "past_deadline";
  return now.toDateString() === deadline.toDateString() ? "due_today" : "open";
}

export const HOLD_STATE_LABEL: Record<HoldState, string> = {
  released: "Released",
  no_deadline: "No deadline set",
  open: "Open",
  due_today: "Due today",
  past_deadline: "Past its deadline",
};

export function deadlineText(deadline: string | null): string {
  return deadline
    ? `Deadline ${new Date(deadline).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}`
    : "No deadline, because Q&C has not set one yet";
}

// --- seals and custody times --------------------------------------------------------

export interface SealReading {
  where: string;
  seal: string | null;
}

/**
 * The seal readings compared at evidence sign off: the sampling record, every
 * custody entry and the laboratory receipt. The assay report's seal is checked
 * when that report is uploaded, so it is not in this list.
 */
export function signOffSealReadings(
  batch: Pick<Batch, "sampling_record" | "custody">,
): SealReading[] {
  const readings: SealReading[] = [
    { where: "Sampling record", seal: batch.sampling_record?.seal_number ?? null },
  ];
  const custody = batch.custody;
  if (!custody) return readings;
  readings.push({ where: "Custody record", seal: custody.seal_number });
  for (const transfer of custody.transfers) {
    readings.push({ where: `Handover ${transfer.sequence}, given`, seal: transfer.seal_number });
    if (transfer.confirmed) {
      readings.push({
        where: `Handover ${transfer.sequence}, received`,
        seal: transfer.received_seal_number,
      });
    }
  }
  readings.push({ where: "Laboratory receipt", seal: custody.lab_receipt?.seal_number ?? null });
  return readings;
}

/** The readings that differ from the sampling record, or are missing. */
export function sealProblems(readings: SealReading[]): SealReading[] {
  const expected = readings[0]?.seal ?? null;
  return readings.filter((reading) => !reading.seal || reading.seal !== expected);
}

/** Hours between two server times, to one decimal place, or null when one is missing. */
export function hoursBetween(
  from: string | null | undefined,
  to: string | null | undefined,
): number | null {
  if (!from || !to) return null;
  const hours = (new Date(to).getTime() - new Date(from).getTime()) / 3_600_000;
  return Number.isFinite(hours) ? Math.round(hours * 10) / 10 : null;
}
