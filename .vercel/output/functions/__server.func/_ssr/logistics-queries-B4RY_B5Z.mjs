import { i as apiFetch } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics-queries-B4RY_B5Z.js
var BASE = "/logistics";
function listCompanies(query = {}) {
	return apiFetch(`${BASE}/companies/`, { query });
}
function createCompany(input) {
	return apiFetch(`${BASE}/companies/`, {
		method: "POST",
		body: input
	});
}
function updateCompany(id, patch) {
	return apiFetch(`${BASE}/companies/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listVehicles(query = {}) {
	return apiFetch(`${BASE}/vehicles/`, { query });
}
function createVehicle(input) {
	return apiFetch(`${BASE}/vehicles/`, {
		method: "POST",
		body: input
	});
}
function updateVehicle(id, patch) {
	return apiFetch(`${BASE}/vehicles/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listDrivers(query = {}) {
	return apiFetch(`${BASE}/drivers/`, { query });
}
function createDriver(input) {
	return apiFetch(`${BASE}/drivers/`, {
		method: "POST",
		body: input
	});
}
function updateDriver(id, patch) {
	return apiFetch(`${BASE}/drivers/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listApplications(query = {}) {
	return apiFetch(`${BASE}/applications/`, { query });
}
function createApplication(input) {
	return apiFetch(`${BASE}/applications/`, {
		method: "POST",
		body: input
	});
}
/** Applicant-side save of one domain section. Returns it to `pending` review. */
function saveLogisticsApplicationSection(id, key, data) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/`, {
		method: "PATCH",
		body: { data }
	});
}
/** Operator-side verdict on one domain section. */
function reviewLogisticsApplicationSection(id, key, input) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/review/`, {
		method: "POST",
		body: input
	});
}
function assignReviewer(id, reviewer) {
	return apiFetch(`${BASE}/applications/${id}/assign-reviewer/`, {
		method: "POST",
		body: { reviewer }
	});
}
function startReview(id) {
	return apiFetch(`${BASE}/applications/${id}/start-review/`, { method: "POST" });
}
function submitLogisticsApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/submit/`, { method: "POST" });
}
function decideApplication(id, input) {
	return apiFetch(`${BASE}/applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function documentForm(input) {
	const form = new FormData();
	for (const [key, value] of Object.entries(input)) {
		if (value === void 0 || value === null || value === "") continue;
		form.append(key, value instanceof File ? value : String(value));
	}
	return form;
}
function uploadLogisticsApplicationDocument(id, input) {
	return apiFetch(`${BASE}/applications/${id}/documents/`, {
		method: "POST",
		body: documentForm(input)
	});
}
function listLogisticsDocuments(query = {}) {
	return apiFetch(`${BASE}/documents/`, { query });
}
function documentDownloadUrl(id) {
	return `${BASE}/documents/${id}/download/`;
}
function reviewDocument(id, input) {
	return apiFetch(`${BASE}/documents/${id}/review/`, {
		method: "POST",
		body: input
	});
}
function listDocumentNotes(id) {
	return apiFetch(`${BASE}/documents/${id}/notes/`);
}
function addDocumentNote(id, input) {
	return apiFetch(`${BASE}/documents/${id}/notes/`, {
		method: "POST",
		body: input
	});
}
function createInformationRequest(id, input) {
	return apiFetch(`${BASE}/applications/${id}/requests/`, {
		method: "POST",
		body: input
	});
}
function listRequests(query = {}) {
	return apiFetch(`${BASE}/requests/`, { query });
}
function respondToRequest(id, input) {
	return apiFetch(`${BASE}/requests/${id}/responses/`, {
		method: "POST",
		body: input
	});
}
function reviewRequestResponse(id, input) {
	return apiFetch(`${BASE}/requests/${id}/review-response/`, {
		method: "POST",
		body: input
	});
}
/**
* Close a request the reviewer no longer needs answered (the evidence arrived
* another way). Like an accepted response, it lets the application return to
* "under review" once nothing else is outstanding.
*/
function withdrawRequest(id, notes) {
	return apiFetch(`${BASE}/requests/${id}/withdraw/`, {
		method: "POST",
		body: { notes }
	});
}
function submitConditionEvidence(id, input) {
	return apiFetch(`${BASE}/conditions/${id}/evidence/`, {
		method: "POST",
		body: documentForm(input)
	});
}
/** Officer only. Needs every current piece of evidence accepted; never automatic. */
function resolveCondition(id, input) {
	return apiFetch(`${BASE}/conditions/${id}/resolve/`, {
		method: "POST",
		body: input
	});
}
/** Officer only. Attaches a current register document that arrived unlinked. */
function linkConditionEvidence(id, input) {
	return apiFetch(`${BASE}/conditions/${id}/link-evidence/`, {
		method: "POST",
		body: input
	});
}
function listRestrictions(query = {}) {
	return apiFetch(`${BASE}/restrictions/`, { query });
}
function listNotifications(query = {}) {
	return apiFetch(`${BASE}/notifications/`, { query });
}
function markNotificationRead(id) {
	return apiFetch(`${BASE}/notifications/${id}/mark-read/`, { method: "POST" });
}
function listReports(query = {}) {
	return apiFetch(`${BASE}/reports/`, { query });
}
/** Compile a CSV register export and store it. Spans every company the caller can see. */
function generateLogisticsReport() {
	return apiFetch(`${BASE}/reports/`, { method: "POST" });
}
function reportDownloadUrl(id) {
	return `${BASE}/reports/${id}/download/`;
}
function fetchMe(signal) {
	return apiFetch(`${BASE}/me/`, { signal });
}
function fetchLogisticsDashboard(signal) {
	return apiFetch(`${BASE}/dashboard/`, { signal });
}
function fetchAudit(signal) {
	return apiFetch(`${BASE}/audit/`, { signal });
}
/**
* Cache keys for the logistics register. Everything hangs off one
* "logistics" root so a write can invalidate the whole vertical at once:
* a decision, for instance, moves the application, the company's dashboard
* row and the notification feed all together.
*/
var logisticsKeys = {
	root: ["logistics"],
	me: ["logistics", "me"],
	dashboard: ["logistics", "dashboard"],
	risk: ["logistics", "risk"],
	audit: ["logistics", "audit"],
	companies: (query = {}) => [
		"logistics",
		"companies",
		query
	],
	company: (id) => [
		"logistics",
		"company",
		id
	],
	locations: (query = {}) => [
		"logistics",
		"locations",
		query
	],
	vehicles: (query = {}) => [
		"logistics",
		"vehicles",
		query
	],
	drivers: (query = {}) => [
		"logistics",
		"drivers",
		query
	],
	accessGrants: (query = {}) => [
		"logistics",
		"access-grants",
		query
	],
	applications: (query = {}) => [
		"logistics",
		"applications",
		query
	],
	application: (id) => [
		"logistics",
		"application",
		id
	],
	applicationDocuments: (id) => [
		"logistics",
		"application",
		id,
		"documents"
	],
	applicationRequests: (id) => [
		"logistics",
		"application",
		id,
		"requests"
	],
	applicationConditions: (id) => [
		"logistics",
		"application",
		id,
		"conditions"
	],
	applicationActivity: (id) => [
		"logistics",
		"application",
		id,
		"activity"
	],
	documents: (query = {}) => [
		"logistics",
		"documents",
		query
	],
	documentNotes: (id) => [
		"logistics",
		"document",
		id,
		"notes"
	],
	expiringDocuments: [
		"logistics",
		"documents",
		"expiring"
	],
	requests: (query = {}) => [
		"logistics",
		"requests",
		query
	],
	conditions: (query = {}) => [
		"logistics",
		"conditions",
		query
	],
	restrictions: (query = {}) => [
		"logistics",
		"restrictions",
		query
	],
	notifications: (query = {}) => [
		"logistics",
		"notifications",
		query
	],
	alerts: (query = {}) => [
		"logistics",
		"alerts",
		query
	],
	reports: (query = {}) => [
		"logistics",
		"reports",
		query
	]
};
/** Lists are large and change slowly; a dashboard remount shouldn't refetch all of them. */
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
/**
* Every page of a register list. The API caps a page at 100 rows, and the
* screens filter and count over the whole set, so stopping at the first page
* silently dropped companies, documents and requests once the register grew
* (newest uploads first, so a reviewer stopped seeing older companies' files,
* and companies past "M" never appeared). A caller asking for a specific page
* still gets just that page.
*/
async function allPages(fetchPage, query) {
	const first = await fetchPage(query);
	if (query.page !== void 0 || !first.next) return first;
	const results = [...first.results];
	let next = first.next;
	for (let page = 2; next && results.length < first.count && page <= 50; page++) {
		const batch = await fetchPage({
			...query,
			page
		});
		results.push(...batch.results);
		next = batch.next;
	}
	return {
		...first,
		next: null,
		previous: null,
		results
	};
}
function invalidateLogistics(queryClient) {
	queryClient.invalidateQueries({ queryKey: logisticsKeys.root });
}
function useLogisticsMe() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.me,
		queryFn: ({ signal }) => fetchMe(signal),
		enabled: hasTokens,
		staleTime: 3e5,
		retry: false
	});
}
function useLogisticsDashboard() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.dashboard,
		queryFn: ({ signal }) => fetchLogisticsDashboard(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsAudit() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.audit,
		queryFn: ({ signal }) => fetchAudit(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsCompanies(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.companies(query),
		queryFn: () => allPages(listCompanies, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsVehicles(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.vehicles(query),
		queryFn: () => allPages(listVehicles, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsDrivers(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.drivers(query),
		queryFn: () => allPages(listDrivers, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.applications(query),
		queryFn: () => allPages(listApplications, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsDocuments(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.documents(query),
		queryFn: () => allPages(listLogisticsDocuments, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useDocumentNotes(id) {
	return useQuery({
		queryKey: logisticsKeys.documentNotes(id ?? "none"),
		queryFn: () => listDocumentNotes(id),
		enabled: Boolean(id)
	});
}
function useLogisticsRequests(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.requests(query),
		queryFn: () => allPages(listRequests, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsRestrictions(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.restrictions(query),
		queryFn: () => allPages(listRestrictions, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsNotifications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.notifications(query),
		queryFn: () => allPages(listNotifications, query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLogisticsReports(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: logisticsKeys.reports(query),
		queryFn: () => listReports(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useCreateCompany() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createCompany(input),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useUpdateCompany() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateCompany(input.id, input.patch),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useCreateVehicle() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createVehicle(input),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useUpdateVehicle() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateVehicle(input.id, input.patch),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useCreateDriver() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createDriver(input),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useUpdateDriver() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateDriver(input.id, input.patch),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useCreateApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createApplication(input),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useSaveLogisticsApplicationSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => saveLogisticsApplicationSection(input.id, input.key, input.data),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useReviewLogisticsApplicationSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewLogisticsApplicationSection(input.id, input.key, {
			status: input.status,
			score: input.score,
			notes: input.notes,
			applicable: input.applicable
		}),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useAssignReviewer() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => assignReviewer(input.id, input.reviewer),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useStartReview() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => startReview(id),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useSubmitLogisticsApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => submitLogisticsApplication(id),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useDecideApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideApplication(input.id, {
			status: input.status,
			rationale: input.rationale,
			conditions: input.conditions
		}),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useUploadLogisticsApplicationDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return uploadLogisticsApplicationDocument(id, rest);
		},
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useReviewDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewDocument(input.id, {
			status: input.status,
			notes: input.notes
		}),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useAddDocumentNote() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => addDocumentNote(input.id, {
			body: input.body,
			internal: input.internal
		}),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useCreateInformationRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return createInformationRequest(id, rest);
		},
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useRespondToRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => respondToRequest(input.id, {
			message: input.message,
			documents: input.documents
		}),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useReviewRequestResponse() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewRequestResponse(input.id, {
			accepted: input.accepted,
			notes: input.notes
		}),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useWithdrawRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => withdrawRequest(input.id, input.notes),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useSubmitConditionEvidence() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return submitConditionEvidence(id, rest);
		},
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useResolveCondition() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => resolveCondition(input.id, { notes: input.notes }),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useLinkConditionEvidence() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => linkConditionEvidence(input.id, { document: input.document }),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useMarkNotificationRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => markNotificationRead(id),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
function useGenerateLogisticsReport() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => generateLogisticsReport(),
		onSuccess: () => invalidateLogistics(queryClient)
	});
}
//#endregion
export { useReviewLogisticsApplicationSection as A, useWithdrawRequest as B, useLogisticsRequests as C, useResolveCondition as D, useMarkNotificationRead as E, useSubmitLogisticsApplication as F, useUpdateCompany as I, useUpdateDriver as L, useSaveLogisticsApplicationSection as M, useStartReview as N, useRespondToRequest as O, useSubmitConditionEvidence as P, useUpdateVehicle as R, useLogisticsReports as S, useLogisticsVehicles as T, useLogisticsDashboard as _, useCreateApplication as a, useLogisticsMe as b, useCreateInformationRequest as c, useDocumentNotes as d, useGenerateLogisticsReport as f, useLogisticsCompanies as g, useLogisticsAudit as h, useAssignReviewer as i, useReviewRequestResponse as j, useReviewDocument as k, useCreateVehicle as l, useLogisticsApplications as m, reportDownloadUrl as n, useCreateCompany as o, useLinkConditionEvidence as p, useAddDocumentNote as r, useCreateDriver as s, documentDownloadUrl as t, useDecideApplication as u, useLogisticsDocuments as v, useLogisticsRestrictions as w, useLogisticsNotifications as x, useLogisticsDrivers as y, useUploadLogisticsApplicationDocument as z };
