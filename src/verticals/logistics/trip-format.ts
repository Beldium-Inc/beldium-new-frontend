import type { MovementCheckFields } from "@/lib/api/logistics-operations";

// Wording for the trip checks on the compliance desk.

export const pretty = (value: string) =>
  value.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export const fmtTonnes = (value: string | number | null | undefined) =>
  value === null || value === undefined || value === ""
    ? "—"
    : `${Number(value).toLocaleString("en-GB", { maximumFractionDigits: 3 })} t`;

export const fmtWhen = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—";

/** The difference in the load, the limit it is held to, and the truck's own limit. */
export function differenceText(m: MovementCheckFields): string {
  const parts: string[] = [];
  const difference = m.weight_difference_tonnes;
  if (difference !== null && difference !== undefined)
    parts.push(
      `Difference in the load: ${Number(difference) > 0 ? "+" : ""}${fmtTonnes(difference)}.`,
    );
  parts.push(
    m.weight_tolerance_percent
      ? `Allowed difference: ${Number(m.weight_tolerance_percent)}% of the loaded weight.`
      : "No allowed difference is set, so any difference puts the trip on HOLD.",
  );
  if (m.payload_limit_tonnes)
    parts.push(`This truck's load limit is ${fmtTonnes(m.payload_limit_tonnes)}.`);
  return parts.join(" ");
}
