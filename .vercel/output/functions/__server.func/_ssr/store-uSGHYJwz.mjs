import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as apiFetch, t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens, U as useCurrentUser } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-uSGHYJwz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE = "/export";
var FULL_PAGE$1 = { page_size: 100 };
var EXPORT_DOMAIN_KEYS = [
	"exporter",
	"product",
	"buyer",
	"shipment",
	"customs",
	"quality",
	"logistics",
	"finance"
];
var EXPORT_DOMAIN_LABELS = {
	exporter: "Exporter profile",
	product: "Product classification",
	buyer: "Buyer and destination",
	shipment: "Shipment plan",
	customs: "Customs documentation",
	quality: "Quality certificate",
	logistics: "Logistics handoff",
	finance: "Finance and proceeds"
};
function fetchExportCapabilities(signal) {
	return apiFetch(`${BASE}/me/`, { signal });
}
function fetchExportDashboard(signal) {
	return apiFetch(`${BASE}/dashboard/`, { signal });
}
function fetchExportRisk(signal) {
	return apiFetch(`${BASE}/risk/`, { signal });
}
function fetchExportAudit(signal) {
	return apiFetch(`${BASE}/audit/`, { signal });
}
function listExporters(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/exporters/`, { query });
}
function listExportProducts(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/products/`, { query });
}
function createExportProduct(input) {
	return apiFetch(`${BASE}/products/`, {
		method: "POST",
		body: input
	});
}
function listExportBuyers(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/buyers/`, { query });
}
function createExportBuyer(input) {
	return apiFetch(`${BASE}/buyers/`, {
		method: "POST",
		body: input
	});
}
function listExportShipments(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/shipments/`, { query });
}
function createExportShipment(input) {
	return apiFetch(`${BASE}/shipments/`, {
		method: "POST",
		body: input
	});
}
function updateExportShipment(id, patch) {
	return apiFetch(`${BASE}/shipments/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function createShipmentChecklistItem(shipmentId, input) {
	return apiFetch(`${BASE}/shipments/${shipmentId}/checklist/`, {
		method: "POST",
		body: input
	});
}
function setShipmentChecklistState(shipmentId, itemId, state) {
	return apiFetch(`${BASE}/shipments/${shipmentId}/checklist/${itemId}/`, {
		method: "PATCH",
		body: { state }
	});
}
function raiseShipmentNonConformity(shipmentId, input) {
	return apiFetch(`${BASE}/shipments/${shipmentId}/non-conformities/`, {
		method: "POST",
		body: input
	});
}
function respondToShipmentNonConformity(shipmentId, ncId, response) {
	return apiFetch(`${BASE}/shipments/${shipmentId}/non-conformities/${ncId}/respond/`, {
		method: "POST",
		body: { response }
	});
}
function closeShipmentNonConformity(shipmentId, ncId) {
	return apiFetch(`${BASE}/shipments/${shipmentId}/non-conformities/${ncId}/close/`, { method: "POST" });
}
function decideShipment(shipmentId, input) {
	return apiFetch(`${BASE}/shipments/${shipmentId}/decide/`, {
		method: "POST",
		body: input
	});
}
function listExportApplications(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/applications/`, { query });
}
function createExportApplication(exporter) {
	return apiFetch(`${BASE}/applications/`, {
		method: "POST",
		body: { exporter }
	});
}
/** Applicant-side save of one domain's answers. Returns it to `pending` review. */
function saveExportSection(id, key, data) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/`, {
		method: "PATCH",
		body: { data }
	});
}
/** Desk-side verdict on one domain. */
function reviewExportSection(id, key, input) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/review/`, {
		method: "POST",
		body: input
	});
}
function assignExportReviewer(id, reviewer) {
	return apiFetch(`${BASE}/applications/${id}/assign-reviewer/`, {
		method: "POST",
		body: { reviewer }
	});
}
function startExportReview(id) {
	return apiFetch(`${BASE}/applications/${id}/start-review/`, { method: "POST" });
}
/** Submit for review. Rejected while any domain is incomplete. */
function submitExportApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/submit/`, { method: "POST" });
}
function decideExportApplication(id, input) {
	return apiFetch(`${BASE}/applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function uploadExportDocument(id, input) {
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
function createExportRequest(id, input) {
	return apiFetch(`${BASE}/applications/${id}/requests/`, {
		method: "POST",
		body: input
	});
}
function respondToExportRequest(requestId, input) {
	return apiFetch(`${BASE}/requests/${requestId}/responses/`, {
		method: "POST",
		body: input
	});
}
function reviewExportRequestResponse(requestId, input) {
	return apiFetch(`${BASE}/requests/${requestId}/review-response/`, {
		method: "POST",
		body: input
	});
}
function createExportCondition(id, input) {
	return apiFetch(`${BASE}/applications/${id}/conditions/`, {
		method: "POST",
		body: input
	});
}
function reviewExportCondition(conditionId, notes) {
	return apiFetch(`${BASE}/conditions/${conditionId}/review/`, {
		method: "POST",
		body: { notes }
	});
}
function listExportDocuments(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/documents/`, { query });
}
function reviewExportDocument(id, input) {
	return apiFetch(`${BASE}/documents/${id}/review/`, {
		method: "POST",
		body: input
	});
}
function listExportNotifications(query = FULL_PAGE$1) {
	return apiFetch(`${BASE}/notifications/`, { query });
}
function markExportNotificationRead(id) {
	return apiFetch(`${BASE}/notifications/${id}/mark-read/`, { method: "POST" });
}
/** Compile a CSV register export across every exporter the caller can see. */
function generateExportReport() {
	return apiFetch(`${BASE}/reports/`, { method: "POST" });
}
/** Cache keys for the export register. Every write invalidates the ["export"] root. */
var exportKeys = {
	root: ["export"],
	capabilities: ["export", "capabilities"],
	dashboard: ["export", "dashboard"],
	risk: ["export", "risk"],
	audit: ["export", "audit"],
	exporters: (query = {}) => [
		"export",
		"exporters",
		query
	],
	products: (query = {}) => [
		"export",
		"products",
		query
	],
	buyers: (query = {}) => [
		"export",
		"buyers",
		query
	],
	shipments: (query = {}) => [
		"export",
		"shipments",
		query
	],
	shipmentChecklist: (id) => [
		"export",
		"shipment",
		id,
		"checklist"
	],
	shipmentNonConformities: (id) => [
		"export",
		"shipment",
		id,
		"non-conformities"
	],
	grants: (query = {}) => [
		"export",
		"grants",
		query
	],
	applications: (query = {}) => [
		"export",
		"applications",
		query
	],
	application: (id) => [
		"export",
		"application",
		id
	],
	applicationDocuments: (id) => [
		"export",
		"application",
		id,
		"documents"
	],
	applicationRequests: (id) => [
		"export",
		"application",
		id,
		"requests"
	],
	applicationConditions: (id) => [
		"export",
		"application",
		id,
		"conditions"
	],
	applicationActivity: (id) => [
		"export",
		"application",
		id,
		"activity"
	],
	documents: (query = {}) => [
		"export",
		"documents",
		query
	],
	expiringDocuments: [
		"export",
		"documents",
		"expiring"
	],
	requests: (query = {}) => [
		"export",
		"requests",
		query
	],
	conditions: (query = {}) => [
		"export",
		"conditions",
		query
	],
	notifications: (query = {}) => [
		"export",
		"notifications",
		query
	],
	reports: (query = {}) => [
		"export",
		"reports",
		query
	]
};
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function invalidateExport(queryClient) {
	queryClient.invalidateQueries({ queryKey: exportKeys.root });
}
function useExportCapabilities() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.capabilities,
		queryFn: ({ signal }) => fetchExportCapabilities(signal),
		enabled: hasTokens,
		staleTime: 3e5,
		retry: false
	});
}
function useExportDashboard() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.dashboard,
		queryFn: ({ signal }) => fetchExportDashboard(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportRisk() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.risk,
		queryFn: ({ signal }) => fetchExportRisk(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportAudit() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.audit,
		queryFn: ({ signal }) => fetchExportAudit(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExporters(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.exporters(query),
		queryFn: () => listExporters(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportProducts(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.products(query),
		queryFn: () => listExportProducts(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportBuyers(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.buyers(query),
		queryFn: () => listExportBuyers(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportShipments(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.shipments(query),
		queryFn: () => listExportShipments(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.applications(query),
		queryFn: () => listExportApplications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportDocuments(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.documents(query),
		queryFn: () => listExportDocuments(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useExportNotifications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: exportKeys.notifications(query),
		queryFn: () => listExportNotifications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useCreateExportApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (exporter) => createExportApplication(exporter),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCreateExportProduct() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createExportProduct(input),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCreateExportBuyer() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createExportBuyer(input),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCreateShipmentChecklistItem() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { shipmentId, ...rest } = input;
			return createShipmentChecklistItem(shipmentId, rest);
		},
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useSetShipmentChecklistState() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => setShipmentChecklistState(input.shipmentId, input.itemId, input.state),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useRaiseShipmentNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { shipmentId, ...rest } = input;
			return raiseShipmentNonConformity(shipmentId, rest);
		},
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useRespondToShipmentNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => respondToShipmentNonConformity(input.shipmentId, input.ncId, input.response),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCloseShipmentNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => closeShipmentNonConformity(input.shipmentId, input.ncId),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useDecideShipment() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { shipmentId, ...rest } = input;
			return decideShipment(shipmentId, rest);
		},
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCreateExportShipment() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createExportShipment(input),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useUpdateExportShipment() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateExportShipment(input.id, input.patch),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useSaveExportSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => saveExportSection(input.id, input.key, input.data),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useReviewExportSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewExportSection(input.id, input.key, {
			status: input.status,
			score: input.score,
			notes: input.notes,
			applicable: input.applicable
		}),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useAssignExportReviewer() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => assignExportReviewer(input.id, input.reviewer),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useStartExportReview() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => startExportReview(id),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useSubmitExportApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => submitExportApplication(id),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useDecideExportApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideExportApplication(input.id, input),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useUploadExportDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return uploadExportDocument(id, rest);
		},
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCreateExportRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return createExportRequest(id, rest);
		},
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useRespondToExportRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => respondToExportRequest(input.requestId, input),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useReviewExportRequestResponse() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewExportRequestResponse(input.requestId, {
			accepted: input.accepted,
			notes: input.notes
		}),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useCreateExportCondition() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return createExportCondition(id, rest);
		},
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useReviewExportCondition() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewExportCondition(input.conditionId, input.notes),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useReviewExportDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewExportDocument(input.id, {
			status: input.status,
			notes: input.notes
		}),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useMarkExportNotificationRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => markExportNotificationRead(id),
		onSuccess: () => invalidateExport(queryClient)
	});
}
function useGenerateExportReport() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => generateExportReport(),
		onSuccess: () => invalidateExport(queryClient)
	});
}
var ROLE_TITLE = {
	operator: "Compliance Partner / Operator",
	exporter: "Export Manager",
	regulator: "Regulatory Oversight User"
};
var ROLE_ORG = {
	operator: "Beldium Compliance Services",
	exporter: "Registered exporter",
	regulator: "Solid Minerals Oversight Desk"
};
function initialsOf(name) {
	const parts = name.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "??";
	return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
var StoreContext = import_react.createContext(null);
var EMPTY_LIST = { results: [] };
function StoreProvider({ children, role, onSignOut }) {
	const currentUser = useCurrentUser();
	const capabilities = useExportCapabilities();
	const exporters = useExporters();
	const products = useExportProducts();
	const buyers = useExportBuyers();
	const shipments = useExportShipments();
	const applications = useExportApplications();
	const documents = useExportDocuments();
	const notifications = useExportNotifications();
	const dashboard = useExportDashboard();
	const risk = useExportRisk();
	const audit = useExportAudit();
	const createApplicationFor = useCreateExportApplication();
	const saveSectionFor = useSaveExportSection();
	const reviewSectionFor = useReviewExportSection();
	const assignReviewerFor = useAssignExportReviewer();
	const startReviewFor = useStartExportReview();
	const submitApplicationFor = useSubmitExportApplication();
	const decideFor = useDecideExportApplication();
	const uploadDocumentFor = useUploadExportDocument();
	const reviewDocumentFor = useReviewExportDocument();
	const createRequestFor = useCreateExportRequest();
	const respondToRequestFor = useRespondToExportRequest();
	const reviewRequestResponseFor = useReviewExportRequestResponse();
	const createConditionFor = useCreateExportCondition();
	const reviewConditionFor = useReviewExportCondition();
	const markNotificationReadFor = useMarkExportNotificationRead();
	const generateReportFor = useGenerateExportReport();
	const createShipmentFor = useCreateExportShipment();
	const updateShipmentFor = useUpdateExportShipment();
	const createProductFor = useCreateExportProduct();
	const createBuyerFor = useCreateExportBuyer();
	const myExporterId = import_react.useMemo(() => {
		return (capabilities.data?.exporters.find((e) => e.can_edit))?.id ?? capabilities.data?.exporters[0]?.id ?? null;
	}, [capabilities.data]);
	const effectiveRole = role;
	const user = import_react.useMemo(() => {
		const account = currentUser.data;
		if (!account) return null;
		const name = [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email;
		return {
			id: account.id,
			name,
			role: effectiveRole,
			title: ROLE_TITLE[effectiveRole],
			org: ROLE_ORG[effectiveRole],
			initials: initialsOf(name),
			exporterId: myExporterId ?? void 0
		};
	}, [
		currentUser.data,
		effectiveRole,
		myExporterId
	]);
	const exporterRows = (exporters.data ?? EMPTY_LIST).results;
	const productRows = (products.data ?? EMPTY_LIST).results;
	const buyerRows = (buyers.data ?? EMPTY_LIST).results;
	const shipmentRows = (shipments.data ?? EMPTY_LIST).results;
	const applicationRows = (applications.data ?? EMPTY_LIST).results;
	const documentRows = (documents.data ?? EMPTY_LIST).results;
	const notificationRows = (notifications.data ?? EMPTY_LIST).results;
	const myExporter = import_react.useMemo(() => exporterRows.find((e) => e.id === myExporterId) ?? null, [exporterRows, myExporterId]);
	const myApplication = import_react.useMemo(() => applicationRows.find((a) => a.exporter === myExporterId) ?? null, [applicationRows, myExporterId]);
	const state = {
		exporters: exporterRows,
		products: productRows,
		buyers: buyerRows,
		shipments: shipmentRows,
		applications: applicationRows,
		documents: documentRows,
		notifications: notificationRows
	};
	const queries = [
		currentUser,
		capabilities,
		exporters,
		applications,
		dashboard
	];
	const isLoading = queries.some((query) => query.isPending);
	const firstError = queries.map((query) => query.error).find(Boolean) ?? null;
	const value = {
		state,
		user,
		logout: onSignOut,
		myApplication,
		myExporter,
		dashboard: dashboard.data,
		risk: risk.data,
		audit: audit.data,
		createApplication: async (exporterId) => {
			return (await createApplicationFor.mutateAsync(exporterId)).id;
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
		createShipment: async (input) => {
			return (await createShipmentFor.mutateAsync(input)).id;
		},
		updateShipmentStatus: (id, status) => {
			updateShipmentFor.mutateAsync({
				id,
				patch: { status }
			});
		},
		createProduct: (input) => {
			createProductFor.mutateAsync(input);
		},
		createBuyer: (input) => {
			createBuyerFor.mutateAsync(input);
		},
		isLoading,
		error: firstError instanceof ApiError ? firstError : null
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreContext.Provider, {
		value,
		children
	});
}
function useStore() {
	const ctx = import_react.useContext(StoreContext);
	if (!ctx) throw new Error("useStore must be used inside StoreProvider");
	return ctx;
}
//#endregion
export { useCreateShipmentChecklistItem as a, useRespondToShipmentNonConformity as c, useCloseShipmentNonConformity as i, useSetShipmentChecklistState as l, EXPORT_DOMAIN_LABELS as n, useDecideShipment as o, StoreProvider as r, useRaiseShipmentNonConformity as s, EXPORT_DOMAIN_KEYS as t, useStore as u };
