import { useAuth } from "@/lib/auth";
import { useMyOrganisations } from "@/lib/api/queries";
import type { MembershipRole, Organisation, User } from "@/lib/api/types";

// Who may download transaction evidence. This mirrors
// beldium-backend/ecosystem/evidence_export.py so the UI can hide controls
// from people who clearly can't use them. The server stays the authority: a
// partner whose firm isn't linked to a transaction still gets a 403, and its
// message is shown.

export const EVIDENCE_EXPORT_ROLES: ReadonlySet<MembershipRole> = new Set<MembershipRole>([
  "owner",
  "admin",
  "compliance_manager",
  "mining_compliance_officer",
  "reviewer",
  "inspector",
]);

/** The longest date range the server accepts, counting both ends. */
export const EVIDENCE_RANGE_MAX_DAYS = 92;

export function canExportEvidence(
  user: Pick<User, "is_staff"> | null | undefined,
  organisations: readonly Pick<
    Organisation,
    "organisation_type" | "verification_status" | "my_role"
  >[],
): boolean {
  if (!user) return false;
  if (user.is_staff) return true;
  return organisations.some(
    (org) =>
      org.organisation_type === "compliance_partner" &&
      org.verification_status === "verified" &&
      org.my_role !== null &&
      EVIDENCE_EXPORT_ROLES.has(org.my_role),
  );
}

export function useCanExportEvidence(): { canExport: boolean; isLoading: boolean } {
  const { user, status } = useAuth();
  const organisations = useMyOrganisations();
  const orgs = organisations.data?.results ?? [];
  return {
    canExport: canExportEvidence(user, orgs),
    isLoading: status === "loading" || (!user?.is_staff && organisations.isLoading),
  };
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function parseIsoDate(value: string): number | null {
  if (!ISO_DATE.test(value)) return null;
  const ms = Date.parse(`${value}T00:00:00Z`);
  if (Number.isNaN(ms)) return null;
  // Reject dates like 2026-02-31 that Date.parse rolls over.
  return new Date(ms).toISOString().slice(0, 10) === value ? ms : null;
}

/**
 * Check a date range before sending it. Returns a message to show, or null
 * when the range is fine. Same rules as the server: both dates YYYY-MM-DD,
 * end on or after start, and no more than 92 calendar days including both ends.
 */
export function checkEvidenceRange(startDate: string, endDate: string): string | null {
  if (!startDate || !endDate) return "Choose a start date and an end date.";
  const start = parseIsoDate(startDate);
  const end = parseIsoDate(endDate);
  if (start === null || end === null) return "Dates must be real calendar dates.";
  if (end < start) return "The end date must be on or after the start date.";
  const days = Math.round((end - start) / 86_400_000) + 1;
  if (days > EVIDENCE_RANGE_MAX_DAYS) {
    return `The range is ${days} days. Choose ${EVIDENCE_RANGE_MAX_DAYS} days or fewer.`;
  }
  return null;
}
