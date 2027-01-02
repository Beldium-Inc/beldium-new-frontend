import { Loader2, Plus, Trash2 } from "lucide-react";
import { SectionCard } from "@/components/onboarding/fields";
import {
  ChipsInput,
  ChoiceInput,
  InputError,
  TextInput,
} from "@/components/onboarding/operator-inputs";
import { DOCUMENT_ACCEPT, DOCUMENT_HINT } from "@/components/onboarding/quality-parts";
import { InfoRow } from "@/components/onboarding/ui";
import { Button } from "@/components/ui/button";
import {
  CAPACITY_UNITS,
  EQUIPMENT_TYPES,
  FACILITY_TYPES,
  PROCESSING_MINERALS,
  SAMPLE_CUSTODY,
  STATE_OPTIONS,
  STEP_FIELDS,
  STEP_TITLES,
  STORAGE_CONDITIONS,
  groupLabel,
  methodLabel,
  type Option,
  type StepField,
  type StepNumber,
} from "@/lib/onboarding/operator-fields";
import {
  APPLICABILITY_STATUSES,
  EVIDENCE_TYPES,
  READINESS_STATUSES,
  asksEvidenceType,
  checkCategories,
  declaredMethods,
  documentFor,
  emptyEquipment,
  emptyFacility,
  evidenceFor,
  evidenceLines,
  evidenceStatuses,
  fieldsFor,
  isConfirmed,
  type CheckRow,
  type Context,
  type EquipmentRow,
  type EvidenceLine,
  type EvidenceRow,
  type FacilityRow,
  type ReadinessCategory,
  type StepDocument,
} from "@/lib/onboarding/operator-steps";
import { cn } from "@/lib/utils";

// The steps of the eight step application that are more than plain questions:
// facilities, equipment, the document lines, and the review before submitting.

type Errors = Record<string, string>;

const warehouseMinerals = (): Option[] => {
  const field = STEP_FIELDS.warehousing[3]?.find((f) => f.key === "minerals");
  return field && "options" in field ? field.options : [];
};

const replace = <T,>(list: T[], index: number, patch: Partial<T>): T[] =>
  list.map((row, i) => (i === index ? { ...row, ...patch } : row));

