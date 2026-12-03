import { a as apiFetchBlob, i as apiFetch, o as apiUrl } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, r as useQueries, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining-queries-CklOos_r.js
var BASE = "/mining";
/**
* What this caller may actually do. Derived server-side from organisation
* membership, so the UI can gate actions against real permissions rather
* than a locally chosen role.
*/
function fetchMiningCapabilities(signal) {
	return apiFetch(`${BASE}/me/`, { signal });
}
function fetchMiningChecklist(signal) {
	return apiFetch(`${BASE}/checklist/`, { signal });
}
function fetchMiningDashboard(signal) {
	return apiFetch(`${BASE}/dashboard/`, { signal });
}
function listMineSites(query = {}) {
	return apiFetch(`${BASE}/sites/`, { query });
}
function getMineSite(id) {
	return apiFetch(`${BASE}/sites/${id}/`);
}
function updateMineSite(id, patch) {
	return apiFetch(`${BASE}/sites/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
/** Operator-side verdict on one evidence section. */
function reviewSiteSection(id, key, input) {
	return apiFetch(`${BASE}/sites/${id}/sections/${key}/review/`, {
		method: "POST",
		body: input
	});
}
function downloadSiteEvidenceUrl(siteId, evidenceId) {
	return `${BASE}/sites/${siteId}/evidence/${evidenceId}/download/`;
}
function listOrganisationProfiles(query = {}) {
	return apiFetch(`${BASE}/organisation-profiles/`, { query });
}
function listMiningNonConformities(query = {}) {
	return apiFetch(`${BASE}/non-conformities/`, { query });
}
function createMiningNonConformity(input) {
	return apiFetch(`${BASE}/non-conformities/`, {
		method: "POST",
		body: input
	});
}
/**
* Corrective-action evidence. Goes up as multipart when a file is attached, so
* the browser can set the boundary.
*/
function submitMiningNonConformityEvidence(id, input) {
	const { file, ...rest } = input;
	let body = rest;
	if (file) {
		const form = new FormData();
		for (const [key, value] of Object.entries(rest)) {
			if (value === void 0 || value === null) continue;
			form.append(key, String(value));
		}
		form.append("file", file);
		body = form;
	}
	return apiFetch(`${BASE}/non-conformities/${id}/submissions/`, {
		method: "POST",
		body
	});
}
/** Accept the latest submission and close, or reject it and reopen the finding. */
function closeMiningNonConformity(id, input) {
	return apiFetch(`${BASE}/non-conformities/${id}/close/`, {
		method: "POST",
		body: input
	});
}
function listMiningInspections(query = {}) {
	return apiFetch(`${BASE}/inspections/`, { query });
}
function createInspection(input) {
	return apiFetch(`${BASE}/inspections/`, {
		method: "POST",
		body: input
	});
}
function updateMiningInspection(id, patch) {
	return apiFetch(`${BASE}/inspections/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listMiningSamples(query = {}) {
	return apiFetch(`${BASE}/samples/`, { query });
}
function createSample(input) {
	return apiFetch(`${BASE}/samples/`, {
		method: "POST",
		body: input
	});
}
function updateSample(id, patch) {
	return apiFetch(`${BASE}/samples/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listEnvironmentalRecords(query = {}) {
	return apiFetch(`${BASE}/environmental-records/`, { query });
}
function createEnvironmentalRecord(input) {
	return apiFetch(`${BASE}/environmental-records/`, {
		method: "POST",
		body: input
	});
}
function updateEnvironmentalRecord(id, patch) {
	return apiFetch(`${BASE}/environmental-records/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listSafetyIncidents(query = {}) {
	return apiFetch(`${BASE}/safety-incidents/`, { query });
}
function createSafetyIncident(input) {
	return apiFetch(`${BASE}/safety-incidents/`, {
		method: "POST",
		body: input
	});
}
function updateSafetyIncident(id, patch) {
	return apiFetch(`${BASE}/safety-incidents/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listMiningApplications(query = {}) {
	return apiFetch(`${BASE}/applications/`, { query });
}
/**
* First caller to claim an application gets it; the backend rejects anyone
* after with a 409 "already_claimed" — assigned_to is read-only on the plain
* PATCH above specifically so this is the only way to change it.
*/
function claimApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/claim/`, { method: "POST" });
}
/** Only the current claimant or Beldium staff may call this — see the backend action. */
function releaseApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/release/`, { method: "POST" });
}
/**
* Verifies a claimed application. The backend refuses (409
* `application_not_ready`) until every submitted document is verified, and
* verifies the organisation too once nothing else is outstanding.
*/
function approveApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/approve/`, { method: "POST" });
}
/** Stage one of the review: verify the organisation that filed this claimed application. */
function verifyApplicationOrganisation(id) {
	return apiFetch(`${BASE}/applications/${id}/verify-organisation/`, { method: "POST" });
}
function rejectApplicationOrganisation(id, reason) {
	return apiFetch(`${BASE}/applications/${id}/reject-organisation/`, {
		method: "POST",
		body: { reason }
	});
}
function rejectApplication(id, reason) {
	return apiFetch(`${BASE}/applications/${id}/reject/`, {
		method: "POST",
		body: { reason }
	});
}
function listPendingReviews(query = {}) {
	return apiFetch(`${BASE}/pending-reviews/`, { query });
}
function updatePendingReview(id, patch) {
	return apiFetch(`${BASE}/pending-reviews/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listInfoRequests(query = {}) {
	return apiFetch(`${BASE}/info-requests/`, { query });
}
function createInfoRequest(input) {
	return apiFetch(`${BASE}/info-requests/`, {
		method: "POST",
		body: input
	});
}
/** The site's response. Closes the request server-side and stamps `response_at`. */
function respondToInfoRequest(id, input) {
	return apiFetch(`${BASE}/info-requests/${id}/respond/`, {
		method: "POST",
		body: input
	});
}
/** The desk accepts the response and closes the request. */
function closeInfoRequest(id) {
	return apiFetch(`${BASE}/info-requests/${id}/close/`, { method: "POST" });
}
function listLicences(query = {}) {
	return apiFetch(`${BASE}/licences/`, { query });
}
/** Everything already expired or lapsing inside the register's warning window. */
function listExpiringLicences() {
	return apiFetch(`${BASE}/licences/expiring/`);
}
/** Multipart when a file accompanies the licence record. */
function uploadLicence(input) {
	const { file, ...rest } = input;
	const form = new FormData();
	for (const [key, value] of Object.entries(rest)) {
		if (value === void 0 || value === null) continue;
		form.append(key, String(value));
	}
	if (file) form.append("file", file);
	return apiFetch(`${BASE}/licences/`, {
		method: "POST",
		body: form
	});
}
function downloadLicenceUrl(id) {
	return `${BASE}/licences/${id}/download/`;
}
function listMiningDocuments(query = {}) {
	return apiFetch(`${BASE}/documents/`, { query });
}
function uploadMiningDocument(input) {
	const { file, ...rest } = input;
	const form = new FormData();
	for (const [key, value] of Object.entries(rest)) {
		if (value === void 0 || value === null) continue;
		form.append(key, String(value));
	}
	form.append("file", file);
	return apiFetch(`${BASE}/documents/`, {
		method: "POST",
		body: form
	});
}
/**
* Accept or reject a document. Separate from `status`'s expiry-derived states.
* A rejection opens an information request against the document, which the
* miner answers by uploading its replacement; `notes` is what they are told.
*/
function reviewMiningDocument(id, input) {
	return apiFetch(`${BASE}/documents/${id}/review/`, {
		method: "POST",
		body: input
	});
}
function downloadDocumentUrl(id) {
	return `${BASE}/documents/${id}/download/`;
}
/**
* Streams a PDF rather than returning JSON; the caller is expected to open
* this as a download link / new tab rather than route it through `apiFetch`.
*/
function miningReportUrl(input) {
	const params = new URLSearchParams();
	params.set("kind", input.kind);
	if (input.scope) params.set("scope", input.scope);
	if (input.period) params.set("period", input.period);
	return `${BASE}/reports/?${params.toString()}`;
}
/** The register-wide trail. Operator/regulator only; it spans organisations. */
function listMiningAudit(query = {}) {
	return apiFetch(`${BASE}/audit/`, { query });
}
function listOrganisationVerification() {
	return apiFetch(`${BASE}/organisation-verification/`);
}
function listProductionRecords(query = {}) {
	return apiFetch(`${BASE}/production/`, { query });
}
function createProductionRecord(input) {
	return apiFetch(`${BASE}/production/`, {
		method: "POST",
		body: input
	});
}
function deleteProductionRecord(id) {
	return apiFetch(`${BASE}/production/${id}/`, { method: "DELETE" });
}
function listInventoryItems(query = {}) {
	return apiFetch(`${BASE}/inventory/`, { query });
}
function createInventoryItem(input) {
	return apiFetch(`${BASE}/inventory/`, {
		method: "POST",
		body: input
	});
}
function updateInventoryItem(id, patch) {
	return apiFetch(`${BASE}/inventory/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function deleteInventoryItem(id) {
	return apiFetch(`${BASE}/inventory/${id}/`, { method: "DELETE" });
}
/** The four report kinds `mining/reports.py` compiles. */
var MINING_REPORT_KINDS = [
	{
		kind: "national_compliance",
		label: "National compliance summary"
	},
	{
		kind: "environmental_exceedances",
		label: "Environmental exceedance summary"
	},
	{
		kind: "inspection_programme",
		label: "Inspection programme review"
	},
	{
		kind: "non_conformity_register",
		label: "Non-conformity register"
	}
];
var MINING_REPORT_PERIODS = [
	{
		value: "last_month",
		label: "Last month"
	},
	{
		value: "last_quarter",
		label: "Last quarter"
	},
	{
		value: "year_to_date",
		label: "Year to date"
	},
	{
		value: "all_time",
		label: "All time"
	}
];
/** Compile a report and hand back the PDF. Desk and regulator only. */
function downloadMiningReport(input) {
	return apiFetchBlob(apiUrl(miningReportUrl(input)));
}
/**
* Cache keys for the mining register. Everything hangs off one "mining" root
* so a write with a wide ripple (a section verdict, a decision) can
* invalidate the whole vertical at once, same as `processingKeys`.
*/
var miningKeys = {
	root: ["mining"],
	capabilities: ["mining", "capabilities"],
	dashboard: ["mining", "dashboard"],
	checklist: ["mining", "checklist"],
	sites: (query = {}) => [
		"mining",
		"sites",
		query
	],
	site: (id) => [
		"mining",
		"site",
		id
	],
	siteActivity: (id, page) => [
		"mining",
		"site",
		id,
		"activity",
		page ?? 1
	],
	organisationProfiles: (query = {}) => [
		"mining",
		"organisation-profiles",
		query
	],
	nonConformities: (query = {}) => [
		"mining",
		"non-conformities",
		query
	],
	inspections: (query = {}) => [
		"mining",
		"inspections",
		query
	],
	samples: (query = {}) => [
		"mining",
		"samples",
		query
	],
	environmentalRecords: (query = {}) => [
		"mining",
		"environmental-records",
		query
	],
	safetyIncidents: (query = {}) => [
		"mining",
		"safety-incidents",
		query
	],
	equipment: (query = {}) => [
		"mining",
		"equipment",
		query
	],
	applications: (query = {}) => [
		"mining",
		"applications",
		query
	],
	pendingReviews: (query = {}) => [
		"mining",
		"pending-reviews",
		query
	],
	infoRequests: (query = {}) => [
		"mining",
		"info-requests",
		query
	],
	licences: (query = {}) => [
		"mining",
		"licences",
		query
	],
	expiringLicences: [
		"mining",
		"licences",
		"expiring"
	],
	documents: (query = {}) => [
		"mining",
		"documents",
		query
	],
	audit: (query = {}) => [
		"mining",
		"audit",
		query
	],
	production: (query = {}) => [
		"mining",
		"production",
		query
	],
	inventory: (query = {}) => [
		"mining",
		"inventory",
		query
	]
};
/** Lists are large and change slowly; a dashboard remount shouldn't refetch all of them. */
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function invalidateMining(queryClient) {
	queryClient.invalidateQueries({ queryKey: miningKeys.root });
}
function useMiningCapabilities() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.capabilities,
		queryFn: ({ signal }) => fetchMiningCapabilities(signal),
		enabled: hasTokens,
		staleTime: 3e5,
		retry: false
	});
}
/** The checklist rarely changes; hold it for the length of a session. */
function useMiningChecklist() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.checklist,
		queryFn: ({ signal }) => fetchMiningChecklist(signal),
		enabled: hasTokens,
		staleTime: 18e5
	});
}
function useMiningDashboard() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.dashboard,
		queryFn: ({ signal }) => fetchMiningDashboard(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMineSites(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.sites(query),
		queryFn: () => listMineSites(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
/** The detail read: the only response carrying the ten evidence sections. */
function useMineSite(id) {
	return useQuery({
		queryKey: miningKeys.site(id ?? "none"),
		queryFn: () => getMineSite(id),
		enabled: Boolean(id)
	});
}
function useOrganisationProfiles(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.organisationProfiles(query),
		queryFn: () => listOrganisationProfiles(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMiningNonConformities(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.nonConformities(query),
		queryFn: () => listMiningNonConformities(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMiningInspections(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.inspections(query),
		queryFn: () => listMiningInspections(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMiningSamples(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.samples(query),
		queryFn: () => listMiningSamples(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useEnvironmentalRecords(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.environmentalRecords(query),
		queryFn: () => listEnvironmentalRecords(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useSafetyIncidents(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.safetyIncidents(query),
		queryFn: () => listSafetyIncidents(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
var APPLICATIONS_POLL_INTERVAL = 15e3;
function useMiningApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.applications(query),
		queryFn: () => listMiningApplications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME,
		refetchInterval: hasTokens ? APPLICATIONS_POLL_INTERVAL : false
	});
}
function useClaimApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => claimApplication(id),
		onSettled: () => invalidateMining(queryClient)
	});
}
function useReleaseApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => releaseApplication(id),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useApproveApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => approveApplication(id),
		onSuccess: () => {
			invalidateMining(queryClient);
			queryClient.invalidateQueries({ queryKey: ["organisations"] });
		}
	});
}
function useVerifyApplicationOrganisation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => verifyApplicationOrganisation(id),
		onSuccess: () => {
			invalidateMining(queryClient);
			queryClient.invalidateQueries({ queryKey: ["organisations"] });
		}
	});
}
function useRejectApplicationOrganisation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => rejectApplicationOrganisation(input.id, input.reason),
		onSuccess: () => {
			invalidateMining(queryClient);
			queryClient.invalidateQueries({ queryKey: ["organisations"] });
		}
	});
}
function useRejectApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => rejectApplication(input.id, input.reason),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function usePendingReviews(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.pendingReviews(query),
		queryFn: () => listPendingReviews(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useInfoRequests(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.infoRequests(query),
		queryFn: () => listInfoRequests(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useLicences(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.licences(query),
		queryFn: () => listLicences(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExpiringLicences() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.expiringLicences,
		queryFn: () => listExpiringLicences(),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMiningDocuments(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.documents(query),
		queryFn: () => listMiningDocuments(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
/**
* Every document and licence filed against any of these sites. A miner's
* application files organisation-level papers (incorporation, tax, EMP…)
* against its first site only, so a reviewer looking at any one site needs
* the whole organisation's set to see what was submitted.
*/
function useSiteFiles(siteIds) {
	const hasTokens = useHasTokens();
	const documents = useQueries({ queries: siteIds.map((site) => {
		const query = {
			...FULL_PAGE,
			site
		};
		return {
			queryKey: miningKeys.documents(query),
			queryFn: () => listMiningDocuments(query),
			enabled: hasTokens,
			staleTime: LIST_STALE_TIME
		};
	}) });
	const licences = useQueries({ queries: siteIds.map((site) => {
		const query = {
			...FULL_PAGE,
			site
		};
		return {
			queryKey: miningKeys.licences(query),
			queryFn: () => listLicences(query),
			enabled: hasTokens,
			staleTime: LIST_STALE_TIME
		};
	}) });
	return {
		documents: documents.flatMap((q) => q.data?.results ?? []),
		licences: licences.flatMap((q) => q.data?.results ?? []),
		isLoading: [...documents, ...licences].some((q) => q.isPending && hasTokens)
	};
}
function useMiningAudit(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.audit(query),
		queryFn: () => listMiningAudit(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useUpdateMineSite() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateMineSite(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useReviewSiteSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewSiteSection(input.id, input.key, {
			status: input.status,
			note: input.note,
			score: input.score
		}),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCreateMiningNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createMiningNonConformity(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useSubmitMiningNonConformityEvidence() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => submitMiningNonConformityEvidence(input.id, {
			message: input.message,
			file: input.file
		}),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCloseMiningNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => closeMiningNonConformity(input.id, {
			accept: input.accept,
			note: input.note
		}),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCreateInspection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createInspection(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUpdateMiningInspection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateMiningInspection(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCreateSample() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createSample(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUpdateSample() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateSample(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCreateEnvironmentalRecord() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createEnvironmentalRecord(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUpdateEnvironmentalRecord() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateEnvironmentalRecord(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCreateSafetyIncident() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createSafetyIncident(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUpdateSafetyIncident() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateSafetyIncident(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUpdatePendingReview() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updatePendingReview(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCreateInfoRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createInfoRequest(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useRespondToInfoRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => respondToInfoRequest(input.id, { message: input.message }),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useCloseInfoRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => closeInfoRequest(id),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUploadLicence() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => uploadLicence(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUploadMiningDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => uploadMiningDocument(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useReviewMiningDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewMiningDocument(input.id, {
			status: input.status,
			...input.notes ? { notes: input.notes } : {}
		}),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useOrganisationVerification() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: [...miningKeys.root, "organisation-verification"],
		queryFn: () => listOrganisationVerification(),
		enabled: hasTokens
	});
}
function useProductionRecords(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.production(query),
		queryFn: () => listProductionRecords(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useCreateProductionRecord() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createProductionRecord(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useDeleteProductionRecord() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => deleteProductionRecord(id),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useInventoryItems(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: miningKeys.inventory(query),
		queryFn: () => listInventoryItems(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useCreateInventoryItem() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createInventoryItem(input),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useUpdateInventoryItem() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateInventoryItem(input.id, input.patch),
		onSuccess: () => invalidateMining(queryClient)
	});
}
function useDeleteInventoryItem() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => deleteInventoryItem(id),
		onSuccess: () => invalidateMining(queryClient)
	});
}
//#endregion
export { useUpdateInventoryItem as $, useMiningApplications as A, useOrganisationVerification as B, useEnvironmentalRecords as C, useLicences as D, useInventoryItems as E, useMiningDocuments as F, useReleaseApplication as G, useProductionRecords as H, useMiningInspections as I, useReviewSiteSection as J, useRespondToInfoRequest as K, useMiningNonConformities as L, useMiningCapabilities as M, useMiningChecklist as N, useMineSite as O, useMiningDashboard as P, useUpdateEnvironmentalRecord as Q, useMiningSamples as R, useDeleteProductionRecord as S, useInfoRequests as T, useRejectApplication as U, usePendingReviews as V, useRejectApplicationOrganisation as W, useSiteFiles as X, useSafetyIncidents as Y, useSubmitMiningNonConformityEvidence as Z, useCreateMiningNonConformity as _, downloadMiningReport as a, useUploadLicence as at, useCreateSample as b, miningKeys as c, useCloseInfoRequest as d, useUpdateMineSite as et, useCloseMiningNonConformity as f, useCreateInventoryItem as g, useCreateInspection as h, downloadLicenceUrl as i, useUpdateSample as it, useMiningAudit as j, useMineSites as k, useApproveApplication as l, useCreateInfoRequest as m, MINING_REPORT_PERIODS as n, useUpdatePendingReview as nt, downloadSiteEvidenceUrl as o, useUploadMiningDocument as ot, useCreateEnvironmentalRecord as p, useReviewMiningDocument as q, downloadDocumentUrl as r, useUpdateSafetyIncident as rt, getMineSite as s, useVerifyApplicationOrganisation as st, MINING_REPORT_KINDS as t, useUpdateMiningInspection as tt, useClaimApplication as u, useCreateProductionRecord as v, useExpiringLicences as w, useDeleteInventoryItem as x, useCreateSafetyIncident as y, useOrganisationProfiles as z };
