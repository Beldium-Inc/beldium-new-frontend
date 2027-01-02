import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { CheckCircle2, Save } from "lucide-react";

import { InsteadOfPracticeForm } from "@/components/onboarding/operator-application-notice";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useCurrentUser } from "@/lib/api/queries";
import { cn } from "@/lib/utils";
import { AppShell } from "@/shared/sectors/export/AppShell";
import {
  emptyApplication,
  missingFields,
  ONBOARDING_STEPS,
  READINESS_GROUPS,
  READINESS_ITEMS,
  READINESS_OPTIONS,
  STEP_FIELDS,
  type EvidenceDeclaration,
  type HubApplication,
  useExportHub,
} from "@/verticals/export/hub";
import { useStore } from "@/shared/sectors/export/store";
import { Panel, PracticeDataNote } from "@/shared/sectors/export/ui-kit";

export const Route = createFileRoute("/export/exporter/onboarding")({
  head: () => ({
    meta: [
      { title: "Organisation onboarding | Beldium Export Hub" },
      {
        name: "description",
        content:
          "Eight-step exporting organisation registration: identity, representative, registration, minerals, sourcing, operations, evidence readiness and review.",
      },
    ],
  }),
  component: OnboardingPage,
});

const TOTAL = ONBOARDING_STEPS.length;
const LAST = TOTAL - 1;
/** Steps 1 to 5 are plain fields; 6 is readiness, 7 evidence, 8 review. */
const LAST_FIELD_STEP = 4;
const READINESS_STEP = 5;
const EVIDENCE_STEP = 6;

const selectCls =
  "mt-1 h-9 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-50";

function OnboardingPage() {
  return (
    <InsteadOfPracticeForm
      sector="export"
      frame={(notice) => <AppShell title="Exporting organisation registration">{notice}</AppShell>}
    >
      <PracticeOnboarding />
    </InsteadOfPracticeForm>
  );
}

