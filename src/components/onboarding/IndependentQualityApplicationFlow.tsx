import { useCallback, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Check, Eye, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  AuthShell,
  InfoRow,
  OptionCard,
  ProgressHeader,
  StepBar,
} from "@/components/onboarding/ui";
import {
  AreaField,
  ChipToggleGroup,
  FieldErrorProvider,
  PhoneField,
  SectionCard,
  SelectField,
  TextField,
  YesNoField,
} from "@/components/onboarding/fields";
import { reportError } from "@/components/onboarding/OrgApplicationFlow";
import {
  DOCUMENT_ACCEPT,
  DOCUMENT_HINT,
  DOCUMENT_STATUS_NOTE,
  DocumentRow,
  FieldNote,
  QualityDeclarationFields,
  RowsField,
  required,
} from "@/components/onboarding/quality-parts";
import { Button } from "@/components/ui/button";
import {
  ownIndependentApplication,
  qualityKeys,
  submitIndependentQualityApplication,
  useQualityProfessionalApplications,
  type QualityApplicationStatus,
  type QualityIndependentApplication,
} from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { allNigerianStates } from "@/lib/onboarding/data";
import {
  ID_TYPES,
  INDEPENDENCE_QUESTIONS,
  INDEPENDENT_DOCUMENTS,
  INDEPENDENT_ROLES,
  INDEPENDENT_STEPS,
  emptyIndependentForm,
  firstIncompleteStep,
  independentPayload,
  needsDisclosure,
  stepForErrors,
  validateIndependentStep,
  type IndependentForm,
} from "@/lib/onboarding/independent-quality";
import { useOnboardingOptions } from "@/lib/onboarding/options";
import { SELECT_PLACEHOLDER, qualityMineralOptions } from "@/lib/onboarding/quality";
import { useOnboarding } from "@/lib/onboarding/store";

const EYEBROW = "Independent Sampler or Inspector";
const STEP_TITLES = INDEPENDENT_STEPS.map((s) => s.title);
const LAST_STEP = INDEPENDENT_STEPS.length - 1;
const STATE_OPTIONS = [SELECT_PLACEHOLDER, ...allNigerianStates];
const ID_TYPE_OPTIONS = [SELECT_PLACEHOLDER, ...ID_TYPES.map((t) => t.label)];

const toggle = <T extends string>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

/**
 * The application for one person who samples or inspects for themselves.
 *
 * It can be sent only once the server marks the option as open
 * (`accepting_applications` on the onboarding options). Until then this page
 * says so, and the questions can be read but not filled in, so nobody types
 * personal details into a form that has nowhere to send them.
 */
export function IndependentQualityApplicationFlow() {
  const navigate = useNavigate();
  const { account, professional } = useOnboarding();
  const { status: authStatus, user } = useAuth();
  const signedIn = authStatus === "authenticated";
  const { dashboards, loading } = useOnboardingOptions("quality");
  const applications = useQualityProfessionalApplications();
  const [previewing, setPreviewing] = useState(false);
  const [applyingAgain, setApplyingAgain] = useState(false);

  const open = dashboards
    .flatMap((d) => d.options)
    .some((o) => o.role === "independent" && o.accepting_applications === true);
  const existing = user
    ? ownIndependentApplication(applications.data?.results ?? [], user.email)
    : null;

  if (loading || authStatus === "loading" || (signedIn && applications.isLoading)) {
    return (
      <AuthShell eyebrow={EYEBROW} title="Loading your application" width="lg">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> One moment.
        </p>
      </AuthShell>
    );
  }

  if (existing && !applyingAgain) {
    return (
      <ApplicationStatus
        application={existing}
        onApplyAgain={open ? () => setApplyingAgain(true) : undefined}
      />
    );
  }

  if (!open) {
    return previewing ? (
      <ApplicationForm preview onClose={() => setPreviewing(false)} />
    ) : (
      <NotOpenYet
        // The old form handed out a reference without sending anything.
        unsentReference={professional.fullName ? professional.ref : ""}
        onPreview={() => setPreviewing(true)}
      />
    );
  }

  if (!signedIn) {
    return (
      <AuthShell
        eyebrow={EYEBROW}
        title="Verify your email first"
        description="Your application is sent from your own account, so it needs a verified email address."
      >
        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            onClick={() =>
              navigate({ to: account.email ? "/onboarding/verify" : "/onboarding/account" })
            }
          >
            {account.email ? "Verify your email" : "Create your account"}
          </Button>
          <Button size="lg" variant="ghost" onClick={() => navigate({ to: "/signin" })}>
            Sign in
          </Button>
        </div>
      </AuthShell>
    );
  }

  return <ApplicationForm />;
}

