import { SITES } from "@/lib/deployment/map";
import * as React from "react";
import { ArrowLeft, ArrowRight, Check, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Panel } from "@/shared/sectors/warehousing/compliance-ui";
import {
  EVIDENCE_FIELDS,
  EVIDENCE_STEP,
  EXAMPLE_VALUES,
  FACILITIES_STEP,
  FACILITY_DEFAULTS,
  FACILITY_FIELDS,
  OPERATOR_FIELDS,
  OPERATOR_STEPS,
  emptyApplication,
  facilityName,
  labelFor,
  missingFields,
  rid,
  stepGaps,
  submissionGaps,
  withEvidenceLines,
  type Application,
  type Evidence,
  type Facility,
  type Values,
} from "@/shared/sectors/warehousing/practice/data";
import {
  saveOwnApplication,
  submitOwnApplication,
} from "@/shared/sectors/warehousing/practice/store";
import {
  Detail,
  ErrorList,
  FormFields,
  PracticeBanner,
} from "@/shared/sectors/warehousing/practice/ui";

const SUBMIT_DECLARATIONS = ["accuracy", "authority", "notApproval"];

/** Pick only the string fields of an evidence line, for the form. */
function evidenceValues(e: Evidence): Values {
  return Object.fromEntries(
    Object.entries(e).filter(([, v]) => typeof v === "string") as [string, string][],
  );
}

/**
 * The eight-step warehouse operator application: organization identity,
 * authorized representatives, storage services, facilities, infrastructure,
 * compliance declarations, evidence readiness, then review and submit. Saved
 * on every change. Declarations and evidence readiness are not verification.
 */
