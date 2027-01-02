import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { useMineSites } from "@/lib/api/mining-queries";
import { useDeclareBatch } from "@/lib/api/quality-batch-queries";
import { useQualitySettings } from "@/lib/api/quality-admin-queries";
import { useOrganisationDirectory } from "@/lib/api/queries";
import { Input } from "@/components/ui/input";
import { isSimulation } from "./simulation";
import { SimulationPill } from "./simulation-mark";
import { FormField, SelectField, StepDialog } from "./step-dialog";
import { useBeldium, useBuyerSpecList } from "./store";

/**
 * Declares a batch: a supplier for itself, or Q&C for a supplier.
 *
 * A simulation batch is never a box to tick. It follows from the supplier: a
 * supplier that the server marks as a simulation gives a simulation batch, and
 * every other supplier gives a real one. So a made up batch can't be put on a
 * real company by mistake, and on a server without the mark none can be made.
 */
export function DeclareBatchForm({ onClose }: { onClose: () => void }) {
  const { canDo, roleCodes } = useBeldium();
  const navigate = useNavigate();
  const declare = useDeclareBatch();
  const forSupplier = canDo("batch_declaration", "approve");
  const suppliers = useOrganisationDirectory(
    { organisation_type: "mining_company", page_size: 100 },
    { enabled: forSupplier },
  );
  const settings = useQualitySettings(roleCodes.some((code) => ["QC", "CEO", "TL"].includes(code)));
  const specs = useBuyerSpecList();
  const [supplierId, setSupplierId] = React.useState("");
  const sites = useMineSites(
    forSupplier ? { organisation: supplierId, page_size: 100 } : { page_size: 100 },
  );
  const [siteId, setSiteId] = React.useState("");
  const [mineral, setMineral] = React.useState("");
  const [quantity, setQuantity] = React.useState("");
  const [grade, setGrade] = React.useState("");
  const [specId, setSpecId] = React.useState("");

  const supplierRows = suppliers.data?.results ?? [];
  const supplier = supplierRows.find((row) => row.id === supplierId);
  const simulation = isSimulation(supplier);
  const markServed = supplierRows.some((row) => row.is_simulation !== undefined);
  const siteRows =
    forSupplier && !supplierId
      ? []
      : (sites.data?.results ?? []).filter(
          (row) => !forSupplier || row.organisation === supplierId,
        );
  const codes = settings.data?.results.find((row) => row.setting_key === "mineral_codes")?.value;
  const mineralCodes = Array.isArray(codes) ? codes.map(String) : [];

  return (
    <StepDialog
      title={simulation ? "Declare a simulation batch" : "Declare a batch"}
      description="Once sent, a declaration can't be changed."
      submitLabel={simulation ? "Declare simulation batch" : "Declare batch"}
      ready={
        (!forSupplier || Boolean(supplierId)) &&
        Boolean(siteId && mineral.trim() && specId) &&
        Number(quantity) > 0
      }
      onClose={onClose}
      onSubmit={async () => {
        const batch = await declare.mutateAsync({
          mine_site_id: siteId,
          mineral_code: mineral.trim(),
          declared_quantity_kg: quantity.trim(),
          declared_grade: grade.trim(),
          buyer_spec_id: specId,
          ...(forSupplier ? { supplier_organisation_id: supplierId } : {}),
          ...(simulation ? { is_simulation: true as const } : {}),
        });
        if (simulation && !isSimulation(batch)) {
          toast.error(
            `${batch.reference} was saved without the SIMULATION mark. Don't use it. Put it on HOLD and tell the platform team.`,
            { duration: Number.POSITIVE_INFINITY },
          );
        } else {
          toast.success(
            `${batch.reference} declared.${forSupplier ? " It waits for the second approver." : ""}`,
          );
        }
        void navigate({ to: "/quality/batches/$id", params: { id: batch.id } });
      }}
    >
      {forSupplier ? (
        <div className="space-y-2">
          <SelectField
            id="batch-supplier"
            label="Supplier/Miner"
            hint="Only verified suppliers are listed. Declaring for a supplier needs the second approver."
            value={supplierId}
            onChange={(value) => {
              setSupplierId(value);
              setSiteId("");
            }}
            options={supplierRows.map((row) => ({
              value: row.id,
              label: isSimulation(row) ? `SIMULATION: ${row.name}` : row.name,
            }))}
          />
          {simulation ? (
            <p className="flex flex-wrap items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs">
              <SimulationPill /> This supplier is a simulation, so the batch and everything on it
              will be marked SIMULATION. The mark can't be removed.
            </p>
          ) : suppliers.isSuccess && !markServed ? (
            <p className="text-xs text-muted-foreground">
              This declares a real batch. Simulation batches can't be made yet, because the server
              does not mark simulation suppliers.
            </p>
          ) : null}
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="batch-site"
          label="Mine site"
          hint={
            sites.isSuccess && siteRows.length === 0 && (!forSupplier || supplierId)
              ? "No mine site is registered for this supplier."
              : undefined
          }
          value={siteId}
          onChange={setSiteId}
          options={siteRows.map((row) => ({
            value: row.id,
            label:
              row.latitude === null || row.longitude === null
                ? `${row.name} (no GPS position yet)`
                : row.name,
          }))}
        />
        <SelectField
          id="batch-spec"
          label="Buyer specification"
          value={specId}
          onChange={setSpecId}
          options={specs.map((spec) => ({
            value: spec.id,
            label: `${spec.name}, ${spec.material}`,
          }))}
        />
        {mineralCodes.length ? (
          <SelectField
            id="batch-mineral"
            label="Mineral"
            value={mineral}
            onChange={setMineral}
            options={mineralCodes.map((code) => ({ value: code, label: code }))}
          />
        ) : (
          <FormField id="batch-mineral" label="Mineral code" hint="As on the Q&C list.">
            <Input
              id="batch-mineral"
              value={mineral}
              onChange={(e) => setMineral(e.target.value)}
            />
          </FormField>
        )}
        <FormField id="batch-quantity" label="Quantity (kg)">
          <Input
            id="batch-quantity"
            inputMode="decimal"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </FormField>
        <FormField id="batch-grade" label="Declared grade (optional)">
          <Input id="batch-grade" value={grade} onChange={(e) => setGrade(e.target.value)} />
        </FormField>
      </div>
    </StepDialog>
  );
}
