import * as React from "react";
import { FileText } from "lucide-react";
import { toast } from "sonner";
import {
  ApiError,
  getProfessionalIdentity,
  openProfessionalDocument,
  useDecideQualityProfessionalApplication,
  useQualityProfessionalApplications,
  type AnyProfessionalApplication,
  type ProfessionalIdentity,
  type QualityApplicationStatus,
  type QualityIndependentApplication,
  type QualityProfessionalApplication,
} from "@/lib/api";
import {
  ID_TYPES,
  INDEPENDENCE_QUESTIONS,
  INDEPENDENT_ROLES,
} from "@/lib/onboarding/independent-quality";
import { EmptyState, Field, SectionTitle, StatusPill, Surface } from "./ui";

/**
 * Individuals who applied to work under a Q&C organisation (officers,
 * inspectors, analysts) or for themselves (independent samplers and
 * inspectors). Operators decide them here; an organisation's own administrator
 * answers the membership request separately.
 */
export function ProfessionalApplications({ canDecide }: { canDecide: boolean }) {
  const applications = useQualityProfessionalApplications();
  const [openId, setOpenId] = React.useState<string | null>(null);
  const rows = applications.data?.results ?? [];

  return (
    <Surface className="mt-6">
      <SectionTitle
        title="Professional applications"
        hint="Officers and inspectors joining a Q&C organisation, and independent samplers and inspectors"
      />
      <div className="divide-y divide-border">
        {rows.length === 0 ? (
          <EmptyState
            title={applications.isPending ? "Loading…" : "No professional applications"}
            hint={applications.isError ? "The list could not be loaded." : undefined}
          />
        ) : (
          rows.map((row) => (
            <div key={row.id}>
              <button
                type="button"
                onClick={() => setOpenId(openId === row.id ? null : row.id)}
                className="grid w-full grid-cols-1 gap-2 px-6 py-4 text-left transition hover:bg-accent/50 lg:grid-cols-12 lg:items-center lg:gap-3"
              >
                <div className="lg:col-span-5">
                  <p className="font-display text-sm font-semibold text-navy">
                    {row.personal.full_legal_name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {row.role === "independent"
                      ? `Independent · ${rolesOf(row)}`
                      : `${row.personal.job_title} · ${row.organisation_name || "No organisation"}`}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground lg:col-span-3">{row.reference}</p>
                <p className="text-xs text-muted-foreground lg:col-span-2">
                  {new Date(row.submitted_at).toLocaleDateString()}
                </p>
                <div className="lg:col-span-2 lg:text-right">
                  <StatusPill value={row.status} />
                </div>
              </button>
              {openId === row.id ? <Detail application={row} canDecide={canDecide} /> : null}
            </div>
          ))
        )}
      </div>
    </Surface>
  );
}

const rolesOf = (application: QualityIndependentApplication) =>
  INDEPENDENT_ROLES.filter((r) => application.requested_roles.includes(r.value))
    .map((r) => r.title)
    .join(", ");

const lines = (items: string[]) =>
  items.length
    ? items.map((item) => (
        <span key={item} className="block">
          {item}
        </span>
      ))
    : "-";

/** What only an officer, inspector or analyst is asked for. */
function OrganisationFields({ application }: { application: QualityProfessionalApplication }) {
  return (
    <>
      <Field label="Date of birth" value={application.personal.date_of_birth} />
      <Field label="National ID (NIN)" value={application.personal.national_id} />
      <Field label="Base city" value={application.personal.base_city || "-"} />
      <Field label="Capabilities" value={application.capability.capabilities.join(", ")} />
    </>
  );
}

/** What only an independent sampler or inspector is asked for. */
function IndependentFields({ application }: { application: QualityIndependentApplication }) {
  // Fetched only when the reviewer asks: the API logs each time it is opened.
  const [identity, setIdentity] = React.useState<ProfessionalIdentity | null>(null);
  const [opening, setOpening] = React.useState(false);
  const { personal, field_work: field, independence } = application;
  const open = () => {
    setOpening(true);
    getProfessionalIdentity(application.id)
      .then(setIdentity)
      .catch((error: unknown) =>
        toast.error(
          error instanceof ApiError ? error.message : "The private details could not be opened.",
        ),
      )
      .finally(() => setOpening(false));
  };
  const declared = INDEPENDENCE_QUESTIONS.filter((q) => independence[q.key]).map((q) => q.label);
  return (
    <>
      <Field label="Applying for" value={rolesOf(application)} />
      <Field label="Phone number" value={personal.phone} />
      <Field label="Date of birth" value={personal.date_of_birth} />
      <Field label="Lives in" value={[personal.state, personal.country].join(", ")} />
      <Field
        label="Photo ID"
        value={ID_TYPES.find((t) => t.value === personal.id_type)?.label ?? "-"}
      />
      {identity ? (
        <>
          <Field label="Residential address" value={identity.residential_address} />
          <Field label="ID number" value={identity.id_number || "Not given yet"} />
        </>
      ) : (
        <Field
          label="Residential address"
          value={
            <button
              type="button"
              disabled={opening}
              onClick={open}
              className="font-medium text-link hover:underline disabled:opacity-60"
            >
              Show private details
            </button>
          }
        />
      )}
      <Field
        label="References"
        value={lines(
          application.references.map((r) =>
            [r.name, r.position, r.contact].filter(Boolean).join(" · "),
          ),
        )}
      />
      <Field label="States covered" value={field.states_covered.join(", ")} />
      <Field label="Notice needed" value={field.mobilisation_time || "-"} />
      <Field label="Records GPS position" value={field.records_gps_position ? "Yes" : "No"} />
      <Field label="Takes dated photos" value={field.takes_timestamped_photos ? "Yes" : "No"} />
      <Field
        label="Own equipment"
        value={lines(
          field.equipment.map((e) =>
            [e.name, e.serial_number, e.calibration_date && `calibrated ${e.calibration_date}`]
              .filter(Boolean)
              .join(" · "),
          ),
        )}
      />
      <Field
        label="Answered yes to"
        value={lines([
          ...declared,
          ...(independence.disclosure ? [`Explained: ${independence.disclosure}`] : []),
        ])}
      />
    </>
  );
}

function Detail({
  application,
  canDecide,
}: {
  application: AnyProfessionalApplication;
  canDecide: boolean;
}) {
  const decide = useDecideQualityProfessionalApplication();
  const [note, setNote] = React.useState("");
  const final = application.status === "approved" || application.status === "rejected";

  const run = async (status: QualityApplicationStatus) => {
    try {
      await decide.mutateAsync({ id: application.id, status, note: note.trim() || undefined });
      toast.success(`Application ${status.replaceAll("_", " ")}.`);
      setNote("");
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "The decision could not be saved.");
    }
  };

  return (
    <div className="border-t border-border bg-accent/30 px-6 py-5">
      <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Email" value={application.applicant_email} />
        {application.role === "independent" ? (
          <IndependentFields application={application} />
        ) : (
          <OrganisationFields application={application} />
        )}
        <Field label="Minerals / materials" value={application.capability.minerals.join(", ")} />
        <Field label="Years of experience" value={application.experience.years_experience} />
        <Field label="Previous employer" value={application.experience.previous_employer || "-"} />
        <Field label="Experience summary" value={application.experience.summary} />
        <Field
          label="Qualifications"
          value={lines(
            application.qualifications.map((q) =>
              [q.qualification, q.institution, q.year].filter(Boolean).join(" · "),
            ),
          )}
        />
        <Field
          label="Certifications"
          value={lines(
            application.certifications.map((c) =>
              [c.name, c.certificate_number, c.expiry && `expires ${c.expiry}`]
                .filter(Boolean)
                .join(" · "),
            ),
          )}
        />
        <Field label="Signed by" value={application.declaration.signature} />
      </dl>

      <div className="mt-5 flex flex-wrap gap-2">
        {application.documents.map((document) => (
          <button
            key={document.id}
            type="button"
            onClick={() =>
              openProfessionalDocument(application.id, document.id).catch((error: Error) =>
                toast.error(error.message),
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link"
          >
            <FileText className="size-3.5" /> {document.title}
          </button>
        ))}
      </div>

      {application.decision_note ? (
        <p className="mt-4 text-xs text-muted-foreground">
          Decision note: {application.decision_note}
        </p>
      ) : null}

      {canDecide && !final ? (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Note to the applicant (optional)"
            className="min-w-64 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link"
          />
          {(
            [
              ["approved", "Approve"],
              ["info_requested", "Request information"],
              ["rejected", "Reject"],
            ] as const
          ).map(([status, label]) => (
            <button
              key={status}
              type="button"
              disabled={decide.isPending}
              onClick={() => void run(status)}
              className={
                status === "approved"
                  ? "rounded-xl bg-navy px-3 py-2 text-xs font-semibold text-navy-foreground disabled:opacity-60"
                  : "rounded-xl border border-border px-3 py-2 text-xs font-medium text-navy hover:border-link hover:text-link disabled:opacity-60"
              }
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
