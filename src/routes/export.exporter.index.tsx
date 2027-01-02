import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, FileText, Plus, Ship } from "lucide-react";

import { OperatorApplicationNotice } from "@/components/onboarding/operator-application-notice";
import { Button } from "@/components/ui/button";
import { AppShell } from "@/shared/sectors/export/AppShell";
import { shipmentReadiness, useExportHub } from "@/verticals/export/hub";
import { useStore } from "@/shared/sectors/export/store";
import {
  ApplicationStatusPill,
  EmptyState,
  Panel,
  Pill,
  PracticeDataNote,
  Stat,
} from "@/shared/sectors/export/ui-kit";

export const Route = createFileRoute("/export/exporter/")({
  head: () => ({
    meta: [
      { title: "Exporter workspace | Beldium Export Hub" },
      {
        name: "description",
        content:
          "Your exporting organisation's onboarding, shipments and evidence readiness on the Beldium Export Hub.",
      },
    ],
  }),
  component: ExporterDashboard,
});

function ExporterDashboard() {
  const { user, myExporter, myApplication, state } = useStore();
  const hub = useExportHub(user?.id ?? null);
  const application = hub.application;
  const submitted = application?.status === "Submitted";
  const liveShipments = state.shipments.filter((s) => s.exporter === user?.exporterId);
  const organisation =
    myExporter?.name || application?.sections["0"]?.["company"] || "Your organisation";

  return (
    <AppShell
      title={`Welcome, ${user?.name.split(" ")[0] ?? "exporter"}`}
      subtitle={`${organisation} · Exporter workspace`}
      actions={
        <Button size="sm" asChild>
          <Link to="/export/exporter/shipments/new">
            <Plus className="size-4" /> Create shipment
          </Link>
        </Button>
      }
    >
      <OperatorApplicationNotice sector="export" />

      <PracticeDataNote>
        Organisation onboarding and shipment drafts on this page are kept in this browser only until
        the Export Hub service is live. Organisation verification and shipment compliance are
        separate. No regulatory permits or approvals are issued.
      </PracticeDataNote>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Organisation status"
          value={application?.status ?? "Not started"}
          tone={submitted ? "success" : application ? "warning" : "default"}
          icon={<Building2 className="size-4" />}
        />
        <Stat
          label="Exporter reference"
          value={
            <span className="break-all text-lg">{application?.reference || "Not assigned"}</span>
          }
          icon={<FileText className="size-4" />}
        />
        <Stat
          label="Shipment portfolio"
          value={hub.shipments.length}
          icon={<Ship className="size-4" />}
        />
      </div>

      <Panel
        title="Exporter organisation compliance"
        description={
          submitted
            ? "Organisation application submitted as practice data. No real review has happened."
            : "Complete the eight-step exporter organisation registration and evidence readiness checklist."
        }
      >
        <Button asChild>
          <Link to="/export/exporter/onboarding">
            {submitted
              ? "View application"
              : application
                ? "Resume onboarding"
                : "Start onboarding"}
          </Link>
        </Button>
      </Panel>

      <Panel
        title="Export shipments"
        description="Each shipment has its own evidence and readiness record."
        actions={
          <>
            <Button size="sm" variant="outline" asChild>
              <Link to="/export/exporter/shipments">View all shipments and readiness</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/export/exporter/shipments/new">
                <Plus className="size-4" /> Create shipment
              </Link>
            </Button>
          </>
        }
        bodyClassName="p-0"
      >
        {hub.shipments.length ? (
          <div className="divide-y divide-border">
            {hub.shipments.map((s) => (
              <Link
                key={s.id}
                to="/export/exporter/shipments/$shipmentId"
                params={{ shipmentId: s.id }}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-secondary/60"
              >
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold">{s.reference}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {s.mineral} · {s.quantity} · {s.destination}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {shipmentReadiness(s).percent}% ready
                  </span>
                  <Pill tone={s.status === "Submitted" ? "info" : "neutral"}>{s.status}</Pill>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-5">
            <EmptyState
              title="No shipments created yet"
              hint="Each shipment has its own evidence and readiness record."
            />
          </div>
        )}
      </Panel>

      <Panel
        title="Your live Beldium record"
        description="What Beldium's compliance desk holds for your organisation: the admission application and the consignments submitted for verification."
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          <div>
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Admission application
            </p>
            <div className="mt-1">
              <ApplicationStatusPill status={myApplication?.status ?? "not_started"} />
            </div>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Submitted consignments
            </p>
            <p className="mt-1 font-display text-lg font-semibold">{liveShipments.length}</p>
          </div>
          <div className="ml-auto flex flex-wrap gap-2">
            <Button size="sm" variant="outline" asChild>
              <Link to="/export/dashboard">Open Beldium record</Link>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <Link to="/export/shipments">Submitted consignments</Link>
            </Button>
          </div>
        </div>
      </Panel>
    </AppShell>
  );
}
