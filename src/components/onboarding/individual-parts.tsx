import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Camera, Check, Eye, Loader2, Upload } from "lucide-react";
import { AuthShell, InfoRow, ProgressHeader, StepBar } from "@/components/onboarding/ui";
import {
  FieldErrorProvider,
  PhoneField,
  SectionCard,
  SelectField,
  TextField,
  YesNoField,
} from "@/components/onboarding/fields";
import {
  DOCUMENT_ACCEPT,
  DOCUMENT_HINT,
  DOCUMENT_STATUS_NOTE,
  DocumentRow,
  FieldNote,
  RowsField,
  required,
} from "@/components/onboarding/quality-parts";
import type { useIndividualForm } from "@/components/onboarding/use-individual-form";
import { Button } from "@/components/ui/button";
import type { IndividualApplicationStatus } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { allNigerianStates } from "@/lib/onboarding/data";
import {
  ID_TYPES,
  type FieldErrors,
  type IndividualDocument,
  type PersonalForm,
} from "@/lib/onboarding/individual";
import { SELECT_PLACEHOLDER } from "@/lib/onboarding/quality";
import { useOnboarding } from "@/lib/onboarding/store";

// Pieces shared by the applications one person fills in for themselves: the
// independent sampler or inspector, and the independent compliance reviewer.

const STATE_OPTIONS = [SELECT_PLACEHOLDER, ...allNigerianStates];
const PHOTO_ACCEPT = "image/jpeg,image/png";
const PHOTO_HINT = "JPG or PNG up to 10 MB";
const ID_TYPE_OPTIONS = [SELECT_PLACEHOLDER, ...ID_TYPES.map((t) => t.label)];

export const toggle = <T extends string>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

/** Typed rows on one line, for the review step. */
export const namesOf = (rows: Record<string, string>[]): string =>
  rows
    .map((row) => Object.values(row).filter(Boolean).join(" · "))
    .filter(Boolean)
    .join("; ");

export const answer = (value: boolean | null): string =>
  value === null ? "" : value ? "Yes" : "No";

interface SentApplication {
  reference: string;
  status: IndividualApplicationStatus;
  submitted_at: string;
  decision_note: string;
}

/**
 * Decides what somebody applying alone sees. The form can be sent only once the
 * server marks the option as open (`accepting_applications`). Until then this
 * says so, and the questions can be read but not filled in, so nobody types
 * personal details into a form that has nowhere to send them.
 */