function NotOpenYet({
  unsentReference,
  onPreview,
}: {
  unsentReference: string;
  onPreview: () => void;
}) {
  const navigate = useNavigate();
  return (
    <AuthShell
      eyebrow={EYEBROW}
      title="Applications aren't open yet"
      description="Beldium can't receive applications from individuals yet. Nothing has been sent, and you don't need to do anything now."
    >
      {unsentReference && (
        <div className="mb-5 rounded-[14px] border border-warning/40 bg-warning/10 px-4 py-3 text-sm">
          <span className="font-semibold">Your earlier application did not reach Beldium.</span> The
          form you filled in on this device gave you reference {unsentReference}, but it was never
          sent. Please apply again once applications open.
        </div>
      )}

      <SectionCard title="What you will need when they open">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Your government ID and your home address, which is kept private.</li>
          <li>The sampling or inspection work you have done, and the states you can work in.</li>
          <li>Any qualifications, training or certificates you hold.</li>
          <li>Details of your own equipment, only if you have any.</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          You won't need a CAC number, an organisation type or laboratory details. Please don't use
          the company form in the meantime: it can't be completed by one person.
        </p>
      </SectionCard>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button size="lg" onClick={onPreview}>
          <Eye className="mr-1 size-4" /> See the questions
        </Button>
        <Button size="lg" variant="ghost" onClick={() => navigate({ to: "/onboarding/role" })}>
          Choose another account type
        </Button>
      </div>
    </AuthShell>
  );
}

const STATUS_COPY: Record<QualityApplicationStatus, { title: string; body: string }> = {
  submitted: {
    title: "Your application has been received",
    body: "The Beldium Quality & Control team will review it and email you.",
  },
  in_review: {
    title: "Your application is being reviewed",
    body: "The Beldium Quality & Control team will email you when there is a decision.",
  },
  info_requested: {
    title: "Beldium needs more from you",
    body: "Read the note below, then send your application again with what was asked for.",
  },
  approved: {
    title: "Your application is approved",
    body: "Sign in to open your workspace.",
  },
  rejected: {
    title: "Your application was not approved",
    body: "The reason is below. You can apply again if something has changed.",
  },
};

function ApplicationStatus({
  application,
  onApplyAgain,
}: {
  application: QualityIndependentApplication;
  onApplyAgain: (() => void) | undefined;
}) {
  const navigate = useNavigate();
  const copy = STATUS_COPY[application.status];
  const canApplyAgain =
    onApplyAgain && (application.status === "info_requested" || application.status === "rejected");
  return (
    <AuthShell eyebrow={EYEBROW} title={copy.title} description={copy.body}>
      <div className="space-y-1 rounded-[18px] border border-border p-5">
        <InfoRow label="Application reference" value={application.reference} />
        <InfoRow
          label="Submitted"
          value={new Date(application.submitted_at).toLocaleDateString("en-GB")}
        />
        {application.decision_note && (
          <InfoRow label="Note from Beldium" value={application.decision_note} />
        )}
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        {canApplyAgain && (
          <Button size="lg" onClick={onApplyAgain}>
            Apply again
          </Button>
        )}
        <Button
          size="lg"
          variant={canApplyAgain ? "ghost" : "default"}
          onClick={() => navigate({ to: "/signin" })}
        >
          Go to Sign In
        </Button>
      </div>
    </AuthShell>
  );
}