/** "In preparation", "lines grouped under Governance", and so on, in the API's own order. */
function byGroup<T>(items: T[], groupOf: (item: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(groupOf(item), [...(groups.get(groupOf(item)) ?? []), item]);
  return [...groups];
}

export function FacilitiesStep({
  context,
  errors,
  onChange,
}: {
  context: Context;
  errors: Errors;
  onChange: (facilities: FacilityRow[]) => void;
}) {
  const sector = context.sector === "warehousing" ? "warehousing" : "processing";
  const rows = context.forms[4].facilities;
  const methods = declaredMethods(context.forms).map((value) => ({
    value,
    label: methodLabel(value),
  }));
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Add every {sector === "warehousing" ? "warehouse or yard" : "plant"} you want Beldium to
        review. Some documents are asked for once for each one.
      </p>
      {rows.map((row, i) => {
        const set = (patch: Partial<FacilityRow>) => onChange(replace(rows, i, patch));
        const at = (key: string) => errors[`facilities.${i}.${key}`];
        return (
          <SectionCard
            key={row.id || `new-${i}`}
            title={row.name.trim() || `Facility ${i + 1}`}
            action={
              <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-label={`Remove ${row.name.trim() || `facility ${i + 1}`}`}
                onClick={() => onChange(rows.filter((_, j) => j !== i))}
              >
                <Trash2 className="size-4" /> Remove
              </Button>
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Facility name"
                value={row.name}
                error={at("name")}
                onChange={(name) => set({ name })}
              />
              <ChoiceInput
                label="Facility type"
                options={FACILITY_TYPES[sector]}
                value={row.facilityType}
                error={at("facilityType")}
                onChange={(facilityType) => set({ facilityType })}
              />
              <div className="sm:col-span-2">
                <TextInput
                  label="Address"
                  value={row.address}
                  error={at("address")}
                  onChange={(address) => set({ address })}
                />
              </div>
              <ChoiceInput
                label="State"
                options={STATE_OPTIONS}
                value={row.state}
                error={at("state")}
                onChange={(state) => set({ state })}
              />
              <TextInput
                label="Local government area"
                value={row.lga}
                error={at("lga")}
                onChange={(lga) => set({ lga })}
              />
              <TextInput
                label={sector === "processing" ? "Monthly capacity" : "Storage capacity"}
                kind="number"
                value={row.capacity}
                error={at("capacity")}
                onChange={(capacity) => set({ capacity })}
              />
              <ChoiceInput
                label="Capacity unit"
                options={CAPACITY_UNITS[sector]}
                value={row.capacityUnit}
                error={at("capacityUnit")}
                onChange={(capacityUnit) => set({ capacityUnit })}
              />
              <ChoiceInput
                label="Storage condition"
                options={STORAGE_CONDITIONS}
                value={row.storageCondition}
                error={at("storageCondition")}
                onChange={(storageCondition) => set({ storageCondition })}
              />
              {sector === "warehousing" && isConfirmed(context.catalogue) && (
                <ChoiceInput
                  label="Samples kept at this warehouse"
                  options={SAMPLE_CUSTODY}
                  value={row.sampleCustody}
                  error={at("sampleCustody")}
                  onChange={(sampleCustody) => set({ sampleCustody })}
                />
              )}
              <div className="sm:col-span-2">
                <ChipsInput
                  label="Minerals handled here"
                  options={sector === "processing" ? PROCESSING_MINERALS : warehouseMinerals()}
                  value={row.minerals}
                  error={at("minerals")}
                  onChange={(minerals) => set({ minerals })}
                />
              </div>
              {sector === "processing" && (
                <div className="sm:col-span-2">
                  <ChipsInput
                    label="Methods used here"
                    hint={
                      methods.length
                        ? "These are the methods you chose in step 3."
                        : "Choose your methods in step 3 first."
                    }
                    options={methods}
                    value={row.methods.filter((m) => methods.some((o) => o.value === m))}
                    error={at("methods")}
                    onChange={(picked) => set({ methods: picked })}
                  />
                </div>
              )}
            </div>
            <InputError error={errors[`facilities.${i}`]} />
          </SectionCard>
        );
      })}
      <Button
        type="button"
        variant="outline"
        onClick={() => onChange([...rows, emptyFacility(context.sector)])}
      >
        <Plus className="size-4" /> Add {rows.length ? "another" : "a"} facility
      </Button>
      <InputError error={errors["facilities"]} />
    </div>
  );
}

export function EquipmentList({
  context,
  errors,
  onChange,
}: {
  context: Context;
  errors: Errors;
  onChange: (equipment: EquipmentRow[]) => void;
}) {
  const sector = context.sector === "warehousing" ? "warehousing" : "processing";
  const list = sector === "processing" ? "equipment" : "handlingEquipment";
  const rows = context.forms[5].equipment;
  const facilities = context.forms[4].facilities
    .filter((f) => f.id)
    .map((f) => ({ value: f.id, label: f.name }));
  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-base font-semibold">
          {sector === "processing" ? "Equipment" : "Handling equipment"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          List the main machines and the facility each one is at.
        </p>
      </div>
      {rows.map((row, i) => {
        const set = (patch: Partial<EquipmentRow>) => onChange(replace(rows, i, patch));
        const at = (key: string) => errors[`${list}.${i}.${key}`];
        // A facility removed on step 4 leaves its equipment without a place.
        const placed = facilities.some((f) => f.value === row.facilityId);
        return (
          <SectionCard
            key={row.id || `new-${i}`}
            title={row.name.trim() || `Equipment ${i + 1}`}
            action={
              <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-label={`Remove ${row.name.trim() || `equipment ${i + 1}`}`}
                onClick={() => onChange(rows.filter((_, j) => j !== i))}
              >
                <Trash2 className="size-4" /> Remove
              </Button>
            }
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <TextInput
                label="Name"
                value={row.name}
                error={at("name")}
                onChange={(name) => set({ name })}
              />
              <ChoiceInput
                label="Type"
                options={EQUIPMENT_TYPES[sector]}
                value={row.equipmentType}
                error={at("equipmentType")}
                onChange={(equipmentType) => set({ equipmentType })}
              />
              <ChoiceInput
                label="Facility"
                options={facilities}
                value={placed ? row.facilityId : ""}
                error={at("facilityId")}
                onChange={(facilityId) => set({ facilityId })}
              />
              <TextInput
                label="Quantity"
                kind="year"
                value={row.quantity}
                error={at("quantity")}
                onChange={(quantity) => set({ quantity })}
              />
              <TextInput
                label="Manufacturer (optional)"
                value={row.manufacturer}
                onChange={(manufacturer) => set({ manufacturer })}
              />
              <TextInput
                label="Model (optional)"
                value={row.model}
                onChange={(model) => set({ model })}
              />
              <TextInput
                label="Serial number (optional)"
                value={row.serialNumber}
                onChange={(serialNumber) => set({ serialNumber })}
              />
            </div>
          </SectionCard>
        );
      })}
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          onChange([...rows, emptyEquipment(facilities.length === 1 ? facilities[0]!.value : "")])
        }
      >
        <Plus className="size-4" /> Add equipment
      </Button>
      <InputError error={errors[list]} />
    </div>
  );
}