export function IndividualApplicationGate({
  eyebrow,
  open,
  loading,
  application,
  team,
  needs,
  note,
  children,
}: {
  eyebrow: string;
  open: boolean;
  loading: boolean;
  /** The latest application this account has sent, if any. */
  application: SentApplication | null;
  /** Who reads the application, as the person should know them. */
  team: string;
  /** What to have ready, listed while applications are shut. */
  needs: string[];
  note: string;
  children: (mode: { preview: boolean; onClose?: () => void }) => ReactNode;
}) {
  const navigate = useNavigate();
  const { account, professional } = useOnboarding();
  const { status: authStatus } = useAuth();
  const [previewing, setPreviewing] = useState(false);
  const [applyingAgain, setApplyingAgain] = useState(false);

  if (loading || authStatus === "loading") {
    return (
      <AuthShell eyebrow={eyebrow} title="Loading your application" width="lg">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> One moment.
        </p>
      </AuthShell>
    );
  }

  if (application && !applyingAgain) {
    return (
      <ApplicationStatus
        eyebrow={eyebrow}
        team={team}
        application={application}
        onApplyAgain={open ? () => setApplyingAgain(true) : undefined}
      />
    );
  }

  if (!open) {
    return previewing ? (
      children({ preview: true, onClose: () => setPreviewing(false) })
    ) : (
      <NotOpenYet
        eyebrow={eyebrow}
        needs={needs}
        note={note}
        // The old form handed out a reference without sending anything.
        unsentReference={professional.fullName ? professional.ref : ""}
        onPreview={() => setPreviewing(true)}
      />
    );
  }

  if (authStatus !== "authenticated") {
    return (
      <AuthShell
        eyebrow={eyebrow}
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

  return children({ preview: false });
}

function NotOpenYet({
  eyebrow,
  needs,
  note,
  unsentReference,
  onPreview,
}: {
  eyebrow: string;
  needs: string[];
  note: string;
  unsentReference: string;
  onPreview: () => void;
}) {
  const navigate = useNavigate();
  return (
    <AuthShell
      eyebrow={eyebrow}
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
          {needs.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{note}</p>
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

const statusCopy = (
  status: IndividualApplicationStatus,
  team: string,
): { title: string; body: string } =>
  ({
    submitted: {
      title: "Your application has been received",
      body: `${team} will review it and email you.`,
    },
    in_review: {
      title: "Your application is being reviewed",
      body: `${team} will email you when there is a decision.`,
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
  })[status];

function ApplicationStatus({
  eyebrow,
  team,
  application,
  onApplyAgain,
}: {
  eyebrow: string;
  team: string;
  application: SentApplication;
  onApplyAgain: (() => void) | undefined;
}) {
  const navigate = useNavigate();
  const copy = statusCopy(application.status, team);
  const canApplyAgain =
    onApplyAgain && (application.status === "info_requested" || application.status === "rejected");
  return (
    <AuthShell eyebrow={eyebrow} title={copy.title} description={copy.body}>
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

type FormState = Pick<
  ReturnType<typeof useIndividualForm>,
  "step" | "errors" | "clearError" | "goTo" | "advance" | "submit" | "submitting"
>;

/** The frame around every step: progress, the notice in a preview, and the buttons. */
export function IndividualFormShell({
  eyebrow,
  steps,
  state,
  preview,
  onClose,
  children,
}: {
  eyebrow: string;
  steps: readonly { title: string; description: string }[];
  state: FormState;
  preview: boolean;
  onClose: (() => void) | undefined;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const { step, errors, clearError, goTo, advance, submit, submitting } = state;
  const current = steps[step]!;
  const last = step === steps.length - 1;
  return (
    <AuthShell
      eyebrow={`${eyebrow} · Step ${step + 1} of ${steps.length}`}
      title={current.title}
      description={current.description}
      width="lg"
    >
      <FieldErrorProvider errors={errors} clear={clearError}>
        <ProgressHeader
          step={step + 1}
          total={steps.length}
          onBack={() => {
            if (step > 0) goTo(step - 1);
            else if (onClose) onClose();
            else navigate({ to: "/onboarding/verify" });
          }}
        />
        <StepBar steps={steps.map((s) => s.title)} current={step} />

        {preview && (
          <div className="rounded-[14px] border border-warning/40 bg-warning/10 px-4 py-3 text-sm">
            <span className="font-semibold">Applications aren't open yet.</span> You can read the
            questions here but not answer them. They can still change before applications open.
          </div>
        )}

        {/* A disabled fieldset switches off every input and button inside it. */}
        <fieldset disabled={preview} className="mt-7 min-w-0 space-y-5">
          {children}
        </fieldset>

        <div className="mt-7 flex flex-wrap gap-3">
          {!last && (
            <Button size="lg" onClick={advance}>
              {preview ? "Next" : "Continue"}
            </Button>
          )}
          {last && !preview && (
            <Button size="lg" disabled={submitting} onClick={() => void submit()}>
              <Check className="mr-1 size-4" /> {submitting ? "Submitting…" : "Submit application"}
            </Button>
          )}
          {last && preview && (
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

/** One section of the review step, with a way back to it unless only previewing. */
export function ReviewCard({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: (() => void) | undefined;
  children: ReactNode;
}) {
  return (
    <SectionCard
      title={title}
      action={
        onEdit && (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            Edit section
          </Button>
        )
      }
    >
      {children}
    </SectionCard>
  );
}

export function PersonalDetailsFields({
  value,
  onChange,
}: {
  value: PersonalForm;
  onChange: (patch: Partial<PersonalForm>) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField
        name="full_legal_name"
        label={required("Full legal name")}
        value={value.full_legal_name}
        onChange={(v) => onChange({ full_legal_name: v })}
        className="sm:col-span-2"
      />
      <TextField
        name="date_of_birth"
        label={required("Date of birth")}
        type="date"
        value={value.date_of_birth}
        onChange={(v) => onChange({ date_of_birth: v })}
      />
      <PhoneField
        name="phone"
        label={required("Phone number")}
        value={value.phone}
        onChange={(v) => onChange({ phone: v })}
      />
      <TextField
        name="residential_address"
        label={required("Residential address")}
        placeholder="Where you live now"
        value={value.residential_address}
        onChange={(v) => onChange({ residential_address: v })}
        className="sm:col-span-2"
      />
      <SelectField
        name="state"
        label={required("State")}
        value={value.state || SELECT_PLACEHOLDER}
        onChange={(v) => onChange({ state: v === SELECT_PLACEHOLDER ? "" : v })}
        options={STATE_OPTIONS}
      />
      <TextField
        name="country"
        label={required("Country")}
        value={value.country}
        onChange={(v) => onChange({ country: v })}
      />
      <SelectField
        name="id_type"
        label={required("Government ID type")}
        value={ID_TYPES.find((t) => t.value === value.id_type)?.label ?? SELECT_PLACEHOLDER}
        onChange={(v) => onChange({ id_type: ID_TYPES.find((t) => t.label === v)?.value ?? "" })}
        options={ID_TYPE_OPTIONS}
      />
      <TextField
        name="id_number"
        label={required("Government ID number")}
        value={value.id_number}
        onChange={(v) => onChange({ id_number: v })}
      />
      <TextField
        name="tax_identifier"
        label="Tax ID, if you have one"
        value={value.tax_identifier}
        onChange={(v) => onChange({ tax_identifier: v })}
      />
    </div>
  );
}

export function PersonalDetailsReview({ value }: { value: PersonalForm }) {
  return (
    <>
      <InfoRow label="Full legal name" value={value.full_legal_name} />
      <InfoRow label="Date of birth" value={value.date_of_birth} />
      <InfoRow label="Phone number" value={value.phone} />
      <InfoRow
        label="Residential address"
        value={[value.residential_address, value.state].filter(Boolean).join(", ")}
      />
      <InfoRow label="Government ID number" value={value.id_number} />
      <InfoRow label="Tax ID" value={value.tax_identifier} />
    </>
  );
}

type Qualification = { qualification: string; institution: string; year: string };
type Certification = { name: string; certificate_number: string; expiry: string };

export function QualificationFields({
  qualifications,
  certifications,
  certificationsLabel,
  onChange,
}: {
  qualifications: Qualification[];
  certifications: Certification[];
  certificationsLabel: string;
  onChange: (
    patch: { qualifications: Qualification[] } | { certifications: Certification[] },
  ) => void;
}) {
  return (
    <div className="space-y-6">
      <RowsField
        label="Qualifications and training, if any"
        columns={[
          { key: "qualification", label: "Qualification or course" },
          { key: "institution", label: "Institution" },
          { key: "year", label: "Year" },
        ]}
        rows={qualifications}
        onChange={(rows) => onChange({ qualifications: rows })}
        addLabel="Add qualification"
      />
      <RowsField
        label={certificationsLabel}
        columns={[
          { key: "name", label: "Certification" },
          { key: "certificate_number", label: "Certificate number" },
          { key: "expiry", label: "Expiry date", type: "date" },
        ]}
        rows={certifications}
        onChange={(rows) => onChange({ certifications: rows })}
        addLabel="Add certification"
      />
    </div>
  );
}

export function DocumentFields({
  documents,
  files,
  errors,
  onPick,
  onRemove,
}: {
  documents: readonly IndividualDocument[];
  files: Record<string, File>;
  errors: FieldErrors;
  onPick: (type: string, file: File | undefined) => void;
  onRemove: (type: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{DOCUMENT_STATUS_NOTE}</p>
      {documents.map((item) => {
        const file = files[item.type];
        return (
          <div key={item.type}>
            <DocumentRow
              title={item.title}
              required={item.required}
              detail={
                file
                  ? `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB · Ready to send`
                  : [item.hint, item.photo ? PHOTO_HINT : DOCUMENT_HINT].filter(Boolean).join(". ")
              }
            >
              {file && (
                <Button type="button" variant="ghost" size="sm" onClick={() => onRemove(item.type)}>
                  Remove
                </Button>
              )}
              <label>
                <input
                  type="file"
                  className="hidden"
                  accept={item.photo ? PHOTO_ACCEPT : DOCUMENT_ACCEPT}
                  {...(item.photo ? { capture: "user" as const } : {})}
                  onChange={(event) => {
                    onPick(item.type, event.target.files?.[0]);
                    event.target.value = "";
                  }}
                />
                <span className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                  {item.photo ? <Camera className="size-3.5" /> : <Upload className="size-3.5" />}
                  {file ? "Replace" : item.photo ? "Take selfie" : "Upload"}
                </span>
              </label>
            </DocumentRow>
            <FieldNote error={errors[item.type]} />
          </div>
        );
      })}
    </div>
  );
}

/** A yes or no question with its own message under it. */
export function AnswerField({
  label,
  value,
  error,
  onChange,
}: {
  label: string;
  value: boolean | null;
  error: string | undefined;
  onChange: (value: boolean) => void;
}) {
  return (
    <div>
      <YesNoField label={label} value={value} onChange={onChange} />
      <FieldNote error={error} />
    </div>
  );
}
