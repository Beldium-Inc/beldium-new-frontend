// One person applying to review a sector's applicants for Beldium without a
// firm behind them. One endpoint serves every sector that offers the option;
// Quality & Control's samplers and inspectors have their own (./quality.ts).
//
// The API does not take these yet. It says so through `accepting_applications`
// on the sector's onboarding option, and nothing here is called for a new
// application until that turns true.

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "./client";
import {
  individualApplicationBody,
  type IndividualApplicationStatus,
  type IndividualDocumentRecord,
  type IndividualPersonal,
  type IndividualPersonalSummary,
} from "./individual";
import { useHasTokens } from "./queries";
import type { Paginated, Timestamp, UUID } from "./types";

const BASE = "/onboarding/individual-applications/";

export type ReviewerSector =
  "mining" | "processing" | "warehousing" | "export" | "marketplace" | "logistics";

export interface ReviewerApplicationInput {
  sector: ReviewerSector;
  profession: string;
  review_areas: string[];
  /** Empty in the sectors that do not ask. */
  minerals: string[];
  personal: IndividualPersonal;
  qualifications: { qualification: string; institution: string; year: string }[];
  certifications: { name: string; certificate_number: string; expiry: string }[];
  experience: {
    years_in_sector: number;
    years_reviewing: number;
    previous_employer: string;
    summary: string;
  };
  site_visits: {
    available: boolean;
    states_covered: string[];
    mobilisation_time: string;
    records_gps_position: boolean;
    takes_timestamped_photos: boolean;
  };
  independence: {
    owns_interest: boolean;
    trades_minerals: boolean;
    works_for_party: boolean;
    other_relationship: boolean;
    disclosure: string;
  };
  declaration: {
    stays_independent: boolean;
    keeps_confidential: boolean;
    information_true: boolean;
    consent_to_verification: boolean;
    understands_verification: boolean;
    signature: string;
  };
}

export interface ReviewerApplication extends Omit<ReviewerApplicationInput, "personal"> {
  id: UUID;
  reference: string;
  status: IndividualApplicationStatus;
  applicant_email: string;
  personal: IndividualPersonalSummary;
  documents: IndividualDocumentRecord[];
  decision_note: string;
  submitted_at: Timestamp;
}

export function submitReviewerApplication(
  input: ReviewerApplicationInput,
  files: Record<string, File>,
): Promise<ReviewerApplication> {
  return apiFetch<ReviewerApplication>(BASE, {
    method: "POST",
    body: individualApplicationBody(input, files),
  });
}

export function listReviewerApplications(
  sector: ReviewerSector,
): Promise<Paginated<ReviewerApplication>> {
  return apiFetch<Paginated<ReviewerApplication>>(BASE, { query: { sector } });
}

/**
 * The latest application this account sent in one sector, or null. A list can
 * hold other people's rows, so match on the email.
 */
export function ownReviewerApplication(
  rows: ReviewerApplication[],
  email: string,
  sector: ReviewerSector,
): ReviewerApplication | null {
  const mine = email.trim().toLowerCase();
  return (
    rows
      .filter((row) => row.sector === sector && row.applicant_email.toLowerCase() === mine)
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))[0] ?? null
  );
}

export const reviewerKeys = {
  list: (sector: ReviewerSector) => ["onboarding", "individual-applications", sector] as const,
};

export function useReviewerApplications(sector: ReviewerSector) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: reviewerKeys.list(sector),
    queryFn: () => listReviewerApplications(sector),
    enabled: hasTokens,
    retry: false,
  });
}
