import { useQueryClient } from "@tanstack/react-query";
import { InfoRow, OptionCard } from "@/components/onboarding/ui";
import {
  AreaField,
  ChipToggleGroup,
  PhoneField,
  SelectField,
  TextField,
} from "@/components/onboarding/fields";
import {
  AnswerField,
  DocumentFields,
  IndividualApplicationGate,
  IndividualFormShell,
  ReviewCard,
  answer,
  namesOf,
  toggle,
} from "@/components/onboarding/individual-parts";
import { FieldNote, RowsField, required } from "@/components/onboarding/quality-parts";
import { useIndividualForm } from "@/components/onboarding/use-individual-form";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ownIndependentApplication,
  qualityKeys,
  submitIndependentQualityApplication,
  useQualityProfessionalApplications,
} from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { allNigerianStates } from "@/lib/onboarding/data";
import {
  ID_TYPES,
  INDEPENDENCE_QUESTIONS,
  INDEPENDENT_DECLARATION,
  INDEPENDENT_DOCUMENTS,
  INDEPENDENT_ROLES,
  INDEPENDENT_STEPS,
  SUGGESTED_YEARS,
  emptyIndependentForm,
  filesToSend,
  firstIncompleteStep,
  independentDocuments,
  independentPayload,
  needsDisclosure,
  stepForErrors,
  validateIndependentStep,
} from "@/lib/onboarding/independent-quality";
import { useOnboardingOptions } from "@/lib/onboarding/options";
import { SELECT_PLACEHOLDER, qualityMineralOptions } from "@/lib/onboarding/quality";
import { useOnboarding } from "@/lib/onboarding/store";

const EYEBROW = "Independent Sampler or Inspector";
const STATE_OPTIONS = [SELECT_PLACEHOLDER, ...allNigerianStates];
const ID_TYPE_OPTIONS = [SELECT_PLACEHOLDER, ...ID_TYPES.map((t) => t.label)];
const REFERENCE_LABELS = ["First reference", "Second reference"];

/** The application for one person who samples or inspects for themselves. */
export function IndependentQualityApplicationFlow() {
  const { status: authStatus, user } = useAuth();
  const { dashboards, loading } = useOnboardingOptions("quality");
  const applications = useQualityProfessionalApplications();

  return (
    <IndividualApplicationGate
      eyebrow={EYEBROW}
      open={dashboards
        .flatMap((d) => d.options)
        .some((o) => o.role === "independent" && o.accepting_applications === true)}
      loading={loading || (authStatus === "authenticated" && applications.isLoading)}
      application={
        user ? ownIndependentApplication(applications.data?.results ?? [], user.email) : null
      }
      team="The Beldium Quality & Control team"
      needs={[
        "A government photo ID, and a selfie you take on the form.",
        "Proof of your home address from the last 3 months. Your address is kept private.",
        "Your CV, and your qualification and training certificates.",
        "The names and contacts of two professional references. Ask them first.",
        "For inspectors, a professional registration or inspection credential.",
        "Calibration certificates, only if you own equipment.",
      ]}
      note="You won't need a CAC number, an organisation type or laboratory details. Please don't use the company form in the meantime: it can't be completed by one person. Beldium asks for your NIN and bank details later, before your first paid job."
    >
      {(mode) => <ApplicationForm {...mode} />}
    </IndividualApplicationGate>
  );
}