/**
 * The eight steps. In `preview` every input is switched off and the steps can
 * be read in any order; nothing is checked or sent.
 */
function ApplicationForm({
  preview = false,
  onClose,
}: {
  preview?: boolean;
  onClose?: () => void;
}) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { account } = useOnboarding();
  const { user } = useAuth();
  const accountName = (user ? `${user.first_name} ${user.last_name}` : account.fullName).trim();

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // In memory only: an ID number and a home address must not stay on the device.
  const [form, setForm] = useState<IndependentForm>(() =>
    preview ? emptyIndependentForm("", "") : emptyIndependentForm(accountName, account.phone),
  );
  const [files, setFiles] = useState<Record<string, File>>({});

  const clearError = useCallback((name: string) => {
    setErrors((current) => {
      if (!(name in current)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }, []);

  const set = (patch: Partial<IndependentForm>) => {
    for (const name of Object.keys(patch)) clearError(name);
    setForm((current) => ({ ...current, ...patch }));
  };
  const setPersonal = (patch: Partial<IndependentForm["personal"]>) =>
    setForm((current) => ({ ...current, personal: { ...current.personal, ...patch } }));

  const attached = new Set(Object.keys(files));

  const goTo = (target: number) => {
    setErrors({});
    setStep(target);
  };

  const advance = () => {
    if (preview) return goTo(step + 1);
    const missing = validateIndependentStep(step, form, attached);
    setErrors(missing);
    if (Object.keys(missing).length) {
      toast.error("Some entries need attention: see the highlighted fields.");
      return;
    }
    setStep(step + 1);
  };

  const pickFile = (type: string, picked: File | undefined) => {
    if (!picked) return;
    if (picked.size > 10 * 1024 * 1024) {
      toast.error("File too large; the maximum size is 10 MB.");
      return;
    }
    clearError(type);
    setFiles((current) => ({ ...current, [type]: picked }));
  };

  const removeFile = (type: string) =>
    setFiles((current) => {
      const next = { ...current };
      delete next[type];
      return next;
    });

  const onSubmit = async () => {
    const incomplete = firstIncompleteStep(form, attached);
    if (incomplete !== null) {
      setStep(incomplete);
      setErrors(validateIndependentStep(incomplete, form, attached));
      toast.error("Some entries need attention: see the highlighted fields.");
      return;
    }
    setSubmitting(true);
    try {
      const application = await submitIndependentQualityApplication(
        independentPayload(form),
        files,
      );
      void queryClient.invalidateQueries({ queryKey: qualityKeys.professionalApplications });
      navigate({ to: "/onboarding/submitted", search: { reference: application.reference } });
    } catch (error) {
      const reported = reportError(error, "The application could not be submitted.");
      const target = stepForErrors(reported);
      if (target !== null) setStep(target);
      // The API names a nested field by its path (`personal.id_number`); the
      // inputs here are named by the last part alone.
      setErrors(
        Object.fromEntries(
          Object.entries(reported).map(([path, message]) => [
            path.split(".").pop() ?? path,
            message,
          ]),
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const yesNo = (
    name: "records_gps_position" | "takes_timestamped_photos" | "has_equipment",
    label: string,
  ) => (
    <div>
      <YesNoField label={label} value={form[name]} onChange={(v) => set({ [name]: v })} />
      <FieldNote error={errors[name]} />
    </div>
  );

  const editAction = (target: number) =>
    preview ? undefined : (
      <Button variant="ghost" size="sm" onClick={() => goTo(target)}>
        Edit section
      </Button>
    );
  const namesOf = (rows: Record<string, string>[]) =>
    rows
      .map((row) => Object.values(row).filter(Boolean).join(" · "))
      .filter(Boolean)
      .join("; ");
  const answer = (value: boolean | null) => (value === null ? "" : value ? "Yes" : "No");

  const current = INDEPENDENT_STEPS[step]!;

  return (
    <AuthShell
      eyebrow={`${EYEBROW} · Step ${step + 1} of ${INDEPENDENT_STEPS.length}`}
      title={current.title}
      description={current.description}
      width="lg"
    >
      <FieldErrorProvider errors={errors} clear={clearError}>
        <ProgressHeader
          step={step + 1}
          total={INDEPENDENT_STEPS.length}
          onBack={() => {
            if (step > 0) goTo(step - 1);
            else if (onClose) onClose();
            else navigate({ to: "/onboarding/verify" });
          }}
        />
        <StepBar steps={STEP_TITLES} current={step} />

        {preview && (
          <div className="rounded-[14px] border border-warning/40 bg-warning/10 px-4 py-3 text-sm">
            <span className="font-semibold">Applications aren't open yet.</span> You can read the
            questions here but not answer them. They can still change before applications open.
          </div>
        )}

        {/* A disabled fieldset switches off every input and button inside it. */}
        <fieldset disabled={preview} className="mt-7 min-w-0 space-y-5">
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium">{required("What work are you applying for?")}</p>
                <p className="mt-1 text-xs text-muted-foreground">Choose one or both.</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {INDEPENDENT_ROLES.map((r) => (
                    <OptionCard
                      key={r.value}
                      active={form.requested_roles.includes(r.value)}
                      title={r.title}
                      description={r.description}
                      onClick={() =>
                        set({ requested_roles: toggle(form.requested_roles, r.value) })
                      }
                    />
                  ))}
                </div>
                <FieldNote error={errors["requested_roles"]} />
              </div>
              <div>
                <ChipToggleGroup
                  label={required("Minerals / materials you have worked with")}
                  options={qualityMineralOptions}
                  selected={form.minerals}
                  onToggle={(v) => set({ minerals: toggle(form.minerals, v) })}
                />
                <FieldNote error={errors["minerals"]} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                name="full_legal_name"
                label={required("Full legal name")}
                value={form.personal.full_legal_name}
                onChange={(v) => setPersonal({ full_legal_name: v })}
                className="sm:col-span-2"
              />
              <TextField
                name="date_of_birth"
                label={required("Date of birth")}
                type="date"
                value={form.personal.date_of_birth}
                onChange={(v) => setPersonal({ date_of_birth: v })}
              />
              <PhoneField
                name="phone"
                label={required("Phone number")}
                value={form.personal.phone}
                onChange={(v) => setPersonal({ phone: v })}
              />
              <TextField
                name="residential_address"
                label={required("Residential address")}
                placeholder="Where you live now"
                value={form.personal.residential_address}
                onChange={(v) => setPersonal({ residential_address: v })}
                className="sm:col-span-2"
              />
              <SelectField
                name="state"
                label={required("State")}
                value={form.personal.state || SELECT_PLACEHOLDER}
                onChange={(v) => setPersonal({ state: v === SELECT_PLACEHOLDER ? "" : v })}
                options={STATE_OPTIONS}
              />
              <TextField
                name="country"
                label={required("Country")}
                value={form.personal.country}
                onChange={(v) => setPersonal({ country: v })}
              />
              <SelectField
                name="id_type"
                label={required("Government ID type")}
                value={
                  ID_TYPES.find((t) => t.value === form.personal.id_type)?.label ??
                  SELECT_PLACEHOLDER
                }
                onChange={(v) =>
                  setPersonal({ id_type: ID_TYPES.find((t) => t.label === v)?.value ?? "" })
                }
                options={ID_TYPE_OPTIONS}
              />
              <TextField
                name="id_number"
                label={required("Government ID number")}
                value={form.personal.id_number}
                onChange={(v) => setPersonal({ id_number: v })}
              />
              <TextField
                name="tax_identifier"
                label="Tax ID, if you have one"
                value={form.personal.tax_identifier}
                onChange={(v) => setPersonal({ tax_identifier: v })}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <RowsField
                label="Qualifications and training, if any"
                columns={[
                  { key: "qualification", label: "Qualification or course" },
                  { key: "institution", label: "Institution" },
                  { key: "year", label: "Year" },
                ]}
                rows={form.qualifications}
                onChange={(rows) => set({ qualifications: rows })}
                addLabel="Add qualification"
              />
              <RowsField
                label="Certifications and licences, if any"
                columns={[
                  { key: "name", label: "Certification" },
                  { key: "certificate_number", label: "Certificate number" },
                  { key: "expiry", label: "Expiry date", type: "date" },
                ]}
                rows={form.certifications}
                onChange={(rows) => set({ certifications: rows })}
                addLabel="Add certification"
              />
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                name="years_experience"
                label={required("Years of sampling or inspection experience")}
                type="number"
                value={form.experience.years_experience}
                onChange={(v) => set({ experience: { ...form.experience, years_experience: v } })}
              />
              <TextField
                name="previous_employer"
                label="Most recent employer or client"
                value={form.experience.previous_employer}
                onChange={(v) => set({ experience: { ...form.experience, previous_employer: v } })}
              />
              <AreaField
                name="summary"
                label={required("Experience summary")}
                placeholder="The sites, minerals and kind of work, and who you did it for."
                rows={4}
                value={form.experience.summary}
                onChange={(v) => set({ experience: { ...form.experience, summary: v } })}
                className="sm:col-span-2"
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <ChipToggleGroup
                  label={required("States you can work in")}
                  options={allNigerianStates}
                  selected={form.states_covered}
                  onToggle={(v) => set({ states_covered: toggle(form.states_covered, v) })}
                />
                <FieldNote error={errors["states_covered"]} />
              </div>
              <div className="space-y-2">
                {yesNo(
                  "records_gps_position",
                  "Can you record your GPS position on site with your phone?",
                )}
                {yesNo("takes_timestamped_photos", "Can you take dated photos on site?")}
                {yesNo("has_equipment", "Do you have your own sampling or inspection equipment?")}
              </div>
              {form.has_equipment && (
                <div>
                  <RowsField
                    label="Your equipment"
                    columns={[
                      { key: "name", label: "Equipment" },
                      { key: "serial_number", label: "Serial number" },
                      { key: "calibration_date", label: "Last calibrated", type: "date" },
                    ]}
                    rows={form.equipment}
                    onChange={(rows) => set({ equipment: rows })}
                    addLabel="Add equipment"
                  />
                  <FieldNote error={errors["equipment"]} />
                </div>
              )}
              <TextField
                name="mobilisation_time"
                label="Notice you need before travelling"
                placeholder="e.g. 3 working days"
                value={form.mobilisation_time}
                onChange={(v) => set({ mobilisation_time: v })}
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">{DOCUMENT_STATUS_NOTE}</p>
              {INDEPENDENT_DOCUMENTS.map((item) => {
                const file = files[item.type];
                return (
                  <div key={item.type}>
                    <DocumentRow
                      title={item.title}
                      required={item.required}
                      detail={
                        file
                          ? `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB · Ready to send`
                          : DOCUMENT_HINT
                      }
                    >
                      {file && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(item.type)}
                        >
                          Remove
                        </Button>
                      )}
                      <label>
                        <input
                          type="file"
                          className="hidden"
                          accept={DOCUMENT_ACCEPT}
                          onChange={(event) => {
                            pickFile(item.type, event.target.files?.[0]);
                            event.target.value = "";
                          }}
                        />
                        <span className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                          <Upload className="size-3.5" />
                          {file ? "Replace" : "Upload"}
                        </span>
                      </label>
                    </DocumentRow>
                    <FieldNote error={errors[item.type]} />
                  </div>
                );
              })}
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <div className="space-y-2">
                {INDEPENDENCE_QUESTIONS.map((q) => (
                  <div key={q.key}>
                    <YesNoField
                      label={q.label}
                      value={form.independence[q.key]}
                      onChange={(v) => {
                        clearError(q.key);
                        set({ independence: { ...form.independence, [q.key]: v } });
                      }}
                    />
                    <FieldNote error={errors[q.key]} />
                  </div>
                ))}
              </div>
              {needsDisclosure(form) && (
                <AreaField
                  name="disclosure"
                  label={required("Tell us about it")}
                  rows={4}
                  placeholder="Describe the interest or relationship and how you will stay independent."
                  value={form.disclosure}
                  onChange={(v) => set({ disclosure: v })}
                />
              )}
              <QualityDeclarationFields
                value={form.declaration}
                onChange={(value) => set({ declaration: value })}
                error={errors["declaration"]}
                fullName={form.personal.full_legal_name}
              />
            </div>
          )}

          {step === 7 && (
            <div className="space-y-5">
              <SectionCard title="Work you do" action={editAction(0)}>
                <InfoRow
                  label="Applying for"
                  value={INDEPENDENT_ROLES.filter((r) => form.requested_roles.includes(r.value))
                    .map((r) => r.title)
                    .join(", ")}
                />
                <InfoRow label="Minerals / materials" value={form.minerals.join(", ")} />
              </SectionCard>
              <SectionCard title="Personal details" action={editAction(1)}>
                <InfoRow label="Full legal name" value={form.personal.full_legal_name} />
                <InfoRow label="Date of birth" value={form.personal.date_of_birth} />
                <InfoRow label="Phone number" value={form.personal.phone} />
                <InfoRow
                  label="Residential address"
                  value={[form.personal.residential_address, form.personal.state]
                    .filter(Boolean)
                    .join(", ")}
                />
                <InfoRow label="Government ID number" value={form.personal.id_number} />
                <InfoRow label="Tax ID" value={form.personal.tax_identifier} />
              </SectionCard>
              <SectionCard title="Qualifications and experience" action={editAction(2)}>
                <InfoRow label="Qualifications" value={namesOf(form.qualifications)} />
                <InfoRow label="Certifications" value={namesOf(form.certifications)} />
                <InfoRow label="Years of experience" value={form.experience.years_experience} />
                <InfoRow label="Summary" value={form.experience.summary} />
              </SectionCard>
              <SectionCard title="Field work" action={editAction(4)}>
                <InfoRow label="States" value={form.states_covered.join(", ")} />
                <InfoRow label="Records GPS position" value={answer(form.records_gps_position)} />
                <InfoRow label="Takes dated photos" value={answer(form.takes_timestamped_photos)} />
                <InfoRow
                  label="Equipment"
                  value={form.has_equipment ? namesOf(form.equipment) : answer(form.has_equipment)}
                />
              </SectionCard>
              <SectionCard title="Documents" action={editAction(5)}>
                <InfoRow
                  label="Attached"
                  value={INDEPENDENT_DOCUMENTS.filter((d) => attached.has(d.type))
                    .map((d) => d.title)
                    .join(", ")}
                />
              </SectionCard>
            </div>
          )}
        </fieldset>

        <div className="mt-7 flex flex-wrap gap-3">
          {step < LAST_STEP && (
            <Button size="lg" onClick={advance}>
              {preview ? "Next" : "Continue"}
            </Button>
          )}
          {step === LAST_STEP && !preview && (
            <Button size="lg" disabled={submitting} onClick={() => void onSubmit()}>
              <Check className="mr-1 size-4" /> {submitting ? "Submitting…" : "Submit application"}
            </Button>
          )}
          {step === LAST_STEP && preview && (
            <Button size="lg" onClick={onClose}>
              Close
            </Button>
          )}
          {step > 0 && (
            <Button size="lg" variant="ghost" onClick={() => goTo(step - 1)}>
              Back
            </Button>
          )}
        </div>
      </FieldErrorProvider>
    </AuthShell>
  );
}
