import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AppShell } from "@/shared/sectors/export/AppShell";
import { shipmentReadiness, useExportHub } from "@/verticals/export/hub";
import { useStore } from "@/shared/sectors/export/store";
import { EmptyState, Pill, PracticeDataNote, ScoreBar } from "@/shared/sectors/export/ui-kit";

export const Route = createFileRoute("/export/exporter/shipments/")({
  head: () => ({
    meta: [
      { title: "My export shipments | Beldium Export Hub" },
      {
        name: "description",
        content: "Your organisation's export shipments, each with its own evidence readiness.",
      },
    ],
  }),
  component: ShipmentsPage,
});

function ShipmentsPage() {
  const { user, myExporter } = useStore();
  const hub = useExportHub(user?.id ?? null);
  const organisation =
    myExporter?.name || hub.application?.sections["0"]?.["company"] || "your organisation";

  return (
    <AppShell
      title="My export shipments"
      subtitle={`Independent consignment records for ${organisation}`}
      actions={
        <Button size="sm" asChild>
          <Link to="/export/exporter/shipments/new">
            <Plus className="size-4" /> New shipment
          </Link>
        </Button>
      }
    >
      <PracticeDataNote />

      {hub.shipments.length ? (
        <div className="space-y-4">
          {hub.shipments.map((s) => {
            const readiness = shipmentReadiness(s);
            return (
              <Link
                key={s.id}
                to="/export/exporter/shipments/$shipmentId"
                params={{ shipmentId: s.id }}
                className="card-surface block px-5 py-4 transition-colors hover:bg-secondary/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-display text-sm font-semibold">{s.reference}</span>
                  <Pill tone={s.status === "Submitted" ? "info" : "warning"}>
                    {s.status} · practice
                  </Pill>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {s.mineral} · {s.quantity} · {s.destination}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Buyer: {s.buyer} · Created: {new Date(s.createdAt).toLocaleString()}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="max-w-xs flex-1">
                    <ScoreBar value={readiness.percent} />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {readiness.percent}% document readiness
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No shipments yet"
          hint="Create a shipment draft to begin consignment-specific compliance readiness."
        />
      )}
    </AppShell>
  );
}
