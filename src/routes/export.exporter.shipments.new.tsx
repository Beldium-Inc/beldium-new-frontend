import { createFileRoute, useNavigate } from "@tanstack/react-router";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AppShell } from "@/shared/sectors/export/AppShell";
import {
  SHIPMENT_FORM_FIELDS,
  SHIPMENT_REQUIRED,
  type ShipmentFieldKey,
  useExportHub,
} from "@/verticals/export/hub";
import { useStore } from "@/shared/sectors/export/store";
import { Panel, PracticeDataNote } from "@/shared/sectors/export/ui-kit";

export const Route = createFileRoute("/export/exporter/shipments/new")({
  head: () => ({
    meta: [
      { title: "Create export shipment | Beldium Export Hub" },
      {
        name: "description",
        content: "Shipment-specific information and document references for one consignment.",
      },
    ],
  }),
  component: NewShipmentPage,
});

const EMPTY_FORM = Object.fromEntries(SHIPMENT_FORM_FIELDS.map((f) => [f.key, ""])) as Record<
  ShipmentFieldKey,
  string
>;

function NewShipmentPage() {
  const navigate = useNavigate();
  const { user } = useStore();
  const hub = useExportHub(user?.id ?? null);
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [error, setError] = React.useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (SHIPMENT_REQUIRED.some((key) => !form[key].trim())) {
      setError("Complete mineral, quantity, destination and buyer.");
      return;
    }
    if (!hub.createShipment(form)) {
      setError("Unable to save the shipment in this browser's storage.");
      return;
    }
    navigate({ to: "/export/exporter" });
  }

  return (
    <AppShell
      title="Create export shipment"
      subtitle="Shipment-specific information and document references"
    >
      <form onSubmit={submit} className="max-w-3xl space-y-4">
        <Panel
          title="Consignment details"
          description="No documents are uploaded yet: document fields hold a reference or file name only."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {SHIPMENT_FORM_FIELDS.map(({ label, key }) => (
              <label key={key} className="text-xs font-medium text-muted-foreground">
                {label}
                <Input
                  className="mt-1 bg-card"
                  value={form[key]}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, [key]: e.target.value }));
                    setError("");
                  }}
                />
              </label>
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-5 text-sm text-destructive">
              {error}
            </p>
          )}
        </Panel>
        <PracticeDataNote>
          Creating a shipment saves a draft in this browser only. It does not submit a consignment
          to customs, Beldium review or any regulatory body.
        </PracticeDataNote>
        <Button type="submit" disabled={!hub.ready}>
          Save shipment draft
        </Button>
      </form>
    </AppShell>
  );
}
