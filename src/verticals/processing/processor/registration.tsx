import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, Check, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader, Panel } from "@/shared/sectors/processing/bpc";
import {
  EQUIPMENT_CATEGORIES,
  EVIDENCE_GROUPS,
  MINERALS,
  NIGERIAN_STATES,
  PROCESSING_METHODS,
  RESPONSIBLE_OFFICER_TYPES,
  allMethods,
  applicableRequirements,
  emptyApplication,
  emptyEvidence,
  emptyFacility,
  evidenceReadiness,
  now,
  rid,
  type Equipment,
  type EvidenceItem,
  type Facility,
  type OperatorApplication,
  type Services,
} from "@/shared/sectors/processing/practice/data";
import {
  usePracticeOperator,
  type PracticeOperator,
} from "@/verticals/processing/practice/operator";
import { audit, mutate, SELF_ID } from "@/shared/sectors/processing/practice/store";
import {
  CheckField,
  Loading,
  MultiChips,
  Notice,
  PracticeBanner,
  SelectField,
  StatusPill,
  TextAreaField,
  TextField,
} from "@/shared/sectors/processing/practice/ui";

const STEPS = [
  "Organization identity",
  "Authorized representative",
  "Processing services",
  "Facilities",
  "Equipment & technical",
  "Compliance requirements",
  "Evidence readiness",
  "Review & submit",
];
const LAST_STEP = STEPS.length - 1;

const ORGANIZATION_TYPES = [
  "Private limited company",
  "Public limited company",
  "Cooperative",
  "Partnership",
  "Enterprise / business name",
];
const RELATIONSHIPS = ["Director", "Company Secretary", "Senior Manager", "Authorized Agent"];
const FACILITY_TYPES = [
  "Crushing & screening plant",
  "Washing plant",
  "Concentration plant",
  "Beneficiation plant",
  "Screening yard",
  "Integrated processing plant",
];
const OPERATIONAL_DECLARATIONS = [
  "Process flow",
  "Feedstock handling",
  "Product recovery",
  "Tailings or waste management",
  "Material segregation",
  "Quality sampling points",
  "Weighing and measurement",
  "Process monitoring",
];
const DECLARATIONS = [
  ["accuracy", "The information provided is accurate and complete to the best of my knowledge."],
  ["authority", "I am authorized to submit this application on behalf of the organization."],
  [
    "notApproval",
    "I understand submission does not constitute regulatory approval or Beldium verification.",
  ],
] as const;

/** The eight-step processing operator application, held as practice data. */
export function OperatorRegistration() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  return <Registration key={ctx.app?.orgRef ?? "new"} ctx={ctx} />;
}

