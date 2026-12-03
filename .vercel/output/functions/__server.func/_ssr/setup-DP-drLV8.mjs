import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens, f as listComplianceApplications, m as listOrganisations, p as listMyJoinRequests, y as queryKeys } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/setup-DP-drLV8.js
/**
* Only the compliance seats (the partner / operator desks that onboarding
* registers) depend on a submitted application. Miners, regulators, buyers
* and the like onboard elsewhere or are provisioned directly, so they are
* never held back here.
*/
function needsComplianceSetup(slug, roleId) {
	return roleIn(slug, roleId)?.label.startsWith("Compliance") ?? false;
}
/** Application states that open the workspace; everything else waits on review. */
var APPROVED_STATUSES = ["verified", "conditionally_approved"];
/**
* A Logistics account that registered as a compliance firm: it reviews haulage
* companies, it does not run one. Its application is a compliance application
* on a non-haulage organisation. A haulage company files through the logistics
* API instead, so it never matches here.
*/
function isLogisticsComplianceFirm(setup) {
	return setup.application !== null && setup.organisation?.organisation_type !== "logistics_company";
}
/** True once Beldium has verified (or conditionally verified) the application. */
function isSetupApproved(setup) {
	return setup.application !== null && APPROVED_STATUSES.includes(setup.application.status);
}
/**
* Where a Logistics compliance firm belongs, whatever seat it signed in with:
* its onboarding dashboard (application status, pending review) until Beldium
* approves it, then the review desk. Never the haulage company registration.
*/
var LOGISTICS_FIRM_PENDING_HOME = "/onboarding/dashboard";
var LOGISTICS_FIRM_SEAT = "operator";
function resolve(organisations, applications, hasPendingJoin) {
	const organisation = organisations[0] ?? null;
	const application = applications.find((a) => a.organisation === organisation?.id) ?? applications[0] ?? null;
	const percent = application?.progress.percent ?? 0;
	if (!organisation) return hasPendingJoin ? {
		stage: "join_pending",
		organisation,
		application,
		percent,
		resumeTo: "/onboarding/pending"
	} : {
		stage: "no_organisation",
		organisation,
		application,
		percent,
		resumeTo: "/onboarding/application"
	};
	if (!application) return {
		stage: "no_organisation",
		organisation,
		application,
		percent,
		resumeTo: "/onboarding/application"
	};
	if (application.status === "draft") return {
		stage: "draft",
		organisation,
		application,
		percent,
		resumeTo: "/onboarding/dashboard"
	};
	const documents = application.progress.documents;
	return {
		stage: "complete",
		organisation,
		application,
		percent,
		documentsOutstanding: application.sector === "logistics" ? documents.required - documents.submitted : 0,
		resumeTo: "/onboarding/dashboard"
	};
}
/**
* Read the setup stage straight after sign-in, through the same cache keys
* the onboarding pages use so they open without refetching.
*/
async function fetchAccountSetup(queryClient) {
	const [organisations, applications] = await Promise.all([queryClient.fetchQuery({
		queryKey: queryKeys.organisations({}),
		queryFn: () => listOrganisations({})
	}), queryClient.fetchQuery({
		queryKey: queryKeys.applications,
		queryFn: () => listComplianceApplications()
	})]);
	let hasPendingJoin = false;
	if (organisations.results.length === 0) hasPendingJoin = (await queryClient.fetchQuery({
		queryKey: queryKeys.myJoinRequests,
		queryFn: () => listMyJoinRequests()
	})).results.some((r) => r.status === "pending");
	return resolve(organisations.results, applications.results, hasPendingJoin);
}
/** The same check, live, for the in-workspace "finish your setup" banner. */
function useAccountSetup(user, enabled) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: ["account-setup", user?.id ?? "anonymous"],
		queryFn: async () => {
			const [organisations, applications, requests] = await Promise.all([
				listOrganisations({}),
				listComplianceApplications(),
				listMyJoinRequests()
			]);
			return resolve(organisations.results, applications.results, requests.results.some((r) => r.status === "pending"));
		},
		enabled: enabled && hasTokens && Boolean(user) && !user?.is_staff,
		staleTime: 6e4
	});
}
//#endregion
export { isSetupApproved as a, isLogisticsComplianceFirm as i, LOGISTICS_FIRM_SEAT as n, needsComplianceSetup as o, fetchAccountSetup as r, useAccountSetup as s, LOGISTICS_FIRM_PENDING_HOME as t };
