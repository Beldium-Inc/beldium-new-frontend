import { createFileRoute, useParams } from "@tanstack/react-router";

import { ApiError } from "@/lib/api/errors";
import { useBatch } from "@/lib/api/quality-batch-queries";
import { BatchRecord } from "@/shared/sectors/quality/batch-record";
import { AppShell } from "@/shared/sectors/quality/shell";
import { EmptyState, Surface } from "@/shared/sectors/quality/ui";

export const Route = createFileRoute("/quality/batches/$id")({
  head: () => ({ meta: [{ title: "Batch record | Beldium Quality & Control" }] }),
  component: () => (
    <AppShell>
      <BatchPage />
    </AppShell>
  ),
});

function BatchPage() {
  const { id } = useParams({ from: "/quality/batches/$id" });
  const query = useBatch(id);

  if (query.isPending) {
    return (
      <Surface>
        <EmptyState title="Loading…" />
      </Surface>
    );
  }
  if (query.isError) {
    return (
      <Surface>
        <EmptyState
          title={
            query.error instanceof ApiError
              ? query.error.message
              : "This batch could not be loaded."
          }
        />
      </Surface>
    );
  }
  return <BatchRecord batch={query.data} />;
}
