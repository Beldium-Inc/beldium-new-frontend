import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AppShell } from "@/shared/sectors/export/AppShell";
import {
  SHIPMENT_REQUIRED,
  SHIPMENT_REQUIREMENTS,
  shipmentReadiness,
  type HubShipment,
  type ShipmentFieldKey,
  useExportHub,
} from "@/verticals/export/hub";
import { useStore } from "@/shared/sectors/export/store";
import { EmptyState, Panel, Pill, PracticeDataNote, Stat } from "@/shared/sectors/export/ui-kit";

export const Route = createFileRoute("/export/exporter/shipments/$shipmentId")({
  head: () => ({
    meta: [
      { title: "Shipment compliance | Beldium Export Hub" },
      {
        name: "description",
        content: "Evidence readiness and declarations for one export consignment.",
      },
    ],
  }),
  component: ShipmentPage,
});

function ShipmentPage() {
  const { shipmentId } = Route.useParams();
  const { user, myExporter } = useStore();
  const hub = useExportHub(user?.id ?? null);
  const saved = hub.shipments.find((s) => s.id === shipmentId) ?? null;

  // The form edits a copy; Save writes it back. A newly opened record replaces
  // the copy, so switching shipments never carries edits across.
  const [record, setRecord] = React.useState<HubShipment | null>(saved);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");
  React.useEffect(() => {
    setRecord((current) => (current?.id === saved?.id ? current : saved));
  }, [saved]);

  if (!record) {
    return (
      <AppShell title="Shipment compliance">
        {hub.ready ? (
          <EmptyState
            title="Shipment not found for this exporter"
            hint="Shipment drafts are kept in the browser they were created in."
          />
        ) : (
          <EmptyState title="Opening shipment…" />
        )}
        <Button variant="outline" asChild>
          <Link to="/export/exporter/shipments">
            <ArrowLeft className="size-4" /> Back to shipments
          </Link>
        </Button>
      </AppShell>
    );
  }

  const current = record;
  const locked = current.status === "Submitted";
  const readiness = shipmentReadiness(current);
  const organisation =
    myExporter?.name || hub.application?.sections["0"]?.["company"] || "Your organisation";

  function update(key: ShipmentFieldKey, value: string) {
    setRecord({ ...current, [key]: value });
    setNotice("");
    setError("");
  }

  function save(submit: boolean) {
    if (submit && SHIPMENT_REQUIRED.some((key) => !current[key].trim())) {
      setError("Mineral, quantity, destination and buyer are required.");
      return;
    }
    const next: HubShipment = { ...current, status: submit ? "Submitted" : current.status };
    if (!hub.saveShipment(next)) {
      setError("Unable to save the shipment in this browser's storage.");
      return;
    }
    setRecord(next);
    setNotice(
      submit
        ? "Shipment submitted as practice data. No reviewer or regulatory authority was contacted."
        : "Shipment draft saved in this browser.",
    );
  }

  return (
    <AppShell
      title={current.reference}
      subtitle={`${current.mineral || "Unspecified mineral"} · ${
        current.destination || "Destination pending"
      }`}
      actions={
        <>
          <Pill tone={locked ? "info" : "warning"}>{current.status} · practice</Pill>
          <Button size="sm" variant="outline" asChild>
            <Link to="/export/exporter/shipments">
              <ArrowLeft className="size-4" /> My shipments
            </Link>
          </Button>
        </>
      }
    >
      <PracticeDataNote />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Document readiness"
          value={`${readiness.percent}%`}
          tone={readiness.percent === 100 ? "success" : "warning"}
        />
        <Stat
          label="Information completed"
          value={`${readiness.complete} / ${SHIPMENT_REQUIREMENTS.length}`}
        />
        <Stat label="Organisation" value={<span className="text-lg">{organisation}</span>} />
      </div>

      <Panel
        title="Consignment evidence and declarations"
        description="Document references are text only for now. No documents are uploaded, verified or sent to regulators."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {SHIPMENT_REQUIREMENTS.map(({ label, key, category }) => {
            const supplied = Boolean(current[key].trim());
            return (
              <label key={key} className="text-xs font-medium text-muted-foreground">
                <span className="block text-[10px] tracking-widest text-muted-foreground/70 uppercase">
                  {category}
                </span>
                {label}
                <Input
                  className="mt-1 bg-card"
                  disabled={locked}
                  value={current[key]}
                  onChange={(e) => update(key, e.target.value)}
                />
                <span className={supplied ? "mt-1 block text-success" : "mt-1 block text-warning"}>
                  {supplied ? "Applicant supplied" : "Missing / pending"}
                </span>
              </label>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="mt-5 text-sm text-destructive">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="mt-5 text-sm text-success">
            {notice}
          </p>
        )}

        <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-5">
          <Button variant="outline" disabled={locked} onClick={() => save(false)}>
            Save draft
          </Button>
          <Button disabled={locked} onClick={() => save(true)}>
            Submit for practice review
          </Button>
        </div>
      </Panel>

      <p className="rounded-lg border border-border bg-secondary px-3 py-2 text-xs text-muted-foreground">
        Readiness measures declared information only. This is not a mineral export permit, customs
        clearance, or official certification.
      </p>
    </AppShell>
  );
}