function ApplicationForm({ preview, onClose }: { preview: boolean; onClose?: () => void }) {
  const queryClient = useQueryClient();
  const { account } = useOnboarding();
  const { user } = useAuth();
  const accountName = (user ? `${user.first_name} ${user.last_name}` : account.fullName).trim();

  const state = useIndividualForm({
    initial: () =>
      preview ? emptyIndependentForm("", "") : emptyIndependentForm(accountName, account.phone),
    preview,
    validate: validateIndependentStep,
    firstIncomplete: firstIncompleteStep,
    stepForErrors,
    send: async (form, files) => {
      const application = await submitIndependentQualityApplication(
        independentPayload(form),
        filesToSend(form, files),
      );
      void queryClient.invalidateQueries({ queryKey: qualityKeys.professionalApplications });
      return application.reference;
    },
  });
  const { step, form, files, attached, errors, set, setPersonal, clearError, goTo } = state;
  // Someone reading the questions sees every document, whoever it is for.
  const documents = preview
    ? INDEPENDENT_DOCUMENTS.map((item) => ({ ...item, required: item.requiredFor === "everyone" }))
    : independentDocuments(form);
  const setReference = (index: number, patch: Partial<(typeof form.references)[number]>) =>
    set({
      references: form.references.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    });
  const edit = (target: number) => (preview ? undefined : () => goTo(target));

  return (
    <IndividualFormShell
      eyebrow={EYEBROW}
      steps={INDEPENDENT_STEPS}
      state={state}
      preview={preview}
      onClose={onClose}
    >
      {step === 0 && (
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
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium">{required("What are you applying to be?")}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Choose one or both. Someone who holds both never does both on the same batch.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {INDEPENDENT_ROLES.map((r) => (
                <OptionCard
                  key={r.value}
                  active={form.requested_roles.includes(r.value)}
                  title={r.title}
                  description={r.description}
                  onClick={() => set({ requested_roles: toggle(form.requested_roles, r.value) })}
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
          <div>
            <ChipToggleGroup
              label={required("States you can work in")}
              options={allNigerianStates}
              selected={form.states_covered}
              onToggle={(v) => set({ states_covered: toggle(form.states_covered, v) })}
            />
            <FieldNote error={errors["states_covered"]} />
          </div>
          <TextField
            name="mobilisation_time"
            label="Notice you need before travelling"
            placeholder="e.g. 3 working days"
            value={form.mobilisation_time}
            onChange={(v) => set({ mobilisation_time: v })}
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              name="id_type"
              label={required("Photo ID you will upload")}
              value={
                ID_TYPES.find((t) => t.value === form.personal.id_type)?.label ?? SELECT_PLACEHOLDER
              }
              onChange={(v) =>
                setPersonal({ id_type: ID_TYPES.find((t) => t.label === v)?.value ?? "" })
              }
              options={ID_TYPE_OPTIONS}
              className="sm:col-span-2"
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
          </div>
          <p className="text-sm text-muted-foreground">
            You don't need to type an ID number. Beldium asks for your NIN and bank details later,
            before your first paid job.
          </p>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <RowsField
              label={required("Qualifications")}
              columns={[
                { key: "qualification", label: "Qualification" },
                { key: "institution", label: "Institution" },
                { key: "year", label: "Year" },
              ]}
              rows={form.qualifications}
              onChange={(rows) => set({ qualifications: rows })}
              addLabel="Add qualification"
            />
            <FieldNote error={errors["qualifications"]} />
          </div>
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
            <p className="text-xs text-muted-foreground sm:col-span-2">
              As a guide, we suggest {SUGGESTED_YEARS}. You can still apply with less.
            </p>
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
          <div>
            <p className="text-sm font-medium">{required("Two professional references")}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              People who know your work and have agreed that Beldium may contact them.
            </p>
            <div className="mt-3 space-y-3">
              {form.references.map((reference, index) => {
                const who = REFERENCE_LABELS[index] ?? "Reference";
                return (
                  <div
                    key={who}
                    className="grid gap-4 rounded-[14px] border border-border p-4 sm:grid-cols-3"
                  >
                    <TextField
                      label={`${who}: name`}
                      value={reference.name}
                      onChange={(v) => setReference(index, { name: v })}
                    />
                    <TextField
                      label={`${who}: position`}
                      placeholder="Job and company"
                      value={reference.position}
                      onChange={(v) => setReference(index, { position: v })}
                    />
                    <TextField
                      label={`${who}: phone or email`}
                      value={reference.contact}
                      onChange={(v) => setReference(index, { contact: v })}
                    />
                  </div>
                );
              })}
            </div>
            <FieldNote error={errors["references"]} />
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <RowsField
            label={required("Sampling or inspection training and credentials")}
            columns={[
              { key: "name", label: "Training or credential" },
              { key: "certificate_number", label: "Certificate number" },
              { key: "expiry", label: "Expiry date", type: "date" },
            ]}
            rows={form.certifications}
            onChange={(rows) => set({ certifications: rows })}
            addLabel="Add another"
          />
          <FieldNote error={errors["certifications"]} />
          {(preview || form.requested_roles.includes("inspector")) && (
            <p className="mt-3 text-sm text-muted-foreground">
              Inspectors: include your professional registration or inspection credential.
            </p>
          )}
        </div>
      )}

      {step === 5 && (
        <div className="space-y-5">
          <div className="space-y-2">
            <AnswerField
              label="Do you own sampling or inspection equipment?"
              value={form.has_equipment}
              error={errors["has_equipment"]}
              onChange={(v) => set({ has_equipment: v })}
            />
            <AnswerField
              label="Can you record your GPS position on site with your phone?"
              value={form.records_gps_position}
              error={errors["records_gps_position"]}
              onChange={(v) => set({ records_gps_position: v })}
            />
            <AnswerField
              label="Can you take dated photos on site?"
              value={form.takes_timestamped_photos}
              error={errors["takes_timestamped_photos"]}
              onChange={(v) => set({ takes_timestamped_photos: v })}
            />
          </div>
          {(form.has_equipment || preview) && (
            <div>
              <RowsField
                label={preview ? "Your equipment, if you own any" : required("Your equipment")}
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
        </div>
      )}

      {step === 6 && (
        <div className="space-y-6">
          <DocumentFields
            documents={documents}
            files={files}
            errors={errors}
            onPick={state.pickFile}
            onRemove={state.removeFile}
          />
          <div className="space-y-2">
            {INDEPENDENCE_QUESTIONS.map((q) => (
              <AnswerField
                key={q.key}
                label={q.label}
                value={form.independence[q.key]}
                error={errors[q.key]}
                onChange={(v) => {
                  clearError(q.key);
                  set({ independence: { ...form.independence, [q.key]: v } });
                }}
              />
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
          <div className="space-y-3">
            {INDEPENDENT_DECLARATION.map((item) => (
              <label
                key={item.key}
                className="flex items-start gap-3 rounded-[14px] border border-border px-4 py-3"
              >
                <Checkbox
                  className="mt-0.5"
                  checked={form.declaration[item.key]}
                  onCheckedChange={(c) =>
                    set({ declaration: { ...form.declaration, [item.key]: Boolean(c) } })
                  }
                />
                <span className="text-sm">{item.label}</span>
              </label>
            ))}
            <FieldNote error={errors["declaration"]} />
            <TextField
              name="signature"
              label="Signature (type full name)"
              value={form.declaration.signature}
              onChange={(v) => set({ declaration: { ...form.declaration, signature: v } })}
            />
            {form.personal.full_legal_name.trim() && (
              <p className="text-xs text-muted-foreground">
                Type your name exactly as {form.personal.full_legal_name.trim()}.
              </p>
            )}
          </div>
        </div>
      )}

      {step === 7 && (
        <div className="space-y-5">
          <ReviewCard title="Personal details" onEdit={edit(0)}>
            <InfoRow label="Full legal name" value={form.personal.full_legal_name} />
            <InfoRow label="Date of birth" value={form.personal.date_of_birth} />
            <InfoRow label="Phone number" value={form.personal.phone} />
          </ReviewCard>
          <ReviewCard title="Role and areas" onEdit={edit(1)}>
            <InfoRow
              label="Applying to be"
              value={INDEPENDENT_ROLES.filter((r) => form.requested_roles.includes(r.value))
                .map((r) => r.title)
                .join(", ")}
            />
            <InfoRow label="Minerals / materials" value={form.minerals.join(", ")} />
            <InfoRow label="States" value={form.states_covered.join(", ")} />
            <InfoRow label="Notice needed" value={form.mobilisation_time} />
          </ReviewCard>
          <ReviewCard title="Identity and address" onEdit={edit(2)}>
            <InfoRow
              label="Photo ID"
              value={ID_TYPES.find((t) => t.value === form.personal.id_type)?.label ?? ""}
            />
            <InfoRow
              label="Residential address"
              value={[
                form.personal.residential_address,
                form.personal.state,
                preview ? "" : form.personal.country,
              ]
                .filter(Boolean)
                .join(", ")}
            />
          </ReviewCard>
          <ReviewCard title="Qualifications and experience" onEdit={edit(3)}>
            <InfoRow label="Qualifications" value={namesOf(form.qualifications)} />
            <InfoRow label="Years of experience" value={form.experience.years_experience} />
            <InfoRow
              label="Most recent employer or client"
              value={form.experience.previous_employer}
            />
            <InfoRow label="Summary" value={form.experience.summary} />
            <InfoRow label="References" value={namesOf(form.references)} />
          </ReviewCard>
          <ReviewCard title="Credentials" onEdit={edit(4)}>
            <InfoRow label="Training and credentials" value={namesOf(form.certifications)} />
          </ReviewCard>
          <ReviewCard title="Equipment" onEdit={edit(5)}>
            <InfoRow
              label="Own equipment"
              value={form.has_equipment ? namesOf(form.equipment) : answer(form.has_equipment)}
            />
            <InfoRow label="Records GPS position" value={answer(form.records_gps_position)} />
            <InfoRow label="Takes dated photos" value={answer(form.takes_timestamped_photos)} />
          </ReviewCard>
          <ReviewCard title="Documents and declaration" onEdit={edit(6)}>
            <InfoRow
              label="Attached"
              value={documents
                .filter((d) => attached.has(d.type))
                .map((d) => d.title)
                .join(", ")}
            />
            <InfoRow
              label="Answered yes to"
              value={INDEPENDENCE_QUESTIONS.filter((q) => form.independence[q.key])
                .map((q) => q.label)
                .join(" ")}
            />
            <InfoRow label="Signed by" value={form.declaration.signature} />
          </ReviewCard>
        </div>
      )}
    </IndividualFormShell>
  );
}
