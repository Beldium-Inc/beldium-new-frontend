import { useQueryClient } from "@tanstack/react-query";
import { InfoRow, OptionCard } from "@/components/onboarding/ui";
import { AreaField, ChipToggleGroup, TextField } from "@/components/onboarding/fields";
import {
  AnswerField,
  DocumentFields,
  IndividualApplicationGate,
  IndividualFormShell,
  PersonalDetailsFields,
  PersonalDetailsReview,
  QualificationFields,
  ReviewCard,
  answer,
  namesOf,
  toggle,
} from "@/components/onboarding/individual-parts";
import {
  FieldNote,
  QualityDeclarationFields,
  RowsField,
  required,
} from "@/components/onboarding/quality-parts";
import { useIndividualForm } from "@/components/onboarding/use-individual-form";
import {
  ownIndependentApplication,
  qualityKeys,
  submitIndependentQualityApplication,
  useQualityProfessionalApplications,
} from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { allNigerianStates } from "@/lib/onboarding/data";
import {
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
} from "@/lib/onboarding/independent-quality";
import { useOnboardingOptions } from "@/lib/onboarding/options";
import { qualityMineralOptions } from "@/lib/onboarding/quality";
import { useOnboarding } from "@/lib/onboarding/store";

const EYEBROW = "Independent Sampler or Inspector";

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
        "Your government ID and your home address, which is kept private.",
        "The sampling or inspection work you have done, and the states you can work in.",
        "Any qualifications, training or certificates you hold.",
        "Details of your own equipment, only if you have any.",
      ]}
      note="You won't need a CAC number, an organisation type or laboratory details. Please don't use the company form in the meantime: it can't be completed by one person."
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
        files,
      );
      void queryClient.invalidateQueries({ queryKey: qualityKeys.professionalApplications });
      return application.reference;
    },
  });
  const { step, form, files, attached, errors, set, setPersonal, clearError, goTo } = state;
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
        </div>
      )}

      {step === 1 && <PersonalDetailsFields value={form.personal} onChange={setPersonal} />}

      {step === 2 && (
        <QualificationFields
          qualifications={form.qualifications}
          certifications={form.certifications}
          certificationsLabel="Certifications and licences, if any"
          onChange={set}
        />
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
            <AnswerField
              label="Do you have your own sampling or inspection equipment?"
              value={form.has_equipment}
              error={errors["has_equipment"]}
              onChange={(v) => set({ has_equipment: v })}
            />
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
        <DocumentFields
          documents={INDEPENDENT_DOCUMENTS}
          files={files}
          errors={errors}
          onPick={state.pickFile}
          onRemove={state.removeFile}
        />
      )}

      {step === 6 && (
        <div className="space-y-6">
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
          <ReviewCard title="Work you do" onEdit={edit(0)}>
            <InfoRow
              label="Applying for"
              value={INDEPENDENT_ROLES.filter((r) => form.requested_roles.includes(r.value))
                .map((r) => r.title)
                .join(", ")}
            />
            <InfoRow label="Minerals / materials" value={form.minerals.join(", ")} />
          </ReviewCard>
          <ReviewCard title="Personal details" onEdit={edit(1)}>
            <PersonalDetailsReview value={form.personal} />
          </ReviewCard>
          <ReviewCard title="Qualifications and experience" onEdit={edit(2)}>
            <InfoRow label="Qualifications" value={namesOf(form.qualifications)} />
            <InfoRow label="Certifications" value={namesOf(form.certifications)} />
            <InfoRow label="Years of experience" value={form.experience.years_experience} />
            <InfoRow label="Summary" value={form.experience.summary} />
          </ReviewCard>
          <ReviewCard title="Field work" onEdit={edit(4)}>
            <InfoRow label="States" value={form.states_covered.join(", ")} />
            <InfoRow label="Records GPS position" value={answer(form.records_gps_position)} />
            <InfoRow label="Takes dated photos" value={answer(form.takes_timestamped_photos)} />
            <InfoRow
              label="Equipment"
              value={form.has_equipment ? namesOf(form.equipment) : answer(form.has_equipment)}
            />
          </ReviewCard>
          <ReviewCard title="Documents" onEdit={edit(5)}>
            <InfoRow
              label="Attached"
              value={INDEPENDENT_DOCUMENTS.filter((d) => attached.has(d.type))
                .map((d) => d.title)
                .join(", ")}
            />
          </ReviewCard>
        </div>
      )}
    </IndividualFormShell>
  );
}
