import { Link } from "@tanstack/react-router";

import { GivenFields } from "./given";
import type { Application } from "./types";
import { SectionTitle, StatusPill, Surface } from "./ui";

/** The partner's own application and what it says about accreditation. Nothing without one. */
export function PartnerListing({ application }: { application: Application | undefined }) {
  if (!application) return null;
  const { laboratory, documents } = application;
  const attention = documents.filter((d) => d.status === "flagged" || d.status === "expired");
  return (
    <Surface>
      <SectionTitle
        title="Your application"
        hint="Accreditation as your company gave it"
        action={<StatusPill value={application.status} />}
      />
      <GivenFields
        className="grid gap-5 px-6 py-5 sm:grid-cols-2"
        rows={[
          ["Reference", application.ref],
          ["Accreditation", laboratory.accreditation],
          ["Accreditation body", laboratory.accreditationBody],
          ["Certificate number", laboratory.certificateNo],
          ["Valid until", laboratory.validUntil],
        ]}
      />
      {attention.length ? (
        <div className="mx-6 mb-6 rounded-xl bg-warning/15 p-4 text-xs text-warning-foreground">
          <p className="font-semibold">These documents need your attention</p>
          <ul className="mt-1 space-y-1">
            {attention.map((d) => (
              <li key={d.id}>
                {d.name}: {d.status}
                {d.note ? `. ${d.note}` : ""}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <Link
        to="/quality/applications/$id"
        params={{ id: application.id }}
        className="mx-6 mb-6 inline-block text-sm font-medium text-link hover:underline"
      >
        Open your application
      </Link>
    </Surface>
  );
}
