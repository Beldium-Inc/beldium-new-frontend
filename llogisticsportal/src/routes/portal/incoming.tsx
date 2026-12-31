import { createFileRoute, useNavigate } from "@tanstack/react-router";

import {
  ResourceTable,
  SearchBox,
  fmtDateTime,
  useListQuery,
  withResults,
  type Column,
} from "@/components/beldium/ops";
import { PageHeader } from "@/components/beldium/shell";
import { Panel } from "@/components/beldium/stat-card";
import { StatusBadge } from "@/components/beldium/status-badge";
import { listMovements, type Movement } from "@/lib/api/operations";
import { useOpsList } from "@/lib/api/operations-queries";
import { useWorkspace } from "@/lib/workspace";
import { movementColumns } from "./movements";

export const Route = createFileRoute("/portal/incoming")({
  head: () => ({ meta: [{ title: "Incoming loads - Beldium Logistics Hub" }] }),
  component: IncomingPage,
});

const columns: Column<Movement>[] = [
  ...movementColumns.filter((c) => c.header !== "Type"),
  { header: "Pickup", cell: (m) => fmtDateTime(m.pickup_at) },
  {
    header: "Your step",
    cell: (m) =>
      m.on_hold ? (
        "Wait for the release"
      ) : m.status === "arrived" && !m.arrival ? (
        <StatusBadge value="Check seal and weight" tone="warning" />
      ) : m.can?.confirm_receipt && (m.status === "arrived" || m.status === "delivered") ? (
        <StatusBadge value="Confirm receipt" tone="warning" />
      ) : (
        "-"
      ),
  },
];

/**
 * What a receiver sees: trips the API shows this account that another company
 * is hauling. The API already limits a receiver to its own incoming trips.
 */
function IncomingPage() {
  const navigate = useNavigate();
  const list = useListQuery();
  const workspace = useWorkspace();
  const movements = useOpsList(
    "movements",
    listMovements,
    { ...list.query, page_size: 100 },
    { enabled: !workspace.loading },
  );
  const mine = workspace.record?.companyId;
  const incoming = movements.data
    ? withResults(
        movements.data,
        movements.data.results.filter((m) => m.company !== mine && m.can !== undefined),
      )
    : undefined;

  return (
    <>
      <PageHeader
        title="Incoming loads"
        description="Loads other companies are bringing to you. Open one to record the seal and weight at arrival, and to confirm what you received."
      />
      <Panel title="On the way to you">
        <div className="space-y-4">
          <SearchBox
            value={list.search}
            onChange={list.setSearch}
            placeholder="Reference, batch, transaction, route"
          />
          <ResourceTable
            columns={columns}
            data={incoming}
            isLoading={movements.isLoading || workspace.loading}
            error={movements.error}
            onRowClick={(m) =>
              navigate({ to: "/portal/movements/$movementId", params: { movementId: m.id } })
            }
            empty="No loads are on their way to you."
          />
        </div>
      </Panel>
    </>
  );
}
