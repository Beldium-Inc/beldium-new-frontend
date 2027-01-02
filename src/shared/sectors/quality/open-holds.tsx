import { Link } from "@tanstack/react-router";

import { useBatchDetails, useBatches } from "@/lib/api/quality-batch-queries";
import { HOLD_STATE_LABEL, deadlineText, holdState, type HoldState } from "./batch-rules";
import { isSimulation } from "./simulation";
import { SimulationPill } from "./simulation-mark";
import { EmptyState, Pill, SectionTitle, Surface } from "./ui";

const TONE: Record<HoldState, "neutral" | "info" | "success" | "warning" | "danger"> = {
  released: "success",
  no_deadline: "neutral",
  open: "info",
  due_today: "warning",
  past_deadline: "danger",
};

export function HoldStatePill({ state }: { state: HoldState }) {
  return <Pill tone={TONE[state]}>{HOLD_STATE_LABEL[state]}</Pill>;
}

/** Every open HOLD, the most overdue first. For roles that read HOLDs. */
export function OpenHolds({ enabled }: { enabled: boolean }) {
  const batches = useBatches({ page_size: 100 }, enabled);
  const held = (batches.data?.results ?? []).filter((row) => row.on_hold);
  const details = useBatchDetails(held.map((row) => row.id));
  if (!enabled || batches.isError) return null;

  const now = new Date();
  const holds = details
    .flatMap(({ data }) =>
      data
        ? data.holds.filter((hold) => !hold.released).map((hold) => ({ batch: data, hold }))
        : [],
    )
    .sort((a, b) => (a.hold.deadline ?? "9999").localeCompare(b.hold.deadline ?? "9999"));
  const loading = batches.isPending || details.some((query) => query.isPending);
  const failed = details.filter((query) => query.isError).length;

  return (
    <Surface className="mt-6">
      <SectionTitle
        title="Open HOLDs"
        hint={
          batches.data?.next
            ? "From the latest 100 batches. Open an older batch to see its HOLDs."
            : "The nearest deadline comes first"
        }
      />
      {loading ? (
        <EmptyState title="Loading…" />
      ) : holds.length === 0 && !failed ? (
        <EmptyState title="No open HOLDs" />
      ) : (
        <div className="divide-y divide-border">
          {failed ? (
            <p className="px-6 py-3 text-xs text-destructive">
              {failed} {failed === 1 ? "batch" : "batches"} on HOLD could not be loaded.
            </p>
          ) : null}
          {holds.map(({ batch, hold }) => (
            <Link
              key={hold.id}
              to="/quality/batches/$id"
              params={{ id: batch.id }}
              className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition hover:bg-accent/50"
            >
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-navy">
                  {batch.reference}
                  {isSimulation(batch) ? <SimulationPill /> : null}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {hold.reason_label} · {deadlineText(hold.deadline)}
                </p>
              </div>
              <HoldStatePill state={holdState(hold, now)} />
            </Link>
          ))}
        </div>
      )}
    </Surface>
  );
}
