import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  APPLICATION_STATUS_LABELS,
  type ComplianceApplication,
  type Organisation,
} from "@/lib/api";
import {
  CHANGEABLE_FIELDS,
  CHANGEABLE_FIELD_LABELS,
  useOrganisationChangeRequests,
  useRequestOrganisationChange,
  type ChangeableField,
} from "@/lib/api/organisation-changes";
import { useApplicationContext } from "@/lib/onboarding/application";

// The organisation's own record for its administrators and staff: what Beldium
// has on file (and whether it is verified) next to what the organisation
// declared in its application. The two are kept apart on purpose.

const humanise = (key: string) => key.replace(/[_-]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <h2 className="border-b border-border px-5 py-3 text-sm font-semibold">{title}</h2>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Rows({ rows }: { rows: [string, string | null | undefined][] }) {
  return (
    <dl className="grid gap-3 text-sm sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="font-medium break-words">{value?.trim() ? value : "Not provided"}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Shows whatever a saved application section holds, without assuming its exact shape. */
function Declared({ value }: { value: unknown }) {
  if (value === null || value === undefined || value === "") {
    return <span className="text-muted-foreground">Not provided</span>;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="text-muted-foreground">None listed</span>;
    return (
      <ul className="list-disc space-y-1 pl-4">
        {value.map((item, i) => (
          <li key={i}>
            <Declared value={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    return (
      <dl className="space-y-1">
        {entries.map(([k, v]) => (
          <div key={k}>
            <dt className="inline text-xs text-muted-foreground">{humanise(k)}: </dt>
            <dd className="inline">
              <Declared value={v} />
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  return <>{typeof value === "boolean" ? (value ? "Yes" : "No") : String(value)}</>;
}

function DeclaredSections({ application }: { application: ComplianceApplication }) {
  const candidates: [string, unknown][] = [
    ["Organisation details", application.organisation_profile],
    ["Authorised representative", application.representative],
    ...Object.entries(application.quality_profile ?? {}).map(([k, v]): [string, unknown] => [
      humanise(k),
      v,
    ]),
  ];
  const groups = candidates.filter(
    ([, v]) => v && typeof v === "object" && Object.keys(v as object).length > 0,
  );
  return (
    <div className="grid gap-4">
      {groups.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No application sections have been saved yet.
        </p>
      ) : (
        groups.map(([title, value]) => (
          <div key={title}>
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {title}
            </h3>
            <div className="text-sm">
              <Declared value={value} />
            </div>
          </div>
        ))
      )}
      <div>
        <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Submitted documents
        </h3>
        {application.documents.length === 0 ? (
          <p className="text-sm text-muted-foreground">No documents submitted.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {application.documents.map((d) => (
              <li key={d.id} className="flex justify-between gap-3">
                <span>{d.title || d.document_type}</span>
                <span className="text-xs text-muted-foreground">{humanise(d.status)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function ChangeRequestForm({ organisation }: { organisation: Organisation }) {
  const [field, setField] = useState<ChangeableField>("address");
  const [value, setValue] = useState("");
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);
  const request = useRequestOrganisationChange(organisation.id);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSent(false);
    request.mutate(
      { changes: { [field]: value }, reason },
      {
        onSuccess: () => {
          setSent(true);
          setValue("");
          setReason("");
        },
      },
    );
  };

  return (
    <form onSubmit={submit} className="grid gap-3 text-sm">
      <label className="grid gap-1">
        <span className="text-xs text-muted-foreground">Detail to change</span>
        <select
          className="h-9 rounded-md border border-input bg-background px-2"
          value={field}
          onChange={(e) => setField(e.target.value as ChangeableField)}
        >
          {CHANGEABLE_FIELDS.map((f) => (
            <option key={f} value={f}>
              {CHANGEABLE_FIELD_LABELS[f]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-muted-foreground">New value</span>
        <Input value={value} onChange={(e) => setValue(e.target.value)} required />
      </label>
      <label className="grid gap-1">
        <span className="text-xs text-muted-foreground">Why it should change</span>
        <Textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={2} />
      </label>
      {request.error ? <p className="text-destructive">{request.error.message}</p> : null}
      {sent ? (
        <p className="text-emerald-700">
          Sent for review. The verified record stays as it is until Beldium approves it.
        </p>
      ) : null}
      <div>
        <Button type="submit" disabled={request.isPending || !value.trim()}>
          {request.isPending ? "Sending…" : "Request this change"}
        </Button>
      </div>
    </form>
  );
}

export function OrganisationProfile() {
  const { organisation, application, loading, error } = useApplicationContext();
  const canRequest = organisation?.my_role === "owner" || organisation?.my_role === "admin";
  const changes = useOrganisationChangeRequests(organisation?.id ?? null, canRequest);

  if (loading) return <p className="text-sm text-muted-foreground">Loading your organisation…</p>;
  if (error || !organisation) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm">
        <p className="font-medium">
          {error?.message ?? "No organisation is linked to this account."}
        </p>
        <p className="mt-1 text-muted-foreground">
          If you have started an application, sign in again from the same account to continue it.
        </p>
      </div>
    );
  }

  const open = application && ["draft", "action_required"].includes(application.status);
  const verified = organisation.verification_status === "verified";

  return (
    <div className="grid gap-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">Organisation profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {organisation.name}
            {organisation.beldium_id ? ` · ${organisation.beldium_id}` : ""}
          </p>
        </div>
        {application ? (
          open ? (
            <Button asChild>
              <Link to="/onboarding/application">Resume application</Link>
            </Button>
          ) : (
            <Button asChild variant="outline">
              <Link to="/onboarding/submitted" search={{ id: application.id }}>
                View application
              </Link>
            </Button>
          )
        ) : null}
      </header>

      <Section title="Verified record">
        <p className="mb-4 text-xs text-muted-foreground">
          What Beldium holds on file. It changes only through an approved request.
        </p>
        <Rows
          rows={[
            ["Verification", humanise(organisation.verification_status)],
            ["Verified on", organisation.verified_at?.slice(0, 10) ?? null],
            ["Registered legal name", organisation.name],
            ["Registration number", organisation.registration_number],
            ["Tax identification", organisation.tax_identifier],
            ["Address", organisation.address],
            ["State", organisation.state],
            ["Country", organisation.country],
            ["Email", organisation.email],
            ["Phone", organisation.phone_number],
            ["Website", organisation.website],
            ["Your role", organisation.my_role ? humanise(organisation.my_role) : null],
          ]}
        />
      </Section>

      {application ? (
        <Section
          title={`Application ${application.reference ?? ""} · ${APPLICATION_STATUS_LABELS[application.status]}`}
        >
          <p className="mb-4 text-xs text-muted-foreground">
            Declared by your organisation. A declaration is not a verification: the compliance
            reviewer checks it and the result shows above and in the application status.
          </p>
          <DeclaredSections application={application} />
        </Section>
      ) : null}

      {canRequest ? (
        <Section title={verified ? "Request a change" : "Correct a detail"}>
          <p className="mb-4 text-xs text-muted-foreground">
            Changes are reviewed by Beldium before the record is updated, and the previous value is
            kept.
          </p>
          <ChangeRequestForm organisation={organisation} />
          {changes.data && changes.data.length > 0 ? (
            <ul className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
              {changes.data.map((c) => (
                <li key={c.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    {Object.entries(c.changes)
                      .map(([k, v]) => `${CHANGEABLE_FIELD_LABELS[k as ChangeableField]}: ${v}`)
                      .join("; ")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {humanise(c.status)} · {c.created_at.slice(0, 10)}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>
      ) : (
        <p className="text-xs text-muted-foreground">
          Only organisation owners and administrators can request changes.
        </p>
      )}
    </div>
  );
}