function Registration({ ctx }: { ctx: PracticeOperator }) {
  const { account, actor } = ctx;
  const navigate = useNavigate();
  const [app, setApp] = React.useState<OperatorApplication>(
    () => ctx.app ?? emptyApplication(account),
  );
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [saved, setSaved] = React.useState("");
  const locked = app.status !== "Draft";
  const [currentStep, setCurrent] = React.useState(locked ? LAST_STEP : app.step);

  // Drafts survive a refresh: every change is saved while in draft.
  React.useEffect(() => {
    if (locked) return;
    mutate((d) => {
      d.applications[SELF_ID] = app;
    });
  }, [app, locked]);

  const up = (patch: Partial<OperatorApplication>) => setApp((a) => ({ ...a, ...patch }));
  const org = (k: string) => (v: string) => up({ organization: { ...app.organization, [k]: v } });
  const rep = (k: string) => (v: string) =>
    up({ representative: { ...app.representative, [k]: v } });
  const svc =
    <K extends keyof Services>(k: K) =>
    (v: Services[K]) =>
      up({ services: { ...app.services, [k]: v } });

  const methods = allMethods(app);
  const reqs = applicableRequirements(methods);
  const ready = evidenceReadiness(app);

  function validate(step: number): Record<string, string> {
    const e: Record<string, string> = {};
    const need = (obj: Record<string, string>, keys: string[]) =>
      keys.forEach((k) => {
        if (!obj[k]?.trim()) e[k] = "Required.";
      });
    if (step === 0)
      need(app.organization, [
        "company",
        "cac",
        "tin",
        "address",
        "state",
        "lga",
        "email",
        "phone",
        "year",
        "type",
      ]);
    if (step === 1) {
      need(app.representative, ["name", "title", "email", "phone", "relationship"]);
      if (app.representative["signatory"] !== "yes")
        e["signatory"] = "Authorized signatory declaration is required.";
    }
    if (step === 2) {
      if (!app.services.primary) e["primary"] = "Required.";
      if (!app.services.minerals.length) e["minerals"] = "Select at least one mineral.";
      if (!app.services.capacity.trim()) e["capacity"] = "Required.";
    }
    if (step === 3) {
      if (!app.facilities.length) e["facilities"] = "Register at least one processing facility.";
      app.facilities.forEach((f, i) => {
        (["name", "address", "state", "lga", "capacity"] as const).forEach((k) => {
          if (!f[k].trim()) e[`f${i}.${k}`] = "Required.";
        });
        if (!f.methods.length) e[`f${i}.methods`] = "Declare at least one method.";
      });
    }
    if (step === 4) {
      if (!app.equipment.length) e["equipment"] = "Register at least one item of equipment.";
      app.equipment.forEach((q, i) =>
        (["facility", "category", "name", "throughput"] as const).forEach((k) => {
          if (!q[k].trim()) e[`q${i}.${k}`] = "Required.";
        }),
      );
    }
    if (step === 5)
      reqs.forEach((r) => {
        if (!app.compliance[r.id]) e[`c.${r.id}`] = "Declare applicability.";
      });
    if (step === LAST_STEP)
      DECLARATIONS.forEach(([k]) => {
        if (!app.declarations[k]) e[k] = "Required declaration.";
      });
    return e;
  }

  function go(to: number) {
    if (to > currentStep) {
      const e = validate(currentStep);
      setErrors(e);
      if (Object.keys(e).length) return;
    }
    setErrors({});
    setCurrent(to);
    if (to > app.step) up({ step: to });
    window.scrollTo({ top: 0 });
  }

  function submit() {
    const all: Record<string, string> = {};
    for (let s = 0; s <= LAST_STEP; s++) Object.assign(all, validate(s));
    if (Object.keys(all).length) {
      setErrors(all);
      return;
    }
    const year = new Date().getFullYear();
    const reference = `BPC-APP-${year}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const final: OperatorApplication = {
      ...app,
      status: "Submitted",
      reference,
      submittedAt: now(),
      step: LAST_STEP,
    };
    mutate((d) => {
      d.applications[SELF_ID] = final;
      audit(
        d,
        actor,
        "Processing Operator",
        "Application submitted",
        reference,
        `${final.organization["company"] ?? ""} entered the Compliance Review Queue. Submission is not regulatory approval.`,
      );
    });
    navigate({ to: "/processing/processor" });
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={`Organization reference ${app.orgRef}`}
        title="Processing Operator Application"
        description="Eight steps. Drafts are saved in this browser automatically. Submission does not constitute regulatory approval."
        actions={
          locked ? (
            <StatusPill status={app.status} />
          ) : (
            <Button
              variant="outline"
              onClick={() => {
                mutate((d) => {
                  d.applications[SELF_ID] = app;
                });
                setSaved(`Draft saved ${new Date().toLocaleTimeString()}`);
              }}
            >
              Save draft
            </Button>
          )
        }
      />
      <PracticeBanner />
      {saved ? (
        <p role="status" className="text-xs text-muted-foreground">
          {saved}
        </p>
      ) : null}
      {locked ? (
        <Notice>
          This application was submitted on {new Date(app.submittedAt).toLocaleString()} as{" "}
          {app.reference}. It is read-only; respond to information requests from your dashboard.
          Responses create new evidence versions.
        </Notice>
      ) : null}

      <ol className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {STEPS.map((s, i) => {
          const done = i < app.step || locked;
          return (
            <li key={s}>
              <button
                type="button"
                onClick={() => (i <= app.step || locked) && go(i)}
                className={cn(
                  "w-full rounded-xl border p-2 text-left transition-colors",
                  i === currentStep ? "border-primary bg-accent" : "border-border bg-card",
                  i > app.step && !locked && "opacity-50",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full text-[11px] font-semibold",
                    done
                      ? "bg-success text-success-foreground"
                      : i === currentStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted",
                  )}
                >
                  {done ? <Check className="size-3.5" /> : i + 1}
                </span>
                <span className="mt-1.5 hidden text-[11px] leading-tight sm:block">{s}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      <fieldset disabled={locked} className="space-y-5">
        {currentStep === 0 && (
          <Panel className="p-5">
            <h2 className="font-display text-lg font-semibold">
              Register Your Processing Organization
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TextField
                label="Registered company name"
                value={app.organization["company"]}
                onChange={org("company")}
                error={errors["company"]}
              />
              <TextField
                label="CAC registration number"
                value={app.organization["cac"]}
                onChange={org("cac")}
                error={errors["cac"]}
                placeholder="RC 1234567"
              />
              <TextField
                label="Tax Identification Number"
                value={app.organization["tin"]}
                onChange={org("tin")}
                error={errors["tin"]}
              />
              <SelectField
                label="Organization type"
                value={app.organization["type"]}
                onChange={org("type")}
                error={errors["type"]}
                options={ORGANIZATION_TYPES}
              />
              <TextField
                label="Registered address"
                value={app.organization["address"]}
                onChange={org("address")}
                error={errors["address"]}
                className="sm:col-span-2"
              />
              <SelectField
                label="State"
                value={app.organization["state"]}
                onChange={org("state")}
                error={errors["state"]}
                options={NIGERIAN_STATES}
              />
              <TextField
                label="LGA"
                value={app.organization["lga"]}
                onChange={org("lga")}
                error={errors["lga"]}
              />
              <TextField
                label="Business email"
                type="email"
                value={app.organization["email"]}
                onChange={org("email")}
                error={errors["email"]}
              />
              <TextField
                label="Business telephone"
                value={app.organization["phone"]}
                onChange={org("phone")}
                error={errors["phone"]}
              />
              <TextField
                label="Website (optional)"
                value={app.organization["website"]}
                onChange={org("website")}
              />
              <TextField
                label="Year established"
                value={app.organization["year"]}
                onChange={org("year")}
                error={errors["year"]}
              />
              <TextAreaField
                label="Organization description"
                value={app.organization["description"]}
                onChange={org("description")}
                className="sm:col-span-2"
              />
            </div>
          </Panel>
        )}

        {currentStep === 1 && (
          <Panel className="p-5">
            <h2 className="font-display text-lg font-semibold">
              Authorized Representative and Responsible Officers
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TextField
                label="Full name"
                value={app.representative["name"]}
                onChange={rep("name")}
                error={errors["name"]}
              />
              <TextField
                label="Job title"
                value={app.representative["title"]}
                onChange={rep("title")}
                error={errors["title"]}
              />
              <TextField
                label="Work email"
                value={app.representative["email"]}
                onChange={rep("email")}
                error={errors["email"]}
              />
              <TextField
                label="Phone number"
                value={app.representative["phone"]}
                onChange={rep("phone")}
                error={errors["phone"]}
              />
              <SelectField
                label="Relationship to organization"
                value={app.representative["relationship"]}
                onChange={rep("relationship")}
                error={errors["relationship"]}
                options={RELATIONSHIPS}
              />
            </div>
            <CheckField
              className="mt-4"
              checked={app.representative["signatory"] === "yes"}
              onChange={(on) => rep("signatory")(on ? "yes" : "")}
            >
              I declare I am an authorized signatory for this organization.
            </CheckField>
            {errors["signatory"] ? (
              <p role="alert" className="mt-1 text-xs text-destructive">
                {errors["signatory"]}
              </p>
            ) : null}

            <h3 className="mt-6 text-sm font-semibold">Additional responsible officers</h3>
            <div className="mt-3 space-y-3">
              {app.officers.map((o, i) => {
                const setOfficer = (k: keyof typeof o) => (v: string) =>
                  up({
                    officers: app.officers.map((x, j) => (j === i ? { ...x, [k]: v } : x)),
                  });
                return (
                  <div
                    key={i}
                    className="grid gap-3 rounded-xl border border-border p-3 sm:grid-cols-[1fr_1fr_1fr_auto]"
                  >
                    <SelectField
                      label="Role"
                      value={o.role}
                      options={RESPONSIBLE_OFFICER_TYPES}
                      onChange={setOfficer("role")}
                    />
                    <TextField label="Name" value={o.name} onChange={setOfficer("name")} />
                    <TextField label="Email" value={o.email} onChange={setOfficer("email")} />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Remove officer"
                      className="self-end"
                      onClick={() => up({ officers: app.officers.filter((_, j) => j !== i) })}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                );
              })}
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  up({ officers: [...app.officers, { role: "", name: "", email: "" }] })
                }
              >
                <Plus /> Add officer
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Your internal compliance contact is company staff, not a Beldium Processing Compliance
              Officer, and receives no independent verification privileges.
            </p>
          </Panel>
        )}

        {currentStep === 2 && (
          <Panel className="p-5">
            <h2 className="font-display text-lg font-semibold">
              Processing Services and Mineral Capabilities
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <SelectField
                label="Primary processing activity"
                value={app.services.primary}
                onChange={svc("primary")}
                error={errors["primary"]}
                options={PROCESSING_METHODS}
              />
              <TextField
                label="Declared monthly processing capacity"
                value={app.services.capacity}
                onChange={svc("capacity")}
                error={errors["capacity"]}
                placeholder="e.g. 1,200 t / month"
                hint="Declared by applicant, not independently verified."
              />
            </div>
            <div className="mt-5 space-y-5">
              <MultiChips
                label="Secondary processing activities"
                options={PROCESSING_METHODS.filter((m) => m !== app.services.primary)}
                value={app.services.secondary}
                onChange={svc("secondary")}
              />
              <MultiChips
                label="Mineral types processed"
                options={MINERALS}
                value={app.services.minerals}
                onChange={svc("minerals")}
                error={errors["minerals"]}
              />
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <TextField
                label="Feedstock categories"
                value={app.services.feedstock}
                onChange={svc("feedstock")}
              />
              <TextField
                label="Input material form"
                value={app.services.inputForm}
                onChange={svc("inputForm")}
              />
              <TextField
                label="Output product form"
                value={app.services.outputForm}
                onChange={svc("outputForm")}
              />
              <TextField
                label="Operating states"
                value={app.services.states}
                onChange={svc("states")}
              />
              <TextField
                label="Customer categories"
                value={app.services.customers}
                onChange={svc("customers")}
              />
              <SelectField
                label="Processing service model"
                value={app.services.model}
                onChange={svc("model")}
                options={["Own-material processing", "Toll processing", "Mixed"]}
              />
              <TextField
                label="Typical processing duration"
                value={app.services.duration}
                onChange={svc("duration")}
              />
            </div>
          </Panel>
        )}

        {currentStep === 3 && (
          <FacilitiesStep app={app} errors={errors} onChange={(facilities) => up({ facilities })} />
        )}

        {currentStep === 4 && (
          <EquipmentStep
            app={app}
            errors={errors}
            onEquipment={(equipment) => up({ equipment })}
            onOperational={(operational) => up({ operational })}
          />
        )}

        {currentStep === 5 && (
          <Panel className="p-5">
            <h2 className="font-display text-lg font-semibold">
              Processing Compliance Requirements
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Requirements below reflect your declared methods:{" "}
              <strong>{methods.join(", ") || "none declared"}</strong>. Not every category is a
              universal statutory requirement.
            </p>
            <div className="mt-5 space-y-5">
              {EVIDENCE_GROUPS.map((g) => {
                const items = reqs.filter((r) => r.group === g);
                if (!items.length) return null;
                return (
                  <div key={g}>
                    <h3 className="text-sm font-semibold">{g}</h3>
                    <div className="mt-2 divide-y divide-border rounded-xl border border-border">
                      {items.map((r) => (
                        <div
                          key={r.id}
                          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                        >
                          <div>
                            <p className="text-sm">{r.label}</p>
                            {r.when ? (
                              <p className="text-[11px] text-muted-foreground">
                                Triggered by: {r.when.filter((m) => methods.includes(m)).join(", ")}
                              </p>
                            ) : null}
                            {errors[`c.${r.id}`] ? (
                              <p className="text-[11px] text-destructive">{errors[`c.${r.id}`]}</p>
                            ) : null}
                          </div>
                          <div className="flex gap-2">
                            {(["Applicable", "Not applicable"] as const).map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => up({ compliance: { ...app.compliance, [r.id]: v } })}
                                className={cn(
                                  "rounded-full border px-3 py-1 text-xs",
                                  app.compliance[r.id] === v
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border",
                                )}
                              >
                                {v}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No direct government verification is performed here.
            </p>
          </Panel>
        )}

        {currentStep === 6 && <EvidenceStep app={app} onChange={(evidence) => up({ evidence })} />}

        {currentStep === LAST_STEP && (
          <ReviewStep
            app={app}
            locked={locked}
            errors={errors}
            onEdit={setCurrent}
            onDeclare={(k, v) => up({ declarations: { ...app.declarations, [k]: v } })}
          />
        )}
      </fieldset>

      <div className="flex flex-wrap justify-between gap-3">
        <Button variant="outline" disabled={currentStep === 0} onClick={() => go(currentStep - 1)}>
          Back
        </Button>
        {locked ? (
          <Button asChild>
            <Link to="/processing/processor">Go to dashboard</Link>
          </Button>
        ) : currentStep < LAST_STEP ? (
          <Button onClick={() => go(currentStep + 1)}>Continue</Button>
        ) : (
          <Button onClick={submit}>Submit application</Button>
        )}
      </div>
    </div>
  );
}

function FacilitiesStep({
  app,
  errors,
  onChange,
}: {
  app: OperatorApplication;
  errors: Record<string, string>;
  onChange: (facilities: Facility[]) => void;
}) {
  return (
    <div className="space-y-4">
      {errors["facilities"] ? (
        <p role="alert" className="text-sm text-destructive">
          {errors["facilities"]}
        </p>
      ) : null}
      {app.facilities.map((f, i) => {
        const set =
          <K extends keyof Facility>(k: K) =>
          (v: Facility[K]) =>
            onChange(app.facilities.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
        const er = (k: string) => errors[`f${i}.${k}`];
        return (
          <Panel key={f.ref} className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                Facility {i + 1} ·{" "}
                <span className="font-mono text-xs text-muted-foreground">{f.ref}</span>
              </h2>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove facility"
                onClick={() => onChange(app.facilities.filter((_, j) => j !== i))}
              >
                <Trash2 />
              </Button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TextField
                label="Facility name"
                value={f.name}
                onChange={set("name")}
                error={er("name")}
              />
              <SelectField
                label="Facility type"
                value={f.type}
                onChange={set("type")}
                options={FACILITY_TYPES}
              />
              <TextField
                label="Physical address"
                value={f.address}
                onChange={set("address")}
                error={er("address")}
                className="sm:col-span-2"
              />
              <SelectField
                label="State"
                value={f.state}
                onChange={set("state")}
                options={NIGERIAN_STATES}
                error={er("state")}
              />
              <TextField label="LGA" value={f.lga} onChange={set("lga")} error={er("lga")} />
              <SelectField
                label="Ownership or lease"
                value={f.tenure}
                onChange={set("tenure")}
                options={["Owned", "Leased", "Shared / toll site"]}
              />
              <SelectField
                label="Operating status"
                value={f.status}
                onChange={set("status")}
                options={["Operational", "Commissioning", "Under construction", "Suspended"]}
              />
              <TextField
                label="Declared capacity"
                value={f.capacity}
                onChange={set("capacity")}
                error={er("capacity")}
              />
              <SelectField
                label="Capacity unit"
                value={f.unit}
                onChange={set("unit")}
                options={["tonnes / month", "tonnes / day", "tonnes / hour"]}
              />
              <TextField label="Operating hours" value={f.hours} onChange={set("hours")} />
              <TextField label="Plant manager" value={f.manager} onChange={set("manager")} />
              <TextField label="Site contact" value={f.contact} onChange={set("contact")} />
            </div>
            <div className="mt-4 space-y-4">
              <MultiChips
                label="Supported minerals"
                options={app.services.minerals.length ? app.services.minerals : MINERALS}
                value={f.minerals}
                onChange={set("minerals")}
              />
              <MultiChips
                label="Declared processing methods at this facility"
                options={PROCESSING_METHODS}
                value={f.methods}
                onChange={set("methods")}
                error={er("methods")}
              />
            </div>
          </Panel>
        );
      })}
      <Button
        type="button"
        variant="outline"
        onClick={() => onChange([...app.facilities, emptyFacility()])}
      >
        <Plus /> Register a processing facility
      </Button>
      <p className="text-xs text-muted-foreground">
        Each plant has its own compliance record. Organization verification does not verify every
        plant.
      </p>
    </div>
  );
}

function EquipmentStep({
  app,
  errors,
  onEquipment,
  onOperational,
}: {
  app: OperatorApplication;
  errors: Record<string, string>;
  onEquipment: (equipment: Equipment[]) => void;
  onOperational: (operational: Record<string, string>) => void;
}) {
  const facilityOptions = app.facilities.map((f) => ({ value: f.ref, label: f.name || f.ref }));
  return (
    <div className="space-y-4">
      {errors["equipment"] ? (
        <p role="alert" className="text-sm text-destructive">
          {errors["equipment"]}
        </p>
      ) : null}
      {app.equipment.map((q, i) => {
        const set =
          <K extends keyof Equipment>(k: K) =>
          (v: Equipment[K]) =>
            onEquipment(app.equipment.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
        const er = (k: string) => errors[`q${i}.${k}`];
        return (
          <Panel key={q.id} className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Equipment {i + 1}</h2>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove equipment"
                onClick={() => onEquipment(app.equipment.filter((_, j) => j !== i))}
              >
                <Trash2 />
              </Button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <SelectField
                label="Facility"
                value={q.facility}
                onChange={set("facility")}
                options={facilityOptions}
                error={er("facility")}
              />
              <SelectField
                label="Equipment category"
                value={q.category}
                onChange={set("category")}
                options={EQUIPMENT_CATEGORIES}
                error={er("category")}
              />
              <TextField
                label="Equipment name"
                value={q.name}
                onChange={set("name")}
                error={er("name")}
              />
              <TextField
                label="Manufacturer"
                value={q.manufacturer}
                onChange={set("manufacturer")}
              />
              <TextField label="Model" value={q.model} onChange={set("model")} />
              <TextField
                label="Declared throughput"
                value={q.throughput}
                onChange={set("throughput")}
                error={er("throughput")}
              />
              <SelectField
                label="Throughput unit"
                value={q.unit}
                onChange={set("unit")}
                options={["t/h", "t/day", "m³/h", "t"]}
              />
              <SelectField
                label="Operating condition"
                value={q.condition}
                onChange={set("condition")}
                options={["Good", "Fair", "Requires repair", "Out of service"]}
              />
              <SelectField
                label="Availability"
                value={q.available}
                onChange={set("available")}
                options={["Available", "Under maintenance", "Not available"]}
              />
              <TextField
                label="Maintenance arrangements"
                value={q.maintenance}
                onChange={set("maintenance")}
                className="sm:col-span-3"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-5">
              <CheckField checked={q.inspected} onChange={set("inspected")}>
                Inspection declared
              </CheckField>
              <CheckField checked={q.calibrated} onChange={set("calibrated")}>
                Calibration declared (where applicable)
              </CheckField>
            </div>
          </Panel>
        );
      })}
      <Button
        type="button"
        variant="outline"
        disabled={!app.facilities.length}
        onClick={() =>
          onEquipment([
            ...app.equipment,
            {
              id: rid("EQ"),
              facility: app.facilities[0]?.ref ?? "",
              category: "",
              name: "",
              manufacturer: "",
              model: "",
              throughput: "",
              unit: "t/h",
              condition: "",
              maintenance: "",
              inspected: false,
              calibrated: false,
              available: "Available",
            },
          ])
        }
      >
        <Plus /> Add equipment
      </Button>
      <Panel className="p-5">
        <h3 className="font-semibold">Operational declarations</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {OPERATIONAL_DECLARATIONS.map((k) => (
            <TextField
              key={k}
              label={k}
              value={app.operational[k]}
              onChange={(v) => onOperational({ ...app.operational, [k]: v })}
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Declared technical capacity is distinct from independently verified capacity. Do not state
          recovery rates you cannot evidence.
        </p>
      </Panel>
    </div>
  );
}

function EvidenceStep({
  app,
  onChange,
}: {
  app: OperatorApplication;
  onChange: (evidence: Record<string, EvidenceItem>) => void;
}) {
  const reqs = applicableRequirements(allMethods(app));
  const ready = evidenceReadiness(app);
  const facilityOptions = app.facilities.map((f) => ({ value: f.ref, label: f.name || f.ref }));
  return (
    <div className="space-y-4">
      <Panel className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold">
              Prepare Your Processing Compliance Evidence
            </h2>
            <p className="text-sm text-muted-foreground">
              Applicant Evidence Readiness, not Verified Compliance.
            </p>
          </div>
          <p className="text-2xl font-semibold">{ready.pct}%</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-success" style={{ width: `${ready.pct}%` }} />
        </div>
      </Panel>
      {EVIDENCE_GROUPS.map((g) => {
        const items = reqs.filter(
          (r) => r.group === g && app.compliance[r.id] !== "Not applicable",
        );
        if (!items.length) return null;
        return (
          <Panel key={g} className="p-5">
            <h3 className="font-semibold">{g}</h3>
            <div className="mt-3 space-y-4">
              {items.map((r) => {
                const ev = app.evidence[r.id] ?? emptyEvidence();
                const set =
                  <K extends keyof EvidenceItem>(k: K) =>
                  (v: EvidenceItem[K]) =>
                    onChange({ ...app.evidence, [r.id]: { ...ev, [k]: v } });
                return (
                  <div key={r.id} className="rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">{r.label}</p>
                      {ev.complete ? (
                        <StatusPill status="Applicant marked complete" />
                      ) : (
                        <span className="flex items-center gap-1 text-[11px] text-warning-foreground">
                          <AlertCircle className="size-3.5" />
                          Missing
                        </span>
                      )}
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <TextField
                        label="Document reference"
                        value={ev.reference}
                        onChange={set("reference")}
                      />
                      <TextField
                        label="Issuing authority"
                        value={ev.authority || r.authority}
                        onChange={set("authority")}
                      />
                      <TextField
                        label="File name"
                        value={ev.filename}
                        onChange={set("filename")}
                        placeholder="e.g. cac-certificate.pdf"
                        hint="Name only. No file is uploaded until the API takes uploads."
                      />
                      <TextField
                        label="Issue date"
                        type="date"
                        value={ev.issue}
                        onChange={set("issue")}
                      />
                      <TextField
                        label="Expiry date (if any)"
                        type="date"
                        value={ev.expiry}
                        onChange={set("expiry")}
                      />
                      {r.perFacility ? (
                        <SelectField
                          label="Facility"
                          value={ev.facility}
                          onChange={set("facility")}
                          options={facilityOptions}
                          placeholder="Organization-wide"
                        />
                      ) : null}
                    </div>
                    <CheckField className="mt-3" checked={ev.complete} onChange={set("complete")}>
                      Mark evidence ready (no file is uploaded)
                    </CheckField>
                  </div>
                );
              })}
            </div>
          </Panel>
        );
      })}
    </div>
  );
}

function ReviewStep({
  app,
  locked,
  errors,
  onEdit,
  onDeclare,
}: {
  app: OperatorApplication;
  locked: boolean;
  errors: Record<string, string>;
  onEdit: (step: number) => void;
  onDeclare: (key: string, value: boolean) => void;
}) {
  const reqs = applicableRequirements(allMethods(app));
  const ready = evidenceReadiness(app);
  const o = app.organization;
  const sections: { title: string; step: number; rows: [string, string | undefined][] }[] = [
    {
      title: "Organization details",
      step: 0,
      rows: [
        ["Company", o["company"]],
        ["CAC", o["cac"]],
        ["TIN", o["tin"]],
        ["State / LGA", `${o["state"] ?? ""} / ${o["lga"] ?? ""}`],
      ],
    },
    {
      title: "Authorized representative",
      step: 1,
      rows: [
        ["Name", app.representative["name"]],
        ["Title", app.representative["title"]],
        ["Officers", app.officers.map((x) => `${x.role}: ${x.name}`).join("; ") || "—"],
      ],
    },
    {
      title: "Processing services",
      step: 2,
      rows: [
        ["Primary", app.services.primary],
        ["Secondary", app.services.secondary.join(", ")],
        ["Minerals", app.services.minerals.join(", ")],
        ["Declared capacity", app.services.capacity],
      ],
    },
    {
      title: "Registered facilities",
      step: 3,
      rows: app.facilities.map((f) => [
        f.name || f.ref,
        `${f.state} · ${f.methods.join(", ")} · ${f.capacity} ${f.unit} (declared)`,
      ]),
    },
    {
      title: "Equipment",
      step: 4,
      rows: app.equipment.map((q) => [
        q.name,
        `${q.category} · ${q.throughput} ${q.unit} declared · ${q.condition}`,
      ]),
    },
    {
      title: "Regulatory, environmental & safety declarations",
      step: 5,
      rows: [
        [
          "Applicable requirements",
          String(reqs.filter((r) => app.compliance[r.id] === "Applicable").length),
        ],
        [
          "Declared not applicable",
          String(reqs.filter((r) => app.compliance[r.id] === "Not applicable").length),
        ],
      ],
    },
    {
      title: "Evidence checklist",
      step: 6,
      rows: [["Applicant evidence readiness", `${ready.done} / ${ready.total} (${ready.pct}%)`]],
    },
  ];
  return (
    <div className="space-y-4">
      {sections.map((sec) => (
        <Panel key={sec.title} className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{sec.title}</h3>
            {!locked ? (
              <Button type="button" variant="link" size="sm" onClick={() => onEdit(sec.step)}>
                Edit
              </Button>
            ) : null}
          </div>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {sec.rows.map(([k, v], i) => (
              <div key={i}>
                <dt className="text-[11px] text-muted-foreground">{k}</dt>
                <dd>{v || <span className="text-warning-foreground">Missing</span>}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      ))}
      <Panel className="p-5">
        <h3 className="font-semibold">Declarations</h3>
        {DECLARATIONS.map(([k, label]) => (
          <div key={k}>
            <CheckField
              className="mt-3"
              checked={Boolean(app.declarations[k])}
              onChange={(v) => onDeclare(k, v)}
            >
              {label}
            </CheckField>
            {errors[k] ? (
              <p role="alert" className="ml-6 text-xs text-destructive">
                {errors[k]}
              </p>
            ) : null}
          </div>
        ))}
      </Panel>
      {Object.keys(errors).length ? (
        <p role="alert" className="text-sm text-destructive">
          Some required information is missing. Use the step indicator to complete highlighted
          sections.
        </p>
      ) : null}
    </div>
  );
}