/** Step 6 for exporters (how ready each line is) and processors (whether it applies). */
export function ChecksStep({
  context,
  errors,
  onChange,
}: {
  context: Context;
  errors: Errors;
  onChange: (checks: CheckRow[]) => void;
}) {
  const exporter = context.sector === "export";
  const list = exporter ? "regulatoryReadiness" : "applicability";
  const categories = checkCategories(context);
  const rows = context.forms[6].checks;
  const methods = declaredMethods(context.forms);
  const set = (category: string, patch: Partial<CheckRow>) => {
    const row = rows.find((r) => r.category === category);
    onChange(
      row
        ? rows.map((r) => (r === row ? { ...r, ...patch } : r))
        : [...rows, { category, status: "", explanation: "", ...patch }],
    );
  };
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        {exporter
          ? "Say how ready you are on each line. You upload the documents in the next step."
          : "These lines depend on the methods you chose. Say whether each one applies to you."}
      </p>
      {!categories.length && (
        <p className="rounded-[14px] border border-border px-4 py-3 text-sm">
          None of your methods brings in an extra requirement.
        </p>
      )}
      {byGroup(categories, (c) => c.group).map(([group, items]) => (
        <SectionCard key={group} title={groupLabel(group)}>
          <div className="divide-y divide-border">
            {items.map((category) => {
              const i = categories.indexOf(category);
              const row = rows.find((r) => r.category === category.key);
              const because = category.methods.filter((m) => methods.includes(m)).map(methodLabel);
              return (
                <div key={category.key} className="space-y-3 py-3 first:pt-0 last:pb-0">
                  <div className="grid items-start gap-3 sm:grid-cols-[1fr_14rem]">
                    <div>
                      <p className="text-sm font-medium">{lineLabel(category)}</p>
                      {because.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          Asked because of: {because.join(", ")}
                        </p>
                      )}
                    </div>
                    <ChoiceInput
                      hideLabel
                      label={category.label}
                      options={exporter ? READINESS_STATUSES : APPLICABILITY_STATUSES}
                      value={row?.status ?? ""}
                      error={errors[`${list}.${i}.status`]}
                      onChange={(status) => set(category.key, { status })}
                    />
                  </div>
                  {row?.status === "not_applicable" && (
                    <TextInput
                      label="Why it does not apply"
                      value={row.explanation}
                      error={errors[`${list}.${i}.explanation`]}
                      onChange={(explanation) => set(category.key, { explanation })}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </SectionCard>
      ))}
      <InputError error={errors[list]} />
    </div>
  );
}

const lineLabel = (category: ReadinessCategory) =>
  category.number ? `${category.number}. ${category.label}` : category.label;

export function EvidenceStep({
  context,
  documents,
  errors,
  uploading,
  onChange,
  onUpload,
}: {
  context: Context;
  documents: StepDocument[];
  errors: Errors;
  /** The line whose file is on its way, if any. */
  uploading: string | null;
  onChange: (line: EvidenceLine, patch: Partial<EvidenceRow>) => void;
  onUpload: (line: EvidenceLine, file: File) => void;
}) {
  const { sector, catalogue } = context;
  const lines = evidenceLines(context);
  const attached = lines.filter((line) => documentFor(documents, line)).length;
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        {attached} of {lines.length} documents uploaded. {DOCUMENT_HINT}. A document that isn't
        ready yet can be marked as in preparation.
      </p>
      {byGroup(lines, (line) => line.category.group).map(([group, items]) => (
        <SectionCard key={group} title={groupLabel(group)}>
          <div className="divide-y divide-border">
            {items.map((line) => {
              const i = lines.indexOf(line);
              const at = (key: string) => errors[`readiness.${i}.${key}`];
              const row = evidenceFor(context, line);
              const document = documentFor(documents, line);
              const busy = uploading === line.id;
              const ruledOut = row.status === "not_applicable";
              return (
                <div key={line.id} className="space-y-3 py-4 first:pt-0 last:pb-0">
                  <div className="grid items-start gap-3 sm:grid-cols-[1fr_14rem]">
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{lineLabel(line.category)}</p>
                      {line.place && (
                        <p className="text-xs text-muted-foreground">For {line.place}</p>
                      )}
                      <p className="mt-1 text-xs break-words text-muted-foreground">
                        {document ? `Uploaded: ${document.file_name}` : "No document uploaded yet"}
                      </p>
                    </div>
                    {ruledOut && sector !== "warehousing" ? (
                      <p className="text-xs text-muted-foreground">
                        Not applicable, as you said in step 6.
                      </p>
                    ) : (
                      <ChoiceInput
                        hideLabel
                        label={`${line.category.label}${line.place ? `, ${line.place}` : ""}`}
                        options={evidenceStatuses(sector)}
                        value={row.status}
                        error={at("status") ?? at("facilityId") ?? at("category")}
                        onChange={(status) => onChange(line, { status })}
                      />
                    )}
                  </div>
                  {!ruledOut && (
                    <div className="grid items-end gap-3 sm:grid-cols-2">
                      {asksEvidenceType(catalogue, line.category.key) && (
                        <ChoiceInput
                          label="Which document is it?"
                          options={EVIDENCE_TYPES}
                          value={row.evidenceType}
                          error={at("evidenceType")}
                          onChange={(evidenceType) => onChange(line, { evidenceType })}
                        />
                      )}
                      <TextInput
                        label={
                          sector === "warehousing" && row.status === "available"
                            ? "Document reference"
                            : "Document reference (optional)"
                        }
                        value={row.reference}
                        error={at("reference")}
                        onChange={(reference) => onChange(line, { reference })}
                      />
                      <div className="space-y-1.5">
                        <label
                          className={cn(
                            "inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-muted",
                            "focus-within:ring-2 focus-within:ring-ring",
                            uploading && "pointer-events-none opacity-50",
                          )}
                        >
                          {busy && <Loader2 className="size-4 animate-spin" />}
                          {busy
                            ? "Uploading"
                            : document
                              ? "Replace the document"
                              : "Upload the document"}
                          <input
                            type="file"
                            className="sr-only"
                            accept={DOCUMENT_ACCEPT}
                            disabled={uploading !== null}
                            aria-label={`Upload ${line.category.label}${line.place ? ` for ${line.place}` : ""}`}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              // Picking the same file again after a failure must count as a new pick.
                              e.target.value = "";
                              if (file) onUpload(line, file);
                            }}
                          />
                        </label>
                        <InputError error={at("file")} />
                      </div>
                    </div>
                  )}
                  {ruledOut && sector === "warehousing" && (
                    <TextInput
                      label="Why it does not apply"
                      value={row.explanation}
                      error={at("explanation") ?? at("basis")}
                      onChange={(explanation) => onChange(line, { explanation })}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </SectionCard>
      ))}
      <InputError error={errors["readiness"]} />
    </div>
  );
}

function shown(field: StepField, value: unknown): string {
  const labelOf = (v: string) =>
    ("options" in field && field.options.find((o) => o.value === v)?.label) || v;
  if (Array.isArray(value)) return value.map((v) => labelOf(String(v))).join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return value === null || value === undefined ? "" : labelOf(String(value));
}

/** Everything given so far, with a way back to each step. */
export function ReviewSections({
  context,
  documents,
  gaps,
  canEdit,
  onEdit,
}: {
  context: Context;
  documents: StepDocument[];
  /** How many answers each step still misses. */
  gaps: (step: StepNumber) => number;
  canEdit: (step: StepNumber) => boolean;
  onEdit: (step: StepNumber) => void;
}) {
  const { sector, forms } = context;
  const titles = STEP_TITLES[sector];
  const methods = declaredMethods(forms);
  const lines = evidenceLines(context).map((line) => evidenceFor(context, line).status);
  const asked = new Set(checkCategories(context).map((c) => c.key));
  const checks = forms[6].checks.filter((c) => asked.has(c.category)).map((c) => c.status);
  const count = (statuses: string[]) =>
    READINESS_STATUSES.map((s) => [s.label, statuses.filter((v) => v === s.value).length] as const)
      .filter(([, n]) => n)
      .map(([label, n]) => `${label}: ${n}`)
      .join(", ");
  return (
    <div className="space-y-4">
      {([1, 2, 3, 4, 5, 6, 7] as StepNumber[]).map((n) => {
        const missing = gaps(n);
        return (
          <SectionCard
            key={n}
            title={`${n}. ${titles[n]}`}
            action={
              <span className="flex items-center gap-2">
                {missing > 0 && (
                  <span className="text-xs font-medium text-destructive">
                    {missing} still missing
                  </span>
                )}
                <Button type="button" size="sm" variant="ghost" onClick={() => onEdit(n)}>
                  {canEdit(n) ? "Edit" : "View"}
                </Button>
              </span>
            }
          >
            <div className="space-y-1">
              {n === 3 && sector === "processing" && (
                <>
                  <InfoRow
                    label="Main method"
                    value={methodLabel(String(forms[3].values["primaryMethod"] ?? ""))}
                  />
                  <InfoRow label="All methods" value={methods.map(methodLabel).join(", ")} />
                </>
              )}
              {n === 4 &&
                forms[4].facilities.map((f, i) => (
                  <InfoRow
                    key={f.id || i}
                    label={f.name || `Facility ${i + 1}`}
                    value={[f.lga, f.state].filter(Boolean).join(", ")}
                  />
                ))}
              {n === 5 && sector !== "export" && (
                <InfoRow
                  label="Equipment listed"
                  value={forms[5].equipment.map((e) => e.name).join(", ")}
                />
              )}
              {n === 6 && sector !== "warehousing" && (
                <InfoRow
                  label={`${asked.size} lines`}
                  value={
                    sector === "export"
                      ? count(checks)
                      : `${checks.filter((status) => status === "applicable").length} apply`
                  }
                />
              )}
              {n === 7 && (
                <>
                  <InfoRow
                    label="Documents uploaded"
                    value={`${evidenceLines(context).filter((l) => documentFor(documents, l)).length} of ${lines.length}`}
                  />
                  <InfoRow label="Your answers" value={count(lines)} />
                </>
              )}
              {fieldsFor(context, n).map((field) => (
                <InfoRow
                  key={field.key}
                  label={field.label}
                  value={shown(field, forms[n].values[field.key])}
                />
              ))}
            </div>
          </SectionCard>
        );
      })}
    </div>
  );
}
