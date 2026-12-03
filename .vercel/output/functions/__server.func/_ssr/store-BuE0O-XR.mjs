import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as apiFetch, t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens, U as useCurrentUser } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-BuE0O-XR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE = "/warehousing";
var FULL_PAGE$1 = { page_size: 100 };
var WAREHOUSING_DOMAIN_KEYS = [
	"operator",
	"facility",
	"storage",
	"inventory",
	"safety",
	"quality",
	"equipment",
	"logistics"
];
var WAREHOUSING_DOMAIN_LABELS = {
	operator: "Warehouse operator",
	facility: "Facility and location",
	storage: "Storage controls",
	inventory: "Inventory traceability",
	safety: "Fire, HSE and security",
	quality: "Quality assurance",
	equipment: "Equipment calibration",
	logistics: "Inbound and outbound logistics"
};
function listWarehousingIncidents(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/incidents/`, { query });
}
function createWarehousingIncident(input) {
	return apiFetch(`${BASE}/incidents/`, {
		method: "POST",
		body: input
	});
}
function closeWarehousingIncident(id, notes) {
	return apiFetch(`${BASE}/incidents/${id}/close/`, {
		method: "POST",
		body: { notes }
	});
}
function listWarehousingReleaseRequests(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/release-requests/`, { query });
}
function createWarehousingReleaseRequest(input) {
	return apiFetch(`${BASE}/release-requests/`, {
		method: "POST",
		body: input
	});
}
function decideWarehousingRelease(id, input) {
	return apiFetch(`${BASE}/release-requests/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function listWarehousingMonitoringAlerts(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/monitoring-alerts/`, { query });
}
function createWarehousingMonitoringAlert(input) {
	return apiFetch(`${BASE}/monitoring-alerts/`, {
		method: "POST",
		body: input
	});
}
function resolveWarehousingMonitoringAlert(id) {
	return apiFetch(`${BASE}/monitoring-alerts/${id}/resolve/`, { method: "POST" });
}
function listWarehousingInspectors(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/inspectors/`, { query });
}
function createWarehousingInspector(input) {
	return apiFetch(`${BASE}/inspectors/`, {
		method: "POST",
		body: input
	});
}
function listWarehousingCertificates(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/certificates/`, { query });
}
function fetchWarehousingCapabilities(signal) {
	return apiFetch(`${BASE}/me/`, { signal });
}
function fetchWarehousingDashboard(signal) {
	return apiFetch(`${BASE}/dashboard/`, { signal });
}
function fetchWarehousingRisk(signal) {
	return apiFetch(`${BASE}/risk/`, { signal });
}
function fetchWarehousingAudit(signal) {
	return apiFetch(`${BASE}/audit/`, { signal });
}
function listWarehouses(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/warehouses/`, { query });
}
function updateWarehouse(id, patch) {
	return apiFetch(`${BASE}/warehouses/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listWarehousingFacilities(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/facilities/`, { query });
}
function createWarehousingFacility(input) {
	return apiFetch(`${BASE}/facilities/`, {
		method: "POST",
		body: input
	});
}
function updateWarehousingFacility(id, patch) {
	return apiFetch(`${BASE}/facilities/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listStorageZones(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/zones/`, { query });
}
function createStorageZone(input) {
	return apiFetch(`${BASE}/zones/`, {
		method: "POST",
		body: input
	});
}
function listInventoryLots(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/lots/`, { query });
}
function createInventoryLot(input) {
	return apiFetch(`${BASE}/lots/`, {
		method: "POST",
		body: input
	});
}
function updateInventoryLot(id, patch) {
	return apiFetch(`${BASE}/lots/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listWarehousingInspections(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/inspections/`, { query });
}
function createWarehousingInspection(input) {
	return apiFetch(`${BASE}/inspections/`, {
		method: "POST",
		body: input
	});
}
function updateWarehousingInspection(id, patch) {
	return apiFetch(`${BASE}/inspections/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listWarehousingApplications(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/applications/`, { query });
}
function createWarehousingApplication(warehouse) {
	return apiFetch(`${BASE}/applications/`, {
		method: "POST",
		body: { warehouse }
	});
}
/** Applicant-side save of one domain's answers. Returns it to `pending` review. */
function saveWarehousingSection(id, key, data) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/`, {
		method: "PATCH",
		body: { data }
	});
}
/** Desk-side verdict on one domain. */
function reviewWarehousingSection(id, key, input) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/review/`, {
		method: "POST",
		body: input
	});
}
function assignWarehousingReviewer(id, reviewer) {
	return apiFetch(`${BASE}/applications/${id}/assign-reviewer/`, {
		method: "POST",
		body: { reviewer }
	});
}
function startWarehousingReview(id) {
	return apiFetch(`${BASE}/applications/${id}/start-review/`, { method: "POST" });
}
/** Submit for review. Rejected while any domain is incomplete. */
function submitWarehousingApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/submit/`, { method: "POST" });
}
function decideWarehousingApplication(id, input) {
	return apiFetch(`${BASE}/applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function uploadWarehousingDocument(id, input) {
	const form = new FormData();
	for (const [key, value] of Object.entries(input)) {
		if (value === void 0 || value === null || value === "") continue;
		form.append(key, value);
	}
	return apiFetch(`${BASE}/applications/${id}/documents/`, {
		method: "POST",
		body: form
	});
}
function listWarehousingApplicationRequests(id) {
	return apiFetch(`${BASE}/applications/${id}/requests/`);
}
function createWarehousingRequest(id, input) {
	return apiFetch(`${BASE}/applications/${id}/requests/`, {
		method: "POST",
		body: input
	});
}
function respondToWarehousingRequest(requestId, input) {
	return apiFetch(`${BASE}/requests/${requestId}/responses/`, {
		method: "POST",
		body: input
	});
}
function reviewWarehousingRequestResponse(requestId, input) {
	return apiFetch(`${BASE}/requests/${requestId}/review-response/`, {
		method: "POST",
		body: input
	});
}
function createWarehousingCondition(id, input) {
	return apiFetch(`${BASE}/applications/${id}/conditions/`, {
		method: "POST",
		body: input
	});
}
function reviewWarehousingCondition(conditionId, notes) {
	return apiFetch(`${BASE}/conditions/${conditionId}/review/`, {
		method: "POST",
		body: { notes }
	});
}
function listWarehousingDocuments(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/documents/`, { query });
}
function listExpiringWarehousingDocuments() {
	return apiFetch(`${BASE}/documents/expiring/`);
}
function reviewWarehousingDocument(id, input) {
	return apiFetch(`${BASE}/documents/${id}/review/`, {
		method: "POST",
		body: input
	});
}
function listWarehousingNotifications(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/notifications/`, { query });
}
function markWarehousingNotificationRead(id) {
	return apiFetch(`${BASE}/notifications/${id}/mark-read/`, { method: "POST" });
}
function listWarehousingReports(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/reports/`, { query });
}
/** Compile a CSV register export across every warehouse the caller can see. */
function generateWarehousingReport() {
	return apiFetch(`${BASE}/reports/`, { method: "POST" });
}
/** Cache keys for the warehousing register. Every write invalidates the ["warehousing"] root. */
var warehousingKeys = {
	root: ["warehousing"],
	capabilities: ["warehousing", "capabilities"],
	dashboard: ["warehousing", "dashboard"],
	risk: ["warehousing", "risk"],
	audit: ["warehousing", "audit"],
	warehouses: (query = {}) => [
		"warehousing",
		"warehouses",
		query
	],
	facilities: (query = {}) => [
		"warehousing",
		"facilities",
		query
	],
	zones: (query = {}) => [
		"warehousing",
		"zones",
		query
	],
	lots: (query = {}) => [
		"warehousing",
		"lots",
		query
	],
	inspections: (query = {}) => [
		"warehousing",
		"inspections",
		query
	],
	grants: (query = {}) => [
		"warehousing",
		"grants",
		query
	],
	applications: (query = {}) => [
		"warehousing",
		"applications",
		query
	],
	application: (id) => [
		"warehousing",
		"application",
		id
	],
	applicationDocuments: (id) => [
		"warehousing",
		"application",
		id,
		"documents"
	],
	applicationRequests: (id) => [
		"warehousing",
		"application",
		id,
		"requests"
	],
	applicationConditions: (id) => [
		"warehousing",
		"application",
		id,
		"conditions"
	],
	applicationActivity: (id) => [
		"warehousing",
		"application",
		id,
		"activity"
	],
	documents: (query = {}) => [
		"warehousing",
		"documents",
		query
	],
	expiringDocuments: [
		"warehousing",
		"documents",
		"expiring"
	],
	requests: (query = {}) => [
		"warehousing",
		"requests",
		query
	],
	conditions: (query = {}) => [
		"warehousing",
		"conditions",
		query
	],
	notifications: (query = {}) => [
		"warehousing",
		"notifications",
		query
	],
	reports: (query = {}) => [
		"warehousing",
		"reports",
		query
	],
	incidents: (query = {}) => [
		"warehousing",
		"incidents",
		query
	],
	releaseRequests: (query = {}) => [
		"warehousing",
		"release-requests",
		query
	],
	monitoringAlerts: (query = {}) => [
		"warehousing",
		"monitoring-alerts",
		query
	],
	inspectors: (query = {}) => [
		"warehousing",
		"inspectors",
		query
	],
	certificates: (query = {}) => [
		"warehousing",
		"certificates",
		query
	]
};
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function invalidateWarehousing(queryClient) {
	queryClient.invalidateQueries({ queryKey: warehousingKeys.root });
}
function useWarehousingCapabilities() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.capabilities,
		queryFn: ({ signal }) => fetchWarehousingCapabilities(signal),
		enabled: hasTokens,
		staleTime: 3e5,
		retry: false
	});
}
function useWarehousingDashboard() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.dashboard,
		queryFn: ({ signal }) => fetchWarehousingDashboard(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingRisk() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.risk,
		queryFn: ({ signal }) => fetchWarehousingRisk(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingAudit() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.audit,
		queryFn: ({ signal }) => fetchWarehousingAudit(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehouses(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.warehouses(query),
		queryFn: () => listWarehouses(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingFacilities(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.facilities(query),
		queryFn: () => listWarehousingFacilities(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useStorageZones(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.zones(query),
		queryFn: () => listStorageZones(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useInventoryLots(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.lots(query),
		queryFn: () => listInventoryLots(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingInspections(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.inspections(query),
		queryFn: () => listWarehousingInspections(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.applications(query),
		queryFn: () => listWarehousingApplications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingApplicationRequests(id) {
	return useQuery({
		queryKey: warehousingKeys.applicationRequests(id ?? "none"),
		queryFn: () => listWarehousingApplicationRequests(id),
		enabled: Boolean(id)
	});
}
function useWarehousingDocuments(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.documents(query),
		queryFn: () => listWarehousingDocuments(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExpiringWarehousingDocuments() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.expiringDocuments,
		queryFn: () => listExpiringWarehousingDocuments(),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingNotifications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.notifications(query),
		queryFn: () => listWarehousingNotifications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingReports(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.reports(query),
		queryFn: () => listWarehousingReports(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingIncidents(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.incidents(query),
		queryFn: () => listWarehousingIncidents(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingReleaseRequests(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.releaseRequests(query),
		queryFn: () => listWarehousingReleaseRequests(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingMonitoringAlerts(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.monitoringAlerts(query),
		queryFn: () => listWarehousingMonitoringAlerts(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingInspectors(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.inspectors(query),
		queryFn: () => listWarehousingInspectors(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useWarehousingCertificates(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: warehousingKeys.certificates(query),
		queryFn: () => listWarehousingCertificates(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useCreateWarehousingIncident() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createWarehousingIncident(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCloseWarehousingIncident() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => closeWarehousingIncident(input.id, input.notes),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingReleaseRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createWarehousingReleaseRequest(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useDecideWarehousingRelease() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return decideWarehousingRelease(id, rest);
		},
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingMonitoringAlert() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createWarehousingMonitoringAlert(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useResolveWarehousingMonitoringAlert() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => resolveWarehousingMonitoringAlert(id),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingInspector() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createWarehousingInspector(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (warehouse) => createWarehousingApplication(warehouse),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useUpdateWarehouse() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateWarehouse(input.id, input.patch),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingFacility() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createWarehousingFacility(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useUpdateWarehousingFacility() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateWarehousingFacility(input.id, input.patch),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateStorageZone() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createStorageZone(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateInventoryLot() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createInventoryLot(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useUpdateInventoryLot() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateInventoryLot(input.id, input.patch),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingInspection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createWarehousingInspection(input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useUpdateWarehousingInspection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateWarehousingInspection(input.id, input.patch),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useSaveWarehousingSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => saveWarehousingSection(input.id, input.key, input.data),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useReviewWarehousingSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewWarehousingSection(input.id, input.key, {
			status: input.status,
			score: input.score,
			notes: input.notes,
			applicable: input.applicable
		}),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useAssignWarehousingReviewer() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => assignWarehousingReviewer(input.id, input.reviewer),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useStartWarehousingReview() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => startWarehousingReview(id),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useSubmitWarehousingApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => submitWarehousingApplication(id),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useDecideWarehousingApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideWarehousingApplication(input.id, input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useUploadWarehousingDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return uploadWarehousingDocument(id, rest);
		},
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return createWarehousingRequest(id, rest);
		},
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useRespondToWarehousingRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => respondToWarehousingRequest(input.requestId, input),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useReviewWarehousingRequestResponse() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewWarehousingRequestResponse(input.requestId, {
			accepted: input.accepted,
			notes: input.notes
		}),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useCreateWarehousingCondition() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return createWarehousingCondition(id, rest);
		},
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useReviewWarehousingCondition() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewWarehousingCondition(input.conditionId, input.notes),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useReviewWarehousingDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewWarehousingDocument(input.id, {
			status: input.status,
			notes: input.notes
		}),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useMarkWarehousingNotificationRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => markWarehousingNotificationRead(id),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function useGenerateWarehousingReport() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => generateWarehousingReport(),
		onSuccess: () => invalidateWarehousing(queryClient)
	});
}
function initialsOf(name) {
	const parts = name.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "??";
	return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
var DemoContext = import_react.createContext(null);
var EMPTY_LIST = { results: [] };
function DemoProvider({ children, role, onSignOut }) {
	const currentUser = useCurrentUser();
	const capabilities = useWarehousingCapabilities();
	const warehouses = useWarehouses();
	const facilities = useWarehousingFacilities();
	const zones = useStorageZones();
	const lots = useInventoryLots();
	const inspections = useWarehousingInspections();
	const applications = useWarehousingApplications();
	const documents = useWarehousingDocuments();
	const notifications = useWarehousingNotifications();
	const expiringDocuments = useExpiringWarehousingDocuments();
	const incidents = useWarehousingIncidents();
	const releaseRequests = useWarehousingReleaseRequests();
	const monitoringAlerts = useWarehousingMonitoringAlerts();
	const certificates = useWarehousingCertificates();
	const dashboard = useWarehousingDashboard();
	const risk = useWarehousingRisk();
	const audit = useWarehousingAudit();
	const createApplicationFor = useCreateWarehousingApplication();
	const saveSectionFor = useSaveWarehousingSection();
	const reviewSectionFor = useReviewWarehousingSection();
	const assignReviewerFor = useAssignWarehousingReviewer();
	const startReviewFor = useStartWarehousingReview();
	const submitApplicationFor = useSubmitWarehousingApplication();
	const decideFor = useDecideWarehousingApplication();
	const uploadDocumentFor = useUploadWarehousingDocument();
	const reviewDocumentFor = useReviewWarehousingDocument();
	const createRequestFor = useCreateWarehousingRequest();
	const respondToRequestFor = useRespondToWarehousingRequest();
	const reviewRequestResponseFor = useReviewWarehousingRequestResponse();
	const createConditionFor = useCreateWarehousingCondition();
	const reviewConditionFor = useReviewWarehousingCondition();
	const markNotificationReadFor = useMarkWarehousingNotificationRead();
	const generateReportFor = useGenerateWarehousingReport();
	const createFacilityFor = useCreateWarehousingFacility();
	const createZoneFor = useCreateStorageZone();
	const createLotFor = useCreateInventoryLot();
	const updateLotFor = useUpdateInventoryLot();
	const createInspectionFor = useCreateWarehousingInspection();
	const updateInspectionFor = useUpdateWarehousingInspection();
	const reportIncidentFor = useCreateWarehousingIncident();
	const closeIncidentFor = useCloseWarehousingIncident();
	const requestReleaseFor = useCreateWarehousingReleaseRequest();
	const decideReleaseFor = useDecideWarehousingRelease();
	const myWarehouseId = import_react.useMemo(() => {
		return (capabilities.data?.warehouses.find((w) => w.can_edit))?.id ?? capabilities.data?.warehouses[0]?.id ?? null;
	}, [capabilities.data]);
	const user = import_react.useMemo(() => {
		const account = currentUser.data;
		if (!account) return null;
		const name = [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email;
		return {
			id: account.id,
			name,
			initials: initialsOf(name),
			role,
			warehouseId: myWarehouseId ?? void 0
		};
	}, [
		currentUser.data,
		role,
		myWarehouseId
	]);
	const warehouseRows = (warehouses.data ?? EMPTY_LIST).results;
	const facilityRows = (facilities.data ?? EMPTY_LIST).results;
	const zoneRows = (zones.data ?? EMPTY_LIST).results;
	const lotRows = (lots.data ?? EMPTY_LIST).results;
	const inspectionRows = (inspections.data ?? EMPTY_LIST).results;
	const applicationRows = (applications.data ?? EMPTY_LIST).results;
	const documentRows = (documents.data ?? EMPTY_LIST).results;
	const notificationRows = (notifications.data ?? EMPTY_LIST).results;
	const incidentRows = (incidents.data ?? EMPTY_LIST).results;
	const releaseRequestRows = (releaseRequests.data ?? EMPTY_LIST).results;
	const monitoringAlertRows = (monitoringAlerts.data ?? EMPTY_LIST).results;
	const certificateRows = (certificates.data ?? EMPTY_LIST).results;
	const myWarehouse = import_react.useMemo(() => warehouseRows.find((w) => w.id === myWarehouseId) ?? null, [warehouseRows, myWarehouseId]);
	const myApplication = import_react.useMemo(() => applicationRows.find((a) => a.warehouse === myWarehouseId) ?? null, [applicationRows, myWarehouseId]);
	const state = {
		warehouses: warehouseRows,
		facilities: facilityRows,
		zones: zoneRows,
		lots: lotRows,
		inspections: inspectionRows,
		applications: applicationRows,
		documents: documentRows,
		notifications: notificationRows,
		incidents: incidentRows,
		releaseRequests: releaseRequestRows,
		monitoringAlerts: monitoringAlertRows,
		certificates: certificateRows
	};
	const queries = [
		currentUser,
		capabilities,
		warehouses,
		applications,
		dashboard
	];
	const isLoading = queries.some((query) => query.isPending);
	const firstError = queries.map((query) => query.error).find(Boolean) ?? null;
	const value = {
		roleId: role,
		signOut: onSignOut,
		user,
		state,
		myWarehouse,
		myApplication,
		dashboard: dashboard.data,
		risk: risk.data,
		audit: audit.data,
		expiringDocuments: expiringDocuments.data ?? [],
		createApplication: async (warehouseId) => {
			return (await createApplicationFor.mutateAsync(warehouseId)).id;
		},
		saveSection: (appId, key, data) => {
			saveSectionFor.mutateAsync({
				id: appId,
				key,
				data
			});
		},
		reviewSection: (appId, key, input) => {
			reviewSectionFor.mutateAsync({
				id: appId,
				key,
				...input
			});
		},
		assignReviewer: (appId, reviewer) => {
			assignReviewerFor.mutateAsync({
				id: appId,
				reviewer
			});
		},
		startReview: (appId) => {
			startReviewFor.mutateAsync(appId);
		},
		submitApplication: (appId) => {
			submitApplicationFor.mutateAsync(appId);
		},
		decide: (appId, input) => {
			decideFor.mutateAsync({
				id: appId,
				...input
			});
		},
		uploadDocument: (appId, input) => {
			uploadDocumentFor.mutateAsync({
				id: appId,
				...input
			});
		},
		reviewDocument: (id, status, notes) => {
			reviewDocumentFor.mutateAsync({
				id,
				status,
				notes
			});
		},
		createRequest: (appId, input) => {
			createRequestFor.mutateAsync({
				id: appId,
				...input
			});
		},
		respondToRequest: (requestId, message, documents) => {
			respondToRequestFor.mutateAsync({
				requestId,
				message,
				documents
			});
		},
		reviewRequestResponse: (requestId, accepted, notes) => {
			reviewRequestResponseFor.mutateAsync({
				requestId,
				accepted,
				notes
			});
		},
		createCondition: (appId, input) => {
			createConditionFor.mutateAsync({
				id: appId,
				...input
			});
		},
		reviewCondition: (conditionId, notes) => {
			reviewConditionFor.mutateAsync({
				conditionId,
				notes
			});
		},
		markNotificationRead: (id) => {
			markNotificationReadFor.mutateAsync(id);
		},
		generateReport: () => {
			generateReportFor.mutateAsync();
		},
		createFacility: (input) => {
			createFacilityFor.mutateAsync(input);
		},
		createZone: (input) => {
			createZoneFor.mutateAsync(input);
		},
		createLot: async (input) => {
			return (await createLotFor.mutateAsync(input)).id;
		},
		updateLotStatus: (id, status) => {
			updateLotFor.mutateAsync({
				id,
				patch: { status }
			});
		},
		createInspection: (input) => {
			createInspectionFor.mutateAsync(input);
		},
		updateInspection: (id, patch) => {
			updateInspectionFor.mutateAsync({
				id,
				patch
			});
		},
		reportIncident: (input) => {
			reportIncidentFor.mutateAsync(input);
		},
		closeIncident: (id, notes) => {
			closeIncidentFor.mutateAsync({
				id,
				notes
			});
		},
		requestRelease: (input) => {
			requestReleaseFor.mutateAsync(input);
		},
		decideRelease: (id, input) => {
			decideReleaseFor.mutateAsync({
				id,
				...input
			});
		},
		isLoading,
		error: firstError instanceof ApiError ? firstError : null
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoContext.Provider, {
		value,
		children
	});
}
function useDemo() {
	const ctx = import_react.useContext(DemoContext);
	if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
	return ctx;
}
//#endregion
export { useCreateWarehousingMonitoringAlert as a, useUpdateWarehouse as c, useWarehousingInspectors as d, useWarehousingReports as f, useCreateWarehousingInspector as i, useUpdateWarehousingFacility as l, WAREHOUSING_DOMAIN_KEYS as n, useDemo as o, WAREHOUSING_DOMAIN_LABELS as r, useResolveWarehousingMonitoringAlert as s, DemoProvider as t, useWarehousingApplicationRequests as u };
