import { useQuery, type QueryClient } from "@tanstack/react-query";

import { listComplianceApplications } from "../api/compliance";
import { listMyJoinRequests, listOrganisations } from "../api/organisations";
import { queryKeys, useHasTokens } from "../api/queries";
import type { ApplicationStatus, ComplianceApplication, Organisation, User } from "../api/types";
import { roleIn, type VerticalSlug } from "../verticals";

/**
 * Where a compliance account's registration stands, as the API sees it.
 *
 * - `complete`: the application has been submitted (under review or decided).
 * - `no_organisation`: signed up and verified, but never started the
 *   organisation application, or never got past its first save.
 * - `join_pending`: asked to join an existing organisation; the admin has not
 *   answered yet.
 * - `draft`: started the application but never submitted it.
 */
export type SetupStage = "complete" | "no_organisation" | "join_pending" | "draft";

export type AccountSetup = {
  stage: SetupStage;
  organisation: Organisation | null;
  application: ComplianceApplication | null;
  /** Registration progress, 0–100. */
  percent: number;
  /**
   * Required documents a submitted Logistics application has yet to supply. The
   * checklist can grow after submission, so this never holds the account back.
   */
  documentsOutstanding?: number;
  /** Where the person should go to carry on. */
  resumeTo:
    | "/onboarding/application"
    | "/onboarding/dashboard"
    | "/onboarding/join"
    | "/onboarding/pending";
};

/**
 * Only the compliance seats (the partner / operator desks that onboarding
 * registers) depend on a submitted application. Miners, regulators, buyers
 * and the like onboard elsewhere or are provisioned directly, so they are
 * never held back here.
 */
export function needsComplianceSetup(slug: VerticalSlug, roleId: string): boolean {
  return roleIn(slug, roleId)?.label.startsWith("Compliance") ?? false;
}

/** Application states that open the workspace; everything else waits on review. */
const APPROVED_STATUSES: ApplicationStatus[] = ["verified", "conditionally_approved"];

/**
 * A Logistics account that registered as a compliance firm: it reviews haulage
 * companies, it does not run one. Its application is a compliance application
 * on a non-haulage organisation. A haulage company files through the logistics
 * API instead, so it never matches here.
 */
export function isLogisticsComplianceFirm(setup: AccountSetup): boolean {
  return (
    setup.application !== null && setup.organisation?.organisation_type !== "logistics_company"
  );
}

/** True once Beldium has verified (or conditionally verified) the application. */
export function isSetupApproved(setup: AccountSetup): boolean {
  return setup.application !== null && APPROVED_STATUSES.includes(setup.application.status);
}

/**
 * Where a Logistics compliance firm belongs, whatever seat it signed in with:
 * its onboarding dashboard (application status, pending review) until Beldium
 * approves it, then the review desk. Never the haulage company registration.
 */
export const LOGISTICS_FIRM_PENDING_HOME = "/onboarding/dashboard" as const;
export const LOGISTICS_FIRM_SEAT = "operator" as const;

function resolve(
  organisations: Organisation[],
  applications: ComplianceApplication[],
  hasPendingJoin: boolean,
): AccountSetup {
  const organisation = organisations[0] ?? null;
  const application =
    applications.find((a) => a.organisation === organisation?.id) ?? applications[0] ?? null;
  const percent = application?.progress.percent ?? 0;

  if (!organisation) {
    return hasPendingJoin
      ? {
          stage: "join_pending",
          organisation,
          application,
          percent,
          resumeTo: "/onboarding/pending",
        }
      : {
          stage: "no_organisation",
          organisation,
          application,
          percent,
          resumeTo: "/onboarding/application",
        };
  }
  // A member who joined an existing organisation sees its application, so
  // this only catches an organisation whose own application was never sent.
  if (!application) {
    return {
      stage: "no_organisation",
      organisation,
      application,
      percent,
      resumeTo: "/onboarding/application",
    };
  }
  if (application.status === "draft") {
    return {
      stage: "draft",
      organisation,
      application,
      percent,
      resumeTo: "/onboarding/dashboard",
    };
  }
  const documents = application.progress.documents;
  return {
    stage: "complete",
    organisation,
    application,
    percent,
    documentsOutstanding:
      application.sector === "logistics" ? documents.required - documents.submitted : 0,
    resumeTo: "/onboarding/dashboard",
  };
}

/**
 * Read the setup stage straight after sign-in, through the same cache keys
 * the onboarding pages use so they open without refetching.
 */
export async function fetchAccountSetup(queryClient: QueryClient): Promise<AccountSetup> {
  const [organisations, applications] = await Promise.all([
    queryClient.fetchQuery({
      queryKey: queryKeys.organisations({}),
      queryFn: () => listOrganisations({}),
    }),
    queryClient.fetchQuery({
      queryKey: queryKeys.applications,
      queryFn: () => listComplianceApplications(),
    }),
  ]);
  let hasPendingJoin = false;
  if (organisations.results.length === 0) {
    const requests = await queryClient.fetchQuery({
      queryKey: queryKeys.myJoinRequests,
      queryFn: () => listMyJoinRequests(),
    });
    hasPendingJoin = requests.results.some((r) => r.status === "pending");
  }
  return resolve(organisations.results, applications.results, hasPendingJoin);
}

/** The same check, live, for the in-workspace "finish your setup" banner. */
export function useAccountSetup(user: User | null, enabled: boolean) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: ["account-setup", user?.id ?? "anonymous"],
    queryFn: async () => {
      const [organisations, applications, requests] = await Promise.all([
        listOrganisations({}),
        listComplianceApplications(),
        listMyJoinRequests(),
      ]);
      return resolve(
        organisations.results,
        applications.results,
        requests.results.some((r) => r.status === "pending"),
      );
    },
    enabled: enabled && hasTokens && Boolean(user) && !user?.is_staff,
    staleTime: 60_000,
  });
}