export function OperatorApplicationWizard({
  existing,
  actor,
  company,
  email,
  onSubmitted,
}: {
  existing: Application | undefined;
  actor: string;
  company: string;
  email: string;
  onSubmitted: () => void;
}) {
  const app = React.useMemo<Application>(() => {
    if (existing) return existing;
    const fresh = emptyApplication("self", rid("BWC-ORG"));
    fresh.values = {
      company,
      businessEmail: email,
      representative: actor,
      representativeEmail: email,
    };
    return fresh;
  }, [existing, actor, company, email]);

  const [errors, setErrors] = React.useState<string[]>([]);
  const [facilityValues, setFacilityValues] = React.useState<Values>(FACILITY_DEFAULTS);
  const [editingFacility, setEditingFacility] = React.useState<string | null>(null);
  const [facilityDirty, setFacilityDirty] = React.useState(false);

  const step = app.step;
  const fields = OPERATOR_FIELDS[step] ?? [];
  const last = step === OPERATOR_STEPS.length - 1;

  const save = (next: Application) => saveOwnApplication(next);
  const setValue = (key: string, value: string) =>
    save({ ...app, values: { ...app.values, [key]: value } });
  const goTo = (i: number) => {
    save(withEvidenceLines({ ...app, step: i }));
    setErrors([]);
  };

  function next() {
    const gaps = stepGaps(app, step, facilityDirty);
    if (gaps.length) return setErrors(gaps);
    setErrors([]);
    if (!last) return save(withEvidenceLines({ ...app, step: step + 1 }));
    const all = submissionGaps(app);
    if (all.length) return setErrors(all);
    try {
      const id = submitOwnApplication(app, actor);
      toast.success(`Application ${id} submitted`);
      onSubmitted();
    } catch (e) {
      setErrors([e instanceof Error ? e.message : "Unable to submit"]);
    }
  }

  function saveFacility() {
    const gaps = missingFields(FACILITY_FIELDS, facilityValues);
    if (Number(facilityValues["capacity"]) <= 0) gaps.push("Capacity must be greater than zero");
    if (gaps.length) return setErrors(gaps);
    const facility: Facility = {
      id: editingFacility ?? rid("BWC-FAC"),
      values: { ...facilityValues },
    };
    const facilities = editingFacility
      ? app.facilities.map((f) => (f.id === editingFacility ? facility : f))
      : [...app.facilities, facility];
    save(withEvidenceLines({ ...app, facilities }));
    setEditingFacility(null);
    setFacilityDirty(false);
    setFacilityValues(FACILITY_DEFAULTS);
    setErrors([]);
    toast.success("Facility declaration saved");
  }

  function removeFacility(id: string) {
    save({
      ...app,
      facilities: app.facilities.filter((f) => f.id !== id),
      evidence: app.evidence.filter((e) => e.facilityId !== id),
    });
  }

  function fillExample() {
    const filled = Object.fromEntries(
      fields
        .filter((f) => f.type !== "checkbox")
        .map((f) => [f.key, app.values[f.key] || EXAMPLE_VALUES[f.key] || "Declared"]),
    );
    save({ ...app, values: { ...app.values, ...filled } });
  }

  function fillExampleEvidence() {
    save({
      ...app,
      evidence: app.evidence.map((e, i) => ({
        ...e,
        reference: e.reference || `REF-${String(i + 1).padStart(3, "0")}`,
        authority: e.authority || "Issuing authority to be confirmed by manual review",
        filename: e.filename || `evidence-${i + 1}.pdf`,
        completion: "Ready",
      })),
    });
  }

  return (
    <div className="space-y-6">
      <PracticeBanner>
        This application is held in this browser on {SITES.warehouse.host} until the warehousing API
        stores it, so a reviewer on the compliance site does not see it yet. Use details you are
        happy to re-enter. No files are uploaded; evidence is declared by reference.
      </PracticeBanner>

      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Operator registration
            </p>
            <h2 className="mt-1 font-display text-lg font-semibold text-primary">
              Your warehousing organization
            </h2>
          </div>
          <Progress value={((step + 1) / OPERATOR_STEPS.length) * 100} />
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {OPERATOR_STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => goTo(i)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                  i === step
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                  {i < step ? <Check className="size-3" /> : i + 1}
                </span>
                {label}
              </button>
            ))}
          </nav>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Declarations and evidence readiness are not independent verification.
          </p>
        </aside>

        <Panel
          title={OPERATOR_STEPS[step] ?? ""}
          description={`Step ${step + 1} of ${OPERATOR_STEPS.length}`}
          actions={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                save(app);
                toast.success("Draft saved on this browser");
              }}
            >
              <Save />
              Save draft
            </Button>
          }
        >
          <div className="space-y-6">
            {step === 0 ? (
              <p className="text-xs text-muted-foreground">Organization reference: {app.orgRef}</p>
            ) : null}

            {step === FACILITIES_STEP ? (
              <div className="space-y-5">
                <div className="space-y-3">
                  {app.facilities.map((f) => (
                    <div
                      key={f.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4"
                    >
                      <div>
                        <p className="font-medium text-primary">{f.values["name"]}</p>
                        <p className="text-xs text-muted-foreground">
                          {f.id} · {f.values["capacity"]} {f.values["unit"]} · Pending independent
                          review
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setFacilityValues(f.values);
                            setEditingFacility(f.id);
                            setFacilityDirty(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Remove ${f.values["name"] ?? "facility"}`}
                          onClick={() => removeFacility(f.id)}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <h3 className="font-semibold text-primary">
                  {editingFacility ? "Edit facility declaration" : "Add a warehouse facility"}
                </h3>
                <FormFields
                  prefix="facility"
                  fields={FACILITY_FIELDS}
                  values={facilityValues}
                  onChange={(k, v) => {
                    setFacilityValues((s) => ({ ...s, [k]: v }));
                    setFacilityDirty(true);
                  }}
                />
                <Button onClick={saveFacility}>
                  <Plus />
                  {editingFacility ? "Save facility" : "Add facility"}
                </Button>
              </div>
            ) : null}

            {step === 5 ? (
              <p className="rounded-xl bg-secondary p-4 text-sm text-secondary-foreground">
                Applicable requirements depend on{" "}
                {app.values["primaryService"] || "declared services"}, facility type and{" "}
                {app.values["state"] || "operating location"}. Where not applicable, record the
                basis; this is not a universal statement of Nigerian legal requirements.
                {app.facilities.some((f) => f.values["type"] === "Bonded warehouse")
                  ? " Bonded facilities must declare the relevant customs authorization basis."
                  : ""}
                {app.values["primaryService"] === "Collateral-controlled storage"
                  ? " Declare collateral-control and custody arrangements."
                  : ""}
              </p>
            ) : null}

            {step === EVIDENCE_STEP ? (
              <div className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  Applicant evidence readiness · References only. No files are uploaded or stored.
                </p>
                {app.evidence.map((e) => (
                  <section key={e.id} className="border-t border-border pt-5">
                    <h3 className="font-semibold text-primary">{e.category}</h3>
                    <p className="mb-4 mt-1 text-xs text-muted-foreground">
                      {facilityName(app, e.facilityId)} · Version {e.version}
                    </p>
                    <FormFields
                      prefix={e.id}
                      fields={EVIDENCE_FIELDS}
                      values={evidenceValues(e)}
                      onChange={(k, v) =>
                        save({
                          ...app,
                          evidence: app.evidence.map((x) => (x.id === e.id ? { ...x, [k]: v } : x)),
                        })
                      }
                    />
                  </section>
                ))}
                <Button variant="outline" onClick={fillExampleEvidence}>
                  Use example evidence references
                </Button>
              </div>
            ) : null}

            {last ? (
              <div className="space-y-5">
                <section className="border-y border-border py-5">
                  <h3 className="mb-3 font-semibold text-primary">Application summary</h3>
                  <dl className="grid gap-3 sm:grid-cols-2">
                    {Object.entries(app.values)
                      .filter(([k]) => !SUBMIT_DECLARATIONS.includes(k))
                      .map(([k, v]) => (
                        <Detail
                          key={k}
                          label={labelFor(k)}
                          value={v === "yes" ? "Acknowledged" : v}
                        />
                      ))}
                  </dl>
                </section>
                <h3 className="font-semibold text-primary">
                  {app.facilities.length} facility declarations · {app.evidence.length} evidence
                  references
                </h3>
                {app.facilities.map((f) => (
                  <div key={f.id}>
                    <p className="font-medium">
                      {f.values["name"]} · {f.id}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {f.values["address"]}, {f.values["state"]} · {f.values["capacity"]}{" "}
                      {f.values["unit"]}
                    </p>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => goTo(FACILITIES_STEP)}>
                    Edit facilities
                  </Button>
                  <Button variant="outline" onClick={() => goTo(EVIDENCE_STEP)}>
                    Edit evidence
                  </Button>
                </div>
              </div>
            ) : null}

            {fields.length ? (
              <FormFields fields={fields} values={app.values} onChange={setValue} />
            ) : null}
            {fields.some((f) => f.type !== "checkbox") ? (
              <Button variant="link" className="px-0" onClick={fillExample}>
                Use example declarations
              </Button>
            ) : null}

            <ErrorList title="Missing requirements" errors={errors} />

            <div className="flex justify-between gap-3 border-t border-border pt-5">
              <Button variant="outline" disabled={step === 0} onClick={() => goTo(step - 1)}>
                <ArrowLeft />
                Back
              </Button>
              <Button onClick={next} className="h-auto min-h-10 whitespace-normal">
                {last ? "Submit application" : "Continue"}
                <ArrowRight />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Drafts are saved automatically on this browser. No regulatory approval is issued.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
