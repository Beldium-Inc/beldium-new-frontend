import { useQueryClient } from "@tanstack/react-query";
import { InfoRow } from "@/components/onboarding/ui";
import { AreaField, ChipToggleGroup, SelectField, TextField } from "@/components/onboarding/fields";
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
  required,
} from "@/components/onboarding/quality-parts";
import { useIndividualForm } from "@/components/onboarding/use-individual-form";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ownReviewerApplication,
  reviewerKeys,
  submitReviewerApplication,
  useReviewerApplications,
  type ReviewerSector,
} from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { allNigerianStates } from "@/lib/onboarding/data";
import {
  REVIEWER_COPY,
  REVIEWER_DOCUMENTS,
  REVIEWER_STEPS,
  emptyReviewerForm,
  firstIncompleteReviewerStep,
  independenceQuestionsFor,
  reviewerNeedsDisclosure,
  reviewerPayload,
  reviewerPromisesFor,
  reviewerStepForErrors,
  validateReviewerStep,
} from "@/lib/onboarding/independent-reviewer";
import { useOnboardingOptions } from "@/lib/onboarding/options";
import { SELECT_PLACEHOLDER, qualityMineralOptions } from "@/lib/onboarding/quality";
import { useOnboarding } from "@/lib/onboarding/store";

const EYEBROW = "Independent Compliance Professional";

/**
 * The application for one person who reviews a sector's applicants without
 * belonging to a compliance firm. Quality & Control has its own, for samplers
 * and inspectors.
 */
export function IndependentReviewerApplicationFlow({ sector }: { sector: ReviewerSector }) {
  const { status: authStatus, user } = useAuth();
  const { dashboards, loading } = useOnboardingOptions(sector);
  const applications = useReviewerApplications(sector);

  return (
    <IndividualApplicationGate
      eyebrow={EYEBROW}
      open={dashboards
        .flatMap((d) => d.options)
        .some((o) => o.role === "independent" && o.accepting_applications === true)}
      loading={loading || (authStatus === "authenticated" && applications.isLoading)}
      application={
        user ? ownReviewerApplication(applications.data?.results ?? [], user.email, sector) : null
      }
      team="The Beldium verification team"
      needs={[
        "Your government ID and your home address, which is kept private.",
        `Your profession, and what you can check when Beldium reviews ${REVIEWER_COPY[sector].companies}.`,
        "Any qualifications, certificates or professional registration you hold.",
        "The states you can travel to, only if you can make site visits.",
      ]}
      note="You won't need a CAC number or any company details. If you work for a compliance firm, join it with the code from your administrator instead."
    >
      {(mode) => <ApplicationForm sector={sector} {...mode} />}
    </IndividualApplicationGate>
  );
}

