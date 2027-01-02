import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ApiError } from "@/lib/api/errors";
import type { BatchStage } from "@/lib/api/quality-batches";
import { useBatches } from "@/lib/api/quality-batch-queries";
import { ServerPager } from "@/components/shared/server-pager";
import { Button } from "@/components/ui/button";
import { BATCH_STAGES } from "@/shared/sectors/quality/batch-rules";
import { DeclareBatchForm } from "@/shared/sectors/quality/declare-batch";
import { OpenHolds } from "@/shared/sectors/quality/open-holds";
import { AppShell } from "@/shared/sectors/quality/shell";
import { isSimulation } from "@/shared/sectors/quality/simulation";
import { SimulationPill } from "@/shared/sectors/quality/simulation-mark";
import { useBeldium } from "@/shared/sectors/quality/store";
import { EmptyState, PageHeader, Pill, SectionTitle, Surface } from "@/shared/sectors/quality/ui";

export const Route = createFileRoute("/quality/batches/")({
  head: () => ({ meta: [{ title: "Batches | Beldium Quality & Control" }] }),
  component: () => (
    <AppShell>
      <BatchesPage />
    </AppShell>
  ),
});

function BatchesPage() {
  const { canDo } = useBeldium();
  const [stage, setStage] = React.useState<BatchStage | "">("");
  const [page, setPage] = React.useState(1);
  const [declaring, setDeclaring] = React.useState(false);
  const batches = useBatches({ stage, page });
  const canDeclare = canDo("batch_declaration", "create") || canDo("batch_declaration", "approve");

  return (
    <>
      <PageHeader
        eyebrow="From mine to certificate"
        title="Batches"
        description="Each batch moves through ten stages, and every step is kept. A batch on HOLD stops until Q&C releases it."
        actions={
          canDeclare ? <Button onClick={() => setDeclaring(true)}>Declare a batch</Button> : null
        }
      />
      <Surface>
        <SectionTitle
          title="Batch register"
          action={
            <select
              aria-label="Show one stage"
              value={stage}
              onChange={(e) => {
                setStage(e.target.value as BatchStage | "");
                setPage(1);
              }}
              className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Every stage</option>
              {BATCH_STAGES.map((row) => (
                <option key={row.code} value={row.code}>
                  {row.label}
                </option>
              ))}
              <option value="FAILED">Failed</option>
            </select>
          }
        />
        {batches.isPending ? (
          <EmptyState title="Loading…" />
        ) : batches.isError ? (
          <EmptyState
            title={
              batches.error instanceof ApiError
                ? batches.error.message
                : "Batches could not be loaded."
            }
          />
        ) : batches.data.results.length === 0 ? (
          <EmptyState title={stage ? "No batches at this stage" : "No batches yet"} />
        ) : (
          <div className="divide-y divide-border">
            {batches.data.results.map((batch) => (
              <Link
                key={batch.id}
                to="/quality/batches/$id"
                params={{ id: batch.id }}
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition hover:bg-accent/50"
              >
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-display text-sm font-semibold text-navy">
                    {batch.reference}
                    {isSimulation(batch) ? <SimulationPill /> : null}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {[
                      batch.mineral_code,
                      batch.declaration?.supplier_name,
                      batch.declaration ? `${batch.declaration.declared_quantity_kg} kg` : "",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {batch.on_hold ? <Pill tone="danger">On HOLD</Pill> : null}
                  <Pill tone={stageTone(batch.stage)}>{batch.stage_label}</Pill>
                </div>
              </Link>
            ))}
          </div>
        )}
        {batches.data ? (
          <ServerPager
            page={page}
            count={batches.data.count}
            hasNext={Boolean(batches.data.next)}
            busy={batches.isFetching}
            onPage={setPage}
          />
        ) : null}
      </Surface>
      <OpenHolds enabled={canDo("quality_decision", "read")} />
      {declaring ? <DeclareBatchForm onClose={() => setDeclaring(false)} /> : null}
    </>
  );
}

function stageTone(stage: BatchStage) {
  return stage === "FAILED" ? "danger" : stage === "S10" ? "success" : "info";
}
