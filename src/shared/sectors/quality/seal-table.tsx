import { sealProblems, type SealReading } from "./batch-rules";
import { Pill } from "./ui";

/** Every seal reading beside the one on the sampling record. */
export function SealTable({ readings }: { readings: SealReading[] }) {
  const problems = new Set(sealProblems(readings).map((reading) => reading.where));
  return (
    <ul className="divide-y divide-border rounded-lg border border-border text-sm">
      {readings.map((reading) => (
        <li key={reading.where} className="flex items-center justify-between gap-3 px-4 py-2.5">
          <span className="text-muted-foreground">{reading.where}</span>
          <span className="flex items-center gap-2">
            <span className="font-mono text-navy">{reading.seal ?? "No reading"}</span>
            {problems.has(reading.where) ? (
              <Pill tone="danger">{reading.seal ? "Different" : "Missing"}</Pill>
            ) : (
              <Pill tone="success">Matches</Pill>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