function ApplicationForm({
  sector,
  preview,
  onClose,
}: {
  sector: ReviewerSector;
  preview: boolean;
  onClose?: () => void;
}) {
  const queryClient = useQueryClient();
  const { account } = useOnboarding();
  const { user } = useAuth();
  const accountName = (user ? `${user.first_name} ${user.last_name}` : account.fullName).trim();
  const copy = REVIEWER_COPY[sector];

  const state = useIndividualForm({
    initial: () =>
      preview ? emptyReviewerForm("", "") : emptyReviewerForm(accountName, account.phone),
    preview,
    validate: (step, form, attached) => validateReviewerStep(sector, step, form, attached),
    firstIncomplete: (form, attached) => firstIncompleteReviewerStep(sector, form, attached),
    stepForErrors: reviewerStepForErrors,
    send: async (form, files) => {
      const application = await submitReviewerApplication(reviewerPayload(sector, form), files);
      void queryClient.invalidateQueries({ queryKey: reviewerKeys.list(sector) });
      return application.reference;
    },
  });
  const { step, form, files, attached, errors, set, setPersonal, clearError, goTo } = state;
  const edit = (target: number) => (preview ? undefined : () => goTo(target));
  const setExperience = (patch: Partial<typeof form.experience>) =>
    set({ experience: { ...form.experience, ...patch } });

  return (
    <IndividualFormShell
      eyebrow={EYEBROW}
      steps={REVIEWER_STEPS}
      state={state}
      preview={preview}
      onClose={onClose}
    >
      {step === 0 && (
        <div className="space-y-6">
          <SelectField
            name="profession"
            label={required("Your profession")}
            value={form.profession || SELECT_PLACEHOLDER}
            onChange={(v) => set({ profession: v === SELECT_PLACEHOLDER ? "" : v })}
            options={[SELECT_PLACEHOLDER, ...copy.professions]}
          />
          <div>
            <ChipToggleGroup
              label={required("What can you check?")}
              hint={`Beldium uses this to decide which ${copy.companies} to ask you to review.`}
              options={copy.reviewAreas}
              selected={form.review_areas}
              onToggle={(v) => set({ review_areas: toggle(form.review_areas, v) })}
            />
            <FieldNote error={errors["review_areas"]} />
          </div>
          {copy.asksMinerals && (
            <div>
              <ChipToggleGroup
                label={required("Minerals / materials you have worked with")}
                options={qualityMineralOptions}
                selected={form.minerals}
                onToggle={(v) => set({ minerals: toggle(form.minerals, v) })}
              />
              <FieldNote error={errors["minerals"]} />
            </div>
          )}
        </div>
      )}

      {step === 1 && <PersonalDetailsFields value={form.personal} onChange={setPersonal} />}

      {step === 2 && (
        <QualificationFields
          qualifications={form.qualifications}
          certifications={form.certifications}
          certificationsLabel="Certifications and professional registration, if any"
          onChange={set}
        />
      )}

      {step === 3 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            name="years_in_sector"
            label={required(`Years of ${copy.work} experience`)}
            type="number"
            value={form.experience.years_in_sector}
            onChange={(v) => setExperience({ years_in_sector: v })}
          />
          <TextField
            name="years_reviewing"
            label={required("Years of compliance or inspection experience")}
            type="number"
            value={form.experience.years_reviewing}
            onChange={(v) => setExperience({ years_reviewing: v })}
          />
          <TextField
            name="previous_employer"
            label="Most recent employer or client"
            value={form.experience.previous_employer}
            onChange={(v) => setExperience({ previous_employer: v })}
            className="sm:col-span-2"
          />
          <AreaField
            name="summary"
            label={required("Experience summary")}
            placeholder={copy.summaryHint}
            rows={4}
            value={form.experience.summary}
            onChange={(v) => setExperience({ summary: v })}
            className="sm:col-span-2"
          />
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <AnswerField
            label={copy.siteVisits}
            value={form.visits_sites}
            error={errors["visits_sites"]}
            onChange={(v) => set({ visits_sites: v })}
          />
          {form.visits_sites === false && (
            <p className="text-sm text-muted-foreground">
              You can still apply to review documents only.
            </p>
          )}
          {/* A preview shows what a yes would ask next. */}
          {(form.visits_sites || preview) && (
            <>
              {preview && (
                <p className="text-sm text-muted-foreground">
                  If you answer yes, you will also be asked:
                </p>
              )}
              <div>
                <ChipToggleGroup
                  label={required("States you can travel to")}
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
              </div>
              <TextField
                name="mobilisation_time"
                label="Notice you need before travelling"
                placeholder="e.g. 3 working days"
                value={form.mobilisation_time}
                onChange={(v) => set({ mobilisation_time: v })}
              />
            </>
          )}
        </div>
      )}

      {step === 5 && (
        <DocumentFields
          documents={REVIEWER_DOCUMENTS}
          files={files}
          errors={errors}
          onPick={state.pickFile}
          onRemove={state.removeFile}
        />
      )}

      {step === 6 && (
        <div className="space-y-6">
          <div className="space-y-2">
            {independenceQuestionsFor(sector).map((q) => (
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
          {reviewerNeedsDisclosure(form) && (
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
            {reviewerPromisesFor(sector).map((item) => (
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
            <QualityDeclarationFields
              value={form.declaration}
              onChange={(value) => set({ declaration: { ...form.declaration, ...value } })}
              error={errors["declaration"]}
              fullName={form.personal.full_legal_name}
            />
          </div>
        </div>
      )}

      {step === 7 && (
        <div className="space-y-5">
          <ReviewCard title="Review work" onEdit={edit(0)}>
            <InfoRow label="Profession" value={form.profession} />
            <InfoRow label="What you can check" value={form.review_areas.join(", ")} />
            {copy.asksMinerals && (
              <InfoRow label="Minerals / materials" value={form.minerals.join(", ")} />
            )}
          </ReviewCard>
          <ReviewCard title="Personal details" onEdit={edit(1)}>
            <PersonalDetailsReview value={form.personal} />
          </ReviewCard>
          <ReviewCard title="Qualifications and training" onEdit={edit(2)}>
            <InfoRow label="Qualifications" value={namesOf(form.qualifications)} />
            <InfoRow label="Certifications" value={namesOf(form.certifications)} />
          </ReviewCard>
          <ReviewCard title="Experience" onEdit={edit(3)}>
            <InfoRow label={`Years of ${copy.work}`} value={form.experience.years_in_sector} />
            <InfoRow
              label="Years of compliance or inspection"
              value={form.experience.years_reviewing}
            />
            <InfoRow label="Summary" value={form.experience.summary} />
          </ReviewCard>
          <ReviewCard title="Site visits" onEdit={edit(4)}>
            <InfoRow label="Can visit sites" value={answer(form.visits_sites)} />
            {form.visits_sites && (
              <>
                <InfoRow label="States" value={form.states_covered.join(", ")} />
                <InfoRow label="Records GPS position" value={answer(form.records_gps_position)} />
                <InfoRow label="Takes dated photos" value={answer(form.takes_timestamped_photos)} />
              </>
            )}
          </ReviewCard>
          <ReviewCard title="Documents" onEdit={edit(5)}>
            <InfoRow
              label="Attached"
              value={REVIEWER_DOCUMENTS.filter((d) => attached.has(d.type))
                .map((d) => d.title)
                .join(", ")}
            />
          </ReviewCard>
        </div>
      )}
    </IndividualFormShell>
  );
}