function PracticeOnboarding() {
  const navigate = useNavigate();
  const { user, myExporter } = useStore();
  const account = useCurrentUser();
  const hub = useExportHub(user?.id ?? null);

  const [data, setData] = React.useState<HubApplication | null>(null);
  const [step, setStep] = React.useState(0);
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [finished, setFinished] = React.useState(false);

  // Open the saved draft once the account is known. A first visit starts from
  // what the account and the Beldium exporter record already say.
  React.useEffect(() => {
    if (data || !hub.ready) return;
    if (hub.application) {
      setData(hub.application);
      setStep(hub.application.step || 0);
      return;
    }
    const me = account.data;
    const fullName = me ? [me.first_name, me.last_name].filter(Boolean).join(" ") : "";
    setData({
      ...emptyApplication(),
      sections: {
        "0": {
          company: myExporter?.name ?? "",
          cac: myExporter?.registration_number ?? "",
          email: myExporter?.contact_email || me?.email || "",
          phone: myExporter?.contact_phone || me?.phone_number || "",
        },
        "1": { name: fullName, email: me?.email ?? "", phone: me?.phone_number ?? "" },
      },
    });
  }, [data, hub.ready, hub.application, account.data, myExporter]);

  if (!data) {
    return (
      <AppShell title="Exporting organisation registration">
        <p className="text-sm text-muted-foreground">Opening your saved draft…</p>
      </AppShell>
    );
  }

  const application = data;
  const locked = application.status === "Submitted";
  const answers = application.sections[String(step)] ?? {};
  const declared = READINESS_ITEMS.filter((r) => application.evidence[r.name]?.ready).length;
  const percent = Math.round(((step + 1) / TOTAL) * 100);

  function update(next: HubApplication) {
    setData(next);
    setError("");
    setMessage("");
  }

  function change(key: string, value: string) {
    update({
      ...application,
      sections: {
        ...application.sections,
        [String(step)]: { ...application.sections[String(step)], [key]: value },
      },
    });
  }

  function setDeclaration(key: string, value: boolean) {
    update({ ...application, declarations: { ...application.declarations, [key]: value } });
  }

  function setEvidence(name: string, value: EvidenceDeclaration) {
    update({ ...application, evidence: { ...application.evidence, [name]: value } });
  }

  function persist(next: HubApplication): boolean {
    if (locked) return true;
    if (hub.saveApplication(next)) {
      setMessage("Draft saved in this browser.");
      return true;
    }
    setError("Unable to save the draft in this browser's storage.");
    return false;
  }

  function move(next: number) {
    if (!locked && next > step && step <= LAST_FIELD_STEP) {
      const missing = missingFields(application, step);
      if (missing.length) {
        setError(`Complete required fields: ${missing.slice(0, 3).join(", ")}`);
        return;
      }
    }
    setError("");
    setStep(next);
    const saved = { ...application, step: next };
    setData(saved);
    persist(saved);
    window.scrollTo?.(0, 0);
  }

  function submit() {
    if (!application.declarations["accurate"] || !application.declarations["practice"]) {
      setError("Confirm both applicant declarations.");
      return;
    }
    const submitted = hub.submitApplication({ ...application, step });
    if (!submitted) {
      setError("Unable to save the application in this browser's storage.");
      return;
    }
    setData(submitted);
    setFinished(true);
  }

  return (
    <AppShell
      title="Exporting organisation registration"
      subtitle="Complete eight steps, save your progress and submit your exporter application"
      actions={
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            persist({ ...application, step });
            navigate({ to: "/export/exporter" });
          }}
        >
          Save &amp; exit
        </Button>
      }
    >
      <PracticeDataNote>
        This onboarding is kept in this browser only until the Export Hub service is live.
        Submitting it is a practice submission: no regulatory submission or compliance verification
        happens.
      </PracticeDataNote>

      {finished ? (
        <Panel title="Practice application submitted">
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-success" />
              Reference: <span className="font-semibold">{application.reference}</span>
            </p>
            <p>Submitted {new Date(application.submittedAt).toLocaleString()}</p>
            <p className="text-muted-foreground">
              No real regulatory submission or compliance verification has occurred.
            </p>
          </div>
          <Button className="mt-5" asChild>
            <Link to="/export/exporter">Open exporter dashboard</Link>
          </Button>
        </Panel>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <nav aria-label="Onboarding steps" className="space-y-2">
            {ONBOARDING_STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => move(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                  i === step
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary/60",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full border text-xs",
                    i === step ? "border-primary-foreground/50" : "border-border",
                  )}
                >
                  {i + 1}
                </span>
                {label}
              </button>
            ))}
          </nav>

          <section className="card-surface p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">
                  Step {step + 1} of {TOTAL}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold">
                  {ONBOARDING_STEPS[step]}
                </h2>
              </div>
              <span className="font-display text-lg font-semibold">{percent}%</span>
            </div>
            <Progress value={percent} className="mb-7" />

            {locked && (
              <p className="mb-5 rounded-lg bg-secondary px-3 py-2 text-xs text-muted-foreground">
                Submitted as practice data on{" "}
                {new Date(application.submittedAt).toLocaleDateString()} (reference{" "}
                {application.reference}). The answers below are read only.
              </p>
            )}

            {step <= LAST_FIELD_STEP && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  {(STEP_FIELDS[step] ?? []).map((field) => (
                    <label key={field.key} className="text-xs font-medium text-muted-foreground">
                      {field.label}
                      <Input
                        className="mt-1 bg-card"
                        value={answers[field.key] ?? ""}
                        disabled={locked}
                        onChange={(e) => change(field.key, e.target.value)}
                      />
                    </label>
                  ))}
                </div>
                {step === 0 && (
                  <p className="mt-5 rounded-lg bg-secondary px-4 py-3 text-sm">
                    Organisation profile: {answers["company"] || "Pending"} · CAC{" "}
                    {answers["cac"] || "Pending"}
                  </p>
                )}
                {step === 1 && (
                  <label className="mt-5 flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={Boolean(application.declarations["authority"])}
                      disabled={locked}
                      onCheckedChange={(v) => setDeclaration("authority", v === true)}
                    />
                    I am authorised to act for this exporting organisation.
                  </label>
                )}
                {step === 3 && (
                  <p className="mt-5 text-xs text-muted-foreground">
                    Enter multiple minerals separated by commas. Additional evidence categories can
                    be configured for mineral-specific requirements.
                  </p>
                )}
              </>
            )}

            {step === READINESS_STEP && (
              <>
                <p className="mb-5 text-sm text-muted-foreground">
                  These are configurable onboarding categories pending compliance-team validation,
                  not universally verified legal requirements.
                </p>
                {Object.entries(READINESS_GROUPS).map(([group, items]) => (
                  <div key={group} className="mb-6">
                    <h3 className="mb-3 text-sm font-semibold">{group}</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {items.map((name) => (
                        <label key={name} className="text-xs text-muted-foreground">
                          {name}
                          <select
                            className={selectCls}
                            value={answers[name] ?? ""}
                            disabled={locked}
                            onChange={(e) => change(name, e.target.value)}
                          >
                            <option value="">Select readiness</option>
                            {READINESS_OPTIONS.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}

            {step === EVIDENCE_STEP && (
              <>
                <div className="mb-5 rounded-lg bg-secondary px-4 py-3">
                  <p className="text-sm font-semibold">
                    Evidence readiness: {Math.round((declared / READINESS_ITEMS.length) * 100)}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {declared}/{READINESS_ITEMS.length} applicant declarations ready · not an
                    official compliance score
                  </p>
                </div>
                <div className="space-y-3">
                  {READINESS_ITEMS.map(({ name, group }) => {
                    const evidence = application.evidence[name] ?? { ready: false, filename: "" };
                    return (
                      <div key={name} className="rounded-lg border border-border p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold">{name}</p>
                            <p className="text-xs text-muted-foreground">
                              {group} ·{" "}
                              {evidence.ready ? "Applicant declared ready" : "Information missing"}
                            </p>
                          </div>
                          <label className="flex items-center gap-2 text-xs">
                            <Checkbox
                              checked={evidence.ready}
                              disabled={locked}
                              onCheckedChange={(v) =>
                                setEvidence(name, { ...evidence, ready: v === true })
                              }
                            />
                            Ready
                          </label>
                        </div>
                        <label className="mt-3 block text-xs text-muted-foreground">
                          Evidence file name (no upload yet)
                          <Input
                            className="mt-1 bg-card"
                            value={evidence.filename}
                            disabled={locked}
                            onChange={(e) =>
                              setEvidence(name, { ...evidence, filename: e.target.value })
                            }
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {step === LAST && (
              <div className="space-y-4">
                {ONBOARDING_STEPS.slice(0, LAST).map((label, i) => {
                  const summary =
                    i === EVIDENCE_STEP
                      ? `${declared}/${READINESS_ITEMS.length} evidence declarations ready`
                      : Object.entries(application.sections[String(i)] ?? {})
                          .filter(([, v]) => v)
                          .map(([k, v]) => `${labelFor(i, k)}: ${v}`)
                          .join(" · ") || "Not yet completed";
                  return (
                    <div key={label} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold">{label}</p>
                        <button
                          type="button"
                          className="text-xs font-medium text-brand underline"
                          onClick={() => move(i)}
                        >
                          {locked ? "View" : "Edit"}
                        </button>
                      </div>
                      <p className="mt-2 text-xs break-words text-muted-foreground">{summary}</p>
                    </div>
                  );
                })}
                <label className="flex items-start gap-2 text-sm">
                  <Checkbox
                    className="mt-0.5"
                    checked={Boolean(application.declarations["accurate"])}
                    disabled={locked}
                    onCheckedChange={(v) => setDeclaration("accurate", v === true)}
                  />
                  I declare the information is accurate to the best of my knowledge.
                </label>
                <label className="flex items-start gap-2 text-sm">
                  <Checkbox
                    className="mt-0.5"
                    checked={Boolean(application.declarations["practice"])}
                    disabled={locked}
                    onCheckedChange={(v) => setDeclaration("practice", v === true)}
                  />
                  I understand this is a practice submission kept in this browser and not a
                  regulatory approval.
                </label>
              </div>
            )}

            {error && (
              <p role="alert" className="mt-5 text-sm text-destructive">
                {error}
              </p>
            )}
            {message && (
              <p role="status" className="mt-3 text-xs text-success">
                {message}
              </p>
            )}

            <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border pt-5">
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => move(Math.max(0, step - 1))}
                  disabled={step === 0}
                >
                  Back
                </Button>
                {!locked && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => persist({ ...application, step })}
                  >
                    <Save className="size-4" /> Save draft
                  </Button>
                )}
              </div>
              {step === LAST ? (
                <Button type="button" onClick={submit} disabled={locked}>
                  {locked ? "Submitted" : "Submit practice application"}
                </Button>
              ) : (
                <Button type="button" onClick={() => move(step + 1)}>
                  Continue
                </Button>
              )}
            </div>
          </section>
        </div>
      )}
    </AppShell>
  );
}

/** The question a saved answer belongs to, for the review summary. */
function labelFor(step: number, key: string): string {
  return STEP_FIELDS[step]?.find((f) => f.key === key)?.label ?? key;
}
