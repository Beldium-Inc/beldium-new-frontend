import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as apiFetch, t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens, U as useCurrentUser } from "./queries-DekPZGz_.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-CaqYDyqU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE = "/processing";
/**
* What this caller may actually do. The browser stores a chosen dashboard role
* in localStorage; this is the authoritative answer, derived server-side from
* organisation membership, so the UI can render against real permissions.
*/
function fetchCapabilities(signal) {
	return apiFetch(`${BASE}/me/`, { signal });
}
/**
* What an application of this process class must answer and evidence. Served
* rather than duplicated here: completeness is computed from it server-side,
* so the definition of "complete" is not the client's to hold.
*/
function fetchChecklist(processingType, signal) {
	return apiFetch(`${BASE}/checklist/`, {
		query: { processing_type: processingType },
		signal
	});
}
function fetchProcessingDashboard(signal) {
	return apiFetch(`${BASE}/dashboard/`, { signal });
}
function listProcessors(query = {}) {
	return apiFetch(`${BASE}/processors/`, { query });
}
function createProcessingApplication(input) {
	return apiFetch(`${BASE}/applications/`, {
		method: "POST",
		body: input
	});
}
function listProcessingApplications(query = {}) {
	return apiFetch(`${BASE}/applications/`, { query });
}
function getProcessingApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/`);
}
/** Applicant-side save of one evidence section. Returns it to `pending` review. */
function saveApplicationSection(id, key, patch) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/`, {
		method: "PATCH",
		body: patch
	});
}
/** Operator-side verdict on one evidence section. */
function reviewApplicationSection(id, key, input) {
	return apiFetch(`${BASE}/applications/${id}/sections/${key}/review/`, {
		method: "POST",
		body: input
	});
}
/**
* Submit for review. Rejects with 409 `application_incomplete` unless every
* one of the ten sections carries data and a file for each document it lists.
*/
function submitProcessingApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/submit/`, { method: "POST" });
}
/**
* Record the desk's decision. `approved` is refused with 409 while any section
* is unverified (`sections_not_verified`) or any finding is open
* (`non_conformities_open`); `more_info_required` hands the application back to
* the applicant rather than closing it.
*/
function decideProcessingApplication(id, input) {
	return apiFetch(`${BASE}/applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function requestApplicationInspection(id, input = {}) {
	return apiFetch(`${BASE}/applications/${id}/request-inspection/`, {
		method: "POST",
		body: input
	});
}
/**
* Upload or replace one document. Keyed on section + name, so re-uploading the
* same evidence replaces it and returns 200 rather than creating a second row;
* a replacement also clears whatever verdict the desk had reached on the old
* file.
*/
function uploadApplicationDocument(id, input) {
	const form = new FormData();
	form.append("section", input.section);
	form.append("name", input.name);
	form.append("file", input.file);
	for (const key of [
		"reference",
		"issuer",
		"issued_on",
		"expires_on"
	]) {
		const value = input[key];
		if (value) form.append(key, value);
	}
	return apiFetch(`${BASE}/applications/${id}/documents/`, {
		method: "POST",
		body: form
	});
}
function addRiskCause(id, input) {
	return apiFetch(`${BASE}/applications/${id}/risk-causes/`, {
		method: "POST",
		body: input
	});
}
function removeRiskCause(id, causeId) {
	return apiFetch(`${BASE}/applications/${id}/risk-causes/${causeId}/`, { method: "DELETE" });
}
function listNonConformities(query = {}) {
	return apiFetch(`${BASE}/non-conformities/`, { query });
}
function createNonConformity(input) {
	return apiFetch(`${BASE}/non-conformities/`, {
		method: "POST",
		body: input
	});
}
/**
* Corrective-action evidence. Goes up as multipart when a file is attached, so
* the browser can set the boundary.
*/
function submitNonConformityEvidence(id, input) {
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
	return apiFetch(`${BASE}/non-conformities/${id}/evidence/`, {
		method: "POST",
		body
	});
}
/** Accept the evidence and close, or reject it and reopen the finding. */
function closeNonConformity(id, input) {
	return apiFetch(`${BASE}/non-conformities/${id}/close/`, {
		method: "POST",
		body: input
	});
}
function listInspections(query = {}) {
	return apiFetch(`${BASE}/inspections/`, { query });
}
function updateInspection(id, patch) {
	return apiFetch(`${BASE}/inspections/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
function listEnvironmentalAlerts(query = {}) {
	return apiFetch(`${BASE}/environmental-alerts/`, { query });
}
function setAlertStatus(id, input) {
	return apiFetch(`${BASE}/environmental-alerts/${id}/status/`, {
		method: "POST",
		body: input
	});
}
function listIncidents(query = {}) {
	return apiFetch(`${BASE}/incidents/`, { query });
}
function listTraceabilityRuns(query = {}) {
	return apiFetch(`${BASE}/runs/`, { query });
}
/** Accept or reject one piece of evidence. Refused while no file is supplied. */
function reviewProcessingDocument(id, input) {
	return apiFetch(`${BASE}/documents/${id}/review/`, {
		method: "POST",
		body: input
	});
}
function listComplianceReports(query = {}) {
	return apiFetch(`${BASE}/reports/`, { query });
}
/**
* Compile a report from the register and store the PDF. A report is a
* point-in-time extract: its figures are those held at compilation and are
* never restated, so generating twice gives two documents rather than
* updating one. Desk and regulator only; it spans companies.
*/
function generateReport(input) {
	return apiFetch(`${BASE}/reports/generate/`, {
		method: "POST",
		body: input
	});
}
/** The register-wide trail. Empty for a single processor: it spans companies. */
function listProcessingAudit(query = {}) {
	return apiFetch(`${BASE}/audit/`, { query });
}
/**
* Cache keys for the processing register. Everything hangs off one "processing"
* root so a write can invalidate the whole vertical when its ripple is wide,
* a decision, for instance, moves the application, the processor's status and
* every dashboard total at once.
*/
var processingKeys = {
	root: ["processing"],
	capabilities: ["processing", "capabilities"],
	dashboard: ["processing", "dashboard"],
	checklist: (processingType) => [
		"processing",
		"checklist",
		processingType
	],
	processors: (query = {}) => [
		"processing",
		"processors",
		query
	],
	processor: (id) => [
		"processing",
		"processor",
		id
	],
	applications: (query = {}) => [
		"processing",
		"applications",
		query
	],
	application: (id) => [
		"processing",
		"application",
		id
	],
	nonConformities: (query = {}) => [
		"processing",
		"non-conformities",
		query
	],
	inspections: (query = {}) => [
		"processing",
		"inspections",
		query
	],
	alerts: (query = {}) => [
		"processing",
		"alerts",
		query
	],
	incidents: (query = {}) => [
		"processing",
		"incidents",
		query
	],
	runs: (query = {}) => [
		"processing",
		"runs",
		query
	],
	expiringDocuments: [
		"processing",
		"documents",
		"expiring"
	],
	reports: (query = {}) => [
		"processing",
		"reports",
		query
	],
	audit: (query = {}) => [
		"processing",
		"audit",
		query
	]
};
/** Lists are large and change slowly; a dashboard remount shouldn't refetch all of them. */
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function invalidateProcessing(queryClient) {
	queryClient.invalidateQueries({ queryKey: processingKeys.root });
}
function useProcessingCapabilities() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.capabilities,
		queryFn: ({ signal }) => fetchCapabilities(signal),
		enabled: hasTokens,
		staleTime: 3e5,
		retry: false
	});
}
/** The checklist rarely changes; hold it for the length of a session. */
function useProcessingChecklist(processingType) {
	return useQuery({
		queryKey: processingKeys.checklist(processingType ?? "none"),
		queryFn: ({ signal }) => fetchChecklist(processingType, signal),
		enabled: Boolean(processingType),
		staleTime: 18e5
	});
}
function useProcessingDashboard() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.dashboard,
		queryFn: ({ signal }) => fetchProcessingDashboard(signal),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useProcessors(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.processors(query),
		queryFn: () => listProcessors(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useProcessingApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.applications(query),
		queryFn: () => listProcessingApplications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
/** The detail read: the only response carrying the ten evidence sections. */
function useProcessingApplication(id) {
	return useQuery({
		queryKey: processingKeys.application(id ?? "none"),
		queryFn: () => getProcessingApplication(id),
		enabled: Boolean(id)
	});
}
function useProcessingNonConformities(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.nonConformities(query),
		queryFn: () => listNonConformities(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useProcessingInspections(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.inspections(query),
		queryFn: () => listInspections(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useEnvironmentalAlerts(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.alerts(query),
		queryFn: () => listEnvironmentalAlerts(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useProcessingIncidents(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.incidents(query),
		queryFn: () => listIncidents(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useTraceabilityRuns(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.runs(query),
		queryFn: () => listTraceabilityRuns(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useComplianceReports(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.reports(query),
		queryFn: () => listComplianceReports(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useProcessingAudit(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: processingKeys.audit(query),
		queryFn: () => listProcessingAudit(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useSaveApplicationSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => saveApplicationSection(input.id, input.key, {
			fields: input.fields,
			notes: input.notes
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useReviewApplicationSection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewApplicationSection(input.id, input.key, {
			review_state: input.review_state,
			note: input.note
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useCreateProcessingApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createProcessingApplication(input),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useUploadApplicationDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return uploadApplicationDocument(id, rest);
		},
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useSubmitProcessingApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => submitProcessingApplication(id),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useDecideProcessingApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideProcessingApplication(input.id, {
			decision: input.decision,
			note: input.note
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useRequestInspection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => {
			const { id, ...rest } = input;
			return requestApplicationInspection(id, rest);
		},
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useAddRiskCause() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => addRiskCause(input.id, {
			cause: input.cause,
			weight: input.weight,
			detail: input.detail
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useRemoveRiskCause() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => removeRiskCause(input.id, input.causeId),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useCreateNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createNonConformity(input),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useSubmitNonConformityEvidence() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => submitNonConformityEvidence(input.id, {
			name: input.name,
			note: input.note,
			file: input.file
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useCloseNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => closeNonConformity(input.id, {
			accept: input.accept,
			note: input.note
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useReviewProcessingDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewProcessingDocument(input.id, {
			review_state: input.review_state,
			note: input.note
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useUpdateInspection() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateInspection(input.id, input.patch),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useGenerateReport() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => generateReport(input),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function useSetAlertStatus() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => setAlertStatus(input.id, {
			status: input.status,
			note: input.note
		}),
		onSuccess: () => invalidateProcessing(queryClient)
	});
}
function Panel({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("rounded-2xl border border-border bg-card shadow-[0_1px_2px_rgba(16,30,61,0.05),0_10px_30px_-18px_rgba(16,30,61,0.35)]", className),
		...props,
		children
	});
}
function PanelHeader({ title, subtitle, action, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start justify-between gap-4 border-b border-border px-5 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 flex size-9 items-center justify-center rounded-xl bg-accent text-primary",
				children: icon
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold text-foreground",
				children: title
			}), subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-xs text-muted-foreground",
				children: subtitle
			}) : null] })]
		}), action]
	});
}
var toneClasses = {
	neutral: "bg-muted text-muted-foreground border-border",
	success: "bg-success/60 text-success-foreground border-success",
	warning: "bg-warning/25 text-warning-foreground border-warning/60",
	danger: "bg-destructive/20 text-destructive-foreground border-destructive/50",
	info: "bg-secondary text-secondary-foreground border-secondary",
	primary: "bg-primary text-primary-foreground border-primary"
};
function Pill({ tone = "neutral", children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap", toneClasses[tone], className),
		children
	});
}
function StatCard({ label, value, hint, tone = "neutral", icon, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		onClick,
		className: cn("p-4 transition-shadow sm:p-5", onClick && "cursor-pointer hover:shadow-[0_14px_40px_-18px_rgba(16,30,61,0.45)]"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium tracking-wide text-muted-foreground uppercase sm:text-xs",
					children: label
				}), icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("hidden size-9 items-center justify-center rounded-xl sm:flex", {
						neutral: "bg-accent text-primary",
						success: "bg-success/60 text-success-foreground",
						warning: "bg-warning/25 text-warning-foreground",
						danger: "bg-destructive/20 text-destructive-foreground",
						info: "bg-secondary text-secondary-foreground",
						primary: "bg-primary text-primary-foreground"
					}[tone]),
					children: icon
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-2xl font-semibold text-foreground sm:mt-3 sm:text-3xl",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[11px] text-muted-foreground sm:text-xs",
				children: hint
			}) : null
		]
	});
}
function RiskBadge({ score }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
		tone: score >= 55 ? "danger" : score >= 30 ? "warning" : "success",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold",
				children: score
			}),
			" · ",
			score >= 55 ? "High" : score >= 30 ? "Medium" : "Low",
			" risk"
		]
	});
}
function ScoreBar({ value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 w-full overflow-hidden rounded-full bg-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full", tone === "danger" ? "bg-destructive" : tone === "warning" ? "bg-warning" : tone === "success" ? "bg-success" : "bg-primary"),
			style: { width: `${Math.min(100, Math.max(0, value))}%` }
		})
	});
}
/**
* A small modal for the desk's one-field actions: assigning an inspector,
* confirming a date, recording an outcome. The pages that need it each had a
* button with no handler; this is what they now open, rather than a
* `window.prompt` in an app that looks like this one.
*/
function ActionDialog({ title, description, label, initial = "", type = "text", placeholder, confirmLabel = "Save", onConfirm, onClose }) {
	const [value, setValue] = import_react.useState(initial);
	const [busy, setBusy] = import_react.useState(false);
	const [error, setError] = import_react.useState(null);
	const confirm = () => {
		setBusy(true);
		setError(null);
		onConfirm(value.trim()).then(onClose).catch((cause) => setError(cause.message)).finally(() => setBusy(false));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-primary/45 backdrop-blur-sm",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-30px_rgba(16,30,61,0.7)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-semibold",
					children: title
				}),
				description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: description
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-medium text-muted-foreground",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoFocus: true,
						type,
						value,
						placeholder,
						onChange: (event) => setValue(event.target.value),
						onKeyDown: (event) => {
							if (event.key === "Enter" && !busy) confirm();
						},
						className: "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-ring"
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-[11px] text-destructive-foreground",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "rounded-xl border border-border px-4 py-2 text-xs font-medium hover:bg-accent",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: confirm,
						disabled: busy,
						className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
						children: busy ? "Saving…" : confirmLabel
					})]
				})
			]
		})]
	});
}
/**
* What a screen shows while the register is still arriving, when the API
* refused or failed, and when the query simply matched nothing. Every list
* page reads live data now, so all three states are real.
*/
function RegisterState({ isLoading, error, empty }) {
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-5 py-10 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading the register…"
		})
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 py-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-destructive",
			children: "The register could not be loaded"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: error.message
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: empty.title,
		body: empty.body
	});
}
function EmptyState({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 py-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-foreground",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: body
		})]
	});
}
function PageHeader({ eyebrow, title, description, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-2xl font-semibold text-foreground",
				children: title
			}),
			description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-2xl text-sm text-muted-foreground",
				children: description
			}) : null
		] }), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: actions
		}) : null]
	});
}
function statusTone(status) {
	switch (status) {
		case "Approved":
		case "Closed":
		case "Completed":
		case "Resolved":
		case "verified":
		case "Pass": return "success";
		case "Conditional":
		case "Conditional Approval":
		case "Under Review":
		case "In Review":
		case "Warning":
		case "Awaiting Info":
		case "More Info Required":
		case "info_requested":
		case "Evidence Submitted":
		case "Acknowledged":
		case "Hold":
		case "Moderate": return "warning";
		case "Suspended":
		case "Rejected":
		case "Critical":
		case "Severe":
		case "Open":
		case "rejected":
		case "Fail": return "danger";
		case "Scheduled":
		case "Requested":
		case "Inspection":
		case "flagged": return "info";
		default: return "neutral";
	}
}
var SECTIONS = [
	{
		key: "corporate",
		label: "Corporate & Legal Identity",
		short: "Corporate"
	},
	{
		key: "regulatory",
		label: "Regulatory Licences & Permits",
		short: "Regulatory"
	},
	{
		key: "facility",
		label: "Facility & Site Infrastructure",
		short: "Facility"
	},
	{
		key: "environmental",
		label: "Environmental Management",
		short: "Environmental"
	},
	{
		key: "health_safety",
		label: "Health, Safety & Workforce",
		short: "Health & Safety"
	},
	{
		key: "equipment",
		label: "Equipment & Process Technology",
		short: "Equipment"
	},
	{
		key: "operational",
		label: "Operational Controls",
		short: "Operational"
	},
	{
		key: "quality",
		label: "Quality Controls & Laboratory",
		short: "Quality"
	},
	{
		key: "waste",
		label: "Waste & Residue Handling",
		short: "Waste"
	},
	{
		key: "inspection",
		label: "Physical Inspection Readiness",
		short: "Inspection"
	}
];
var PROCESSING_TYPES = [
	{
		key: "crushing_milling",
		label: "Crushing & Milling",
		blurb: "Mechanical size reduction of ore, aggregate or mineral feedstock.",
		extra: [
			"Dust suppression plan",
			"Noise & vibration survey",
			"Crusher calibration records"
		]
	},
	{
		key: "chemical_refining",
		label: "Chemical Processing / Refining",
		blurb: "Leaching, solvent extraction, acid handling and refining operations.",
		extra: [
			"NESREA effluent discharge permit",
			"Chemical inventory & MSDS register",
			"Tailings / effluent containment design",
			"Emergency chemical spill response plan",
			"Reagent storage bund certification"
		]
	},
	{
		key: "smelting",
		label: "Smelting & Thermal Recovery",
		blurb: "High-temperature recovery with stack emissions and slag handling.",
		extra: [
			"Stack emission monitoring",
			"Slag disposal agreement",
			"Thermal PPE certification"
		]
	},
	{
		key: "sorting_baling",
		label: "Sorting, Washing & Baling",
		blurb: "Manual and mechanical separation, washing and densification.",
		extra: ["Wash water recycling plan", "Manual handling risk assessment"]
	}
];
function processingTypeLabel(t) {
	return PROCESSING_TYPES.find((p) => p.key === t)?.label ?? t;
}
function sectionLabel(k) {
	return SECTIONS.find((s) => s.key === k)?.label ?? k;
}
/**
* The screen that holds each kind of record.
*
* Findings, alerts and inspections all live in a list with a detail panel, so
* the reference travels as a search param and the page opens that row. A
* document is read inside the application that supplied it, which has a route
* of its own.
*/
function notificationTarget(entity, reference) {
	if (!reference) return null;
	switch (entity) {
		case "non_conformity": return {
			to: "/processing/nonconformities",
			search: { ref: reference }
		};
		case "environmental_alert": return {
			to: "/processing/environmental",
			search: { ref: reference }
		};
		case "inspection": return {
			to: "/processing/inspections",
			search: { ref: reference }
		};
		case "document": return { to: `/processing/applications/${reference}` };
		default: return null;
	}
}
var STAGE_LABEL = {
	new: "New",
	in_review: "In Review",
	awaiting_info: "Awaiting Info",
	inspection: "Inspection",
	decided: "Decided"
};
var DECISION_LABEL = {
	approved: "Approved",
	conditional_approval: "Conditional Approval",
	more_info_required: "More Info Required",
	rejected: "Rejected"
};
var SEVERITY_LABEL = {
	minor: "Minor",
	major: "Major",
	critical: "Critical"
};
var NC_STATUS_LABEL = {
	open: "Open",
	evidence_submitted: "Evidence Submitted",
	closed: "Closed"
};
var INSPECTION_TYPE_LABEL = {
	pre_approval: "Pre-approval",
	routine: "Routine",
	follow_up: "Follow-up",
	incident_triggered: "Incident-triggered"
};
var INSPECTION_STATUS_LABEL = {
	requested: "Requested",
	scheduled: "Scheduled",
	in_progress: "In Progress",
	completed: "Completed"
};
var PROCESSOR_STATUS_LABEL = {
	approved: "Approved",
	conditional: "Conditional",
	suspended: "Suspended",
	under_review: "Under Review"
};
var ALERT_SEVERITY_LABEL = {
	warning: "Warning",
	critical: "Critical"
};
var ALERT_STATUS_LABEL = {
	open: "Open",
	acknowledged: "Acknowledged",
	resolved: "Resolved"
};
var INCIDENT_SEVERITY_LABEL = {
	low: "Low",
	moderate: "Moderate",
	severe: "Severe"
};
var INCIDENT_STATUS_LABEL = {
	reported: "Reported",
	under_investigation: "Under Investigation",
	closed: "Closed"
};
var QC_VERDICT_LABEL = {
	pass: "Pass",
	hold: "Hold",
	fail: "Fail"
};
/** Machine values the API expects back, keyed by the label the UI hands over. */
var DECISION_VALUE = {
	Approved: "approved",
	"Conditional Approval": "conditional_approval",
	"More Info Required": "more_info_required",
	Rejected: "rejected"
};
var SEVERITY_VALUE = {
	Minor: "minor",
	Major: "major",
	Critical: "critical"
};
/** `2026-08-14T06:00:00Z` → `2026-08-14 06:00`, the format these screens show. */
function minuteStamp(iso) {
	return iso ? iso.slice(0, 16).replace("T", " ") : "";
}
/** Kilograms to the tonne figure the screens print. */
function tonnes(kg) {
	return `${(kg / 1e3).toFixed(1)} t`;
}
function toDocItem(document) {
	return {
		id: document.id,
		name: document.name,
		url: document.file_url,
		ref: document.reference,
		issuer: document.issuer,
		issued: document.issued_on ?? "",
		expires: document.expires_on,
		status: document.status,
		reviewState: document.review_state
	};
}
function toApplicationSummary(row) {
	return {
		id: row.reference,
		uuid: row.id,
		company: row.company,
		rcNumber: row.rc_number,
		tin: row.tin,
		processingType: row.processing_type,
		state: row.state,
		lga: row.lga,
		facility: row.facility_name,
		submitted: row.submitted_on ?? "",
		contact: row.contact_name,
		email: row.contact_email,
		phone: row.contact_phone,
		capacity: row.capacity,
		workforce: row.workforce,
		riskScore: row.risk_score,
		riskBand: row.risk_band,
		stage: STAGE_LABEL[row.stage],
		...row.decision ? { decision: DECISION_LABEL[row.decision] } : {},
		completeness: row.completeness,
		riskCauses: row.risk_causes.map((cause) => ({
			id: cause.id,
			cause: cause.cause,
			weight: cause.weight,
			detail: cause.detail
		}))
	};
}
function toApplication(row) {
	const sections = {};
	for (const section of row.sections) {
		const key = section.key;
		sections[key] = {
			key,
			fields: section.fields,
			docs: section.documents.map(toDocItem),
			notes: section.notes,
			reviewState: section.review_state,
			reviewNote: section.review_note,
			reviewedBy: section.reviewed_by_name,
			reviewedAt: section.reviewed_at
		};
	}
	for (const { key } of SECTIONS) sections[key] ??= {
		key,
		fields: [],
		docs: [],
		reviewState: "pending",
		reviewNote: "",
		reviewedBy: null,
		reviewedAt: null
	};
	return {
		...toApplicationSummary(row),
		sections,
		review: {
			sectionsTotal: row.review.sections_total,
			sectionsVerified: row.review.sections_verified,
			sectionsRejected: row.review.sections_rejected,
			sectionsFlagged: row.review.sections_flagged
		},
		outstanding: (row.outstanding ?? []).map(toSectionGap)
	};
}
function toSectionGap(row) {
	return {
		section: row.section,
		label: row.label,
		missingPrompts: row.missing_prompts,
		missingDocuments: row.missing_documents
	};
}
/**
* The gaps an incomplete submission came back with. The API returns them in
* `error.details.outstanding`; a failure with no such payload yields none.
*/
function outstandingFromError(error) {
	const details = error?.details;
	if (!details || typeof details !== "object") return [];
	const rows = details.outstanding;
	return Array.isArray(rows) ? rows.map(toSectionGap) : [];
}
function toNonConformity(row, applicationReference) {
	const evidence = row.evidence[0];
	return {
		id: row.reference,
		uuid: row.id,
		applicationId: applicationReference,
		applicationUuid: row.application,
		company: row.company,
		section: row.section,
		severity: SEVERITY_LABEL[row.severity],
		title: row.title,
		detail: row.detail,
		raised: row.raised_on,
		due: row.due_on,
		status: NC_STATUS_LABEL[row.status],
		...evidence ? { evidence: {
			name: evidence.name,
			submitted: evidence.created_at.slice(0, 10),
			note: evidence.note
		} } : {}
	};
}
function toInspection(row, applicationReference) {
	return {
		id: row.reference,
		uuid: row.id,
		applicationId: applicationReference,
		company: row.company,
		facility: row.facility_name,
		state: row.state,
		scheduled: row.scheduled_for ?? "To be confirmed",
		inspector: row.inspector_display,
		type: INSPECTION_TYPE_LABEL[row.inspection_type],
		status: INSPECTION_STATUS_LABEL[row.status],
		...row.outcome ? { outcome: row.outcome } : {}
	};
}
function toProcessor(row) {
	return {
		id: row.reference,
		uuid: row.id,
		name: row.name,
		rcNumber: row.rc_number,
		tin: row.tin,
		state: row.state,
		lga: row.lga,
		facilities: row.facilities_count,
		processingType: row.processing_type,
		status: PROCESSOR_STATUS_LABEL[row.status],
		complianceScore: row.compliance_score,
		lastInspection: row.last_inspection_on ?? "-",
		openNCs: row.open_non_conformities,
		registered: row.registered_on
	};
}
function toEnvAlert(row) {
	return {
		id: row.reference,
		uuid: row.id,
		facility: row.facility_name,
		state: row.state,
		parameter: row.parameter,
		reading: row.reading,
		threshold: row.threshold,
		severity: ALERT_SEVERITY_LABEL[row.severity],
		detected: row.detected_on,
		status: ALERT_STATUS_LABEL[row.status]
	};
}
function toIncident(row) {
	return {
		id: row.reference,
		uuid: row.id,
		facility: row.facility_name,
		state: row.state,
		type: row.incident_type,
		severity: INCIDENT_SEVERITY_LABEL[row.severity],
		reported: row.reported_on,
		status: INCIDENT_STATUS_LABEL[row.status],
		summary: row.summary
	};
}
function toTraceRun(row) {
	return {
		runId: row.reference,
		inputBatch: row.input_batch,
		inputSource: row.input_source,
		inputMass: tonnes(row.input_mass_kg),
		process: row.process,
		started: minuteStamp(row.started_at),
		completed: minuteStamp(row.completed_at),
		outputBatch: row.output_batch,
		outputMass: tonnes(row.output_mass_kg),
		yield: `${row.yield_percent}%`,
		qc: {
			assay: row.qc_assay,
			moisture: row.qc_moisture,
			verdict: QC_VERDICT_LABEL[row.qc_verdict],
			lab: row.qc_lab
		},
		facility: row.facility_name
	};
}
function toAuditEvent(row) {
	return {
		id: row.id,
		at: minuteStamp(row.created_at),
		actor: row.actor,
		role: row.role,
		action: row.action,
		target: row.target,
		detail: row.detail
	};
}
function toRegionalRow(row) {
	return {
		region: row.region,
		processors: row.processors,
		compliant: row.compliant,
		conditional: row.conditional,
		suspended: row.suspended,
		avgScore: row.avg_score
	};
}
function toExpiringDoc(row) {
	return {
		doc: row.name,
		ref: row.reference || row.id,
		company: row.company,
		expires: row.expires_on,
		days: row.days_to_expiry
	};
}
function toNotification(row) {
	return {
		id: row.id,
		title: row.title,
		body: row.body,
		at: relativeTime(row.at),
		kind: row.kind,
		target: notificationTarget(row.entity, row.reference)
	};
}
function toReportItem(row) {
	return {
		id: row.reference,
		uuid: row.id,
		kind: row.kind,
		title: row.title,
		period: row.period_label,
		generated: row.generated_on,
		pages: row.pages,
		scope: row.scope,
		fileUrl: row.file_url
	};
}
/** "2h ago" / "3d ago": the notification tray's own format. */
function relativeTime(iso) {
	const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
	if (minutes < 60) return `${minutes}m ago`;
	const hours = Math.round(minutes / 60);
	if (hours < 24) return `${hours}h ago`;
	return `${Math.round(hours / 24)}d ago`;
}
var ROLE_TITLE = {
	operator: "Compliance Operator",
	processor: "Processor / Applicant",
	regulator: "Regulatory Oversight Officer"
};
function initialsOf(name) {
	const parts = name.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "??";
	return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
var AppStateContext = import_react.createContext(null);
var EMPTY_LIST = { results: [] };
function AppStateProvider({ children, role, onSignOut }) {
	const currentUser = useCurrentUser();
	const capabilities = useProcessingCapabilities();
	const dashboard = useProcessingDashboard();
	const applications = useProcessingApplications();
	const processors = useProcessors();
	const nonConformities = useProcessingNonConformities();
	const inspections = useProcessingInspections();
	const alerts = useEnvironmentalAlerts();
	const incidents = useProcessingIncidents();
	const runs = useTraceabilityRuns();
	const reports = useComplianceReports();
	const audit = useProcessingAudit();
	const reviewSection = useReviewApplicationSection();
	const decideApplication = useDecideProcessingApplication();
	const requestInspectionFor = useRequestInspection();
	const createNonConformity = useCreateNonConformity();
	const closeNonConformityFor = useCloseNonConformity();
	const setAlertStatusFor = useSetAlertStatus();
	const reviewDocumentFor = useReviewProcessingDocument();
	const updateInspectionFor = useUpdateInspection();
	const addRiskCauseFor = useAddRiskCause();
	const removeRiskCauseFor = useRemoveRiskCause();
	const generateReportFor = useGenerateReport();
	const createApplication = useCreateProcessingApplication();
	const saveSectionFor = useSaveApplicationSection();
	const uploadDocumentFor = useUploadApplicationDocument();
	const submitApplicationFor = useSubmitProcessingApplication();
	const submitEvidenceFor = useSubmitNonConformityEvidence();
	const audience = capabilities.data?.audience;
	const effectiveRole = audience === "regulator" ? "regulator" : audience === "processor" ? "processor" : role;
	const user = import_react.useMemo(() => {
		const account = currentUser.data;
		if (!account) return null;
		const name = [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email;
		return {
			role: effectiveRole,
			name,
			title: ROLE_TITLE[effectiveRole],
			org: audience === "regulator" ? "Regulatory oversight" : audience === "processor" ? "Registered processor" : "Beldium Processing Compliance",
			initials: initialsOf(name)
		};
	}, [
		currentUser.data,
		audience,
		effectiveRole
	]);
	const applicationRows = import_react.useMemo(() => (applications.data ?? EMPTY_LIST).results.map(toApplicationSummary), [applications.data]);
	const referenceById = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of applicationRows) map.set(row.uuid, row.id);
		return map;
	}, [applicationRows]);
	const idByReference = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of applicationRows) map.set(row.id, row.uuid);
		return map;
	}, [applicationRows]);
	const nonConformityRows = import_react.useMemo(() => (nonConformities.data ?? EMPTY_LIST).results.map((row) => toNonConformity(row, (row.application && referenceById.get(row.application)) ?? "")), [nonConformities.data, referenceById]);
	const inspectionRows = import_react.useMemo(() => (inspections.data ?? EMPTY_LIST).results.map((row) => toInspection(row, (row.application && referenceById.get(row.application)) ?? "")), [inspections.data, referenceById]);
	const nonConformityIdFor = import_react.useCallback((reference) => nonConformityRows.find((row) => row.id === reference)?.uuid ?? null, [nonConformityRows]);
	const applicationIdFor = import_react.useCallback((reference) => idByReference.get(reference) ?? null, [idByReference]);
	const currentApplication = import_react.useMemo(() => {
		const actionable = applicationRows.find((row) => row.stage === "New" || row.stage === "Awaiting Info");
		const open = applicationRows.find((row) => row.stage !== "Decided");
		return actionable ?? open ?? applicationRows[0] ?? null;
	}, [applicationRows]);
	const queries = [
		currentUser,
		capabilities,
		dashboard,
		applications,
		processors,
		nonConformities,
		inspections,
		alerts,
		incidents,
		runs,
		reports,
		audit
	];
	const isLoading = queries.some((query) => query.isPending);
	const firstError = queries.map((query) => query.error).find(Boolean) ?? null;
	const value = {
		user,
		signOut: onSignOut,
		capabilities: capabilities.data ?? null,
		applications: applicationRows,
		myApplication: currentApplication,
		applicationIdFor,
		setReview: async (reference, section, state, note) => {
			const id = applicationIdFor(reference);
			if (!id) return;
			await reviewSection.mutateAsync({
				id,
				key: section,
				review_state: state,
				...note ? { note } : {}
			});
		},
		decide: async (reference, decision, note) => {
			const id = applicationIdFor(reference);
			if (!id) return;
			await decideApplication.mutateAsync({
				id,
				decision: DECISION_VALUE[decision],
				note
			});
		},
		requestInspection: async (reference) => {
			const id = applicationIdFor(reference);
			if (!id) return;
			await requestInspectionFor.mutateAsync({ id });
		},
		nonConformities: nonConformityRows,
		addNonConformity: async (nc) => {
			return (await createNonConformity.mutateAsync({
				application: applicationIdFor(nc.applicationId),
				section: nc.section,
				severity: SEVERITY_VALUE[nc.severity],
				title: nc.title,
				detail: nc.detail,
				due_on: nc.due
			})).reference;
		},
		closeNonConformity: async (reference, accept, note) => {
			const id = nonConformityIdFor(reference);
			if (!id) return;
			await closeNonConformityFor.mutateAsync({
				id,
				accept,
				...note ? { note } : {}
			});
		},
		reviewDocument: async (documentId, accept, note) => {
			await reviewDocumentFor.mutateAsync({
				id: documentId,
				review_state: accept ? "verified" : "rejected",
				...note ? { note } : {}
			});
		},
		startApplication: async (input) => {
			return (await createApplication.mutateAsync(input)).reference;
		},
		saveSection: async (reference, section, fields) => {
			const id = applicationIdFor(reference);
			if (!id) return;
			await saveSectionFor.mutateAsync({
				id,
				key: section,
				fields
			});
		},
		uploadDocument: async (reference, input) => {
			const id = applicationIdFor(reference);
			if (!id) return;
			await uploadDocumentFor.mutateAsync({
				id,
				...input
			});
		},
		submitApplication: async (reference) => {
			const id = applicationIdFor(reference);
			if (!id) return;
			await submitApplicationFor.mutateAsync(id);
		},
		submitEvidence: async (reference, input) => {
			const id = nonConformityIdFor(reference);
			if (!id) return;
			await submitEvidenceFor.mutateAsync({
				id,
				...input
			});
		},
		inspections: inspectionRows,
		updateInspection: async (reference, patch) => {
			const row = (inspections.data ?? EMPTY_LIST).results.find((i) => i.reference === reference);
			if (!row) return;
			await updateInspectionFor.mutateAsync({
				id: row.id,
				patch: toInspectionPatch(patch)
			});
		},
		addRiskCause: async (applicationReference, input) => {
			const id = applicationIdFor(applicationReference);
			if (!id) return;
			await addRiskCauseFor.mutateAsync({
				id,
				...input
			});
		},
		removeRiskCause: async (applicationReference, causeId) => {
			const id = applicationIdFor(applicationReference);
			if (!id) return;
			await removeRiskCauseFor.mutateAsync({
				id,
				causeId
			});
		},
		processors: (processors.data ?? EMPTY_LIST).results.map(toProcessor),
		envAlerts: (alerts.data ?? EMPTY_LIST).results.map(toEnvAlert),
		setAlertStatus: async (reference, status, note) => {
			const alert = (alerts.data ?? EMPTY_LIST).results.find((row) => row.reference === reference);
			if (!alert) return;
			await setAlertStatusFor.mutateAsync({
				id: alert.id,
				status,
				...note ? { note } : {}
			});
		},
		incidents: (incidents.data ?? EMPTY_LIST).results.map(toIncident),
		traceRuns: (runs.data ?? EMPTY_LIST).results.map(toTraceRun),
		reports: (reports.data ?? EMPTY_LIST).results.map(toReportItem),
		generateReport: async (input) => toReportItem(await generateReportFor.mutateAsync(input)),
		audit: (audit.data ?? EMPTY_LIST).results.map(toAuditEvent),
		totals: dashboard.data?.totals ?? null,
		kpiTrend: dashboard.data?.kpi_trend ?? [],
		regionalCompliance: (dashboard.data?.regional_compliance ?? []).map(toRegionalRow),
		expiringDocs: (dashboard.data?.expiring_documents ?? []).map(toExpiringDoc),
		notifications: (dashboard.data?.notifications ?? []).map(toNotification),
		isLoading,
		error: firstError instanceof ApiError ? firstError : null,
		log: () => {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppStateContext.Provider, {
		value,
		children
	});
}
var INSPECTION_STATUS_VALUE = {
	Requested: "requested",
	Scheduled: "scheduled",
	"In Progress": "in_progress",
	Completed: "completed"
};
function toInspectionPatch(patch) {
	const out = {};
	if (patch.scheduled_for !== void 0) out.scheduled_for = patch.scheduled_for;
	if (patch.inspector_name !== void 0) out.inspector_name = patch.inspector_name;
	if (patch.outcome !== void 0) out.outcome = patch.outcome;
	if (patch.status !== void 0) out.status = INSPECTION_STATUS_VALUE[patch.status];
	return out;
}
function useAppState() {
	const ctx = import_react.useContext(AppStateContext);
	if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
	return ctx;
}
/**
* One application in full, addressed by the reference the URL carries.
*
* Only the detail endpoint returns the ten evidence sections, so the review
* screen reads through this rather than picking its row out of the queue.
*/
function useApplicationDetail(reference) {
	const { applicationIdFor, isLoading: listLoading } = useAppState();
	const id = applicationIdFor(reference);
	const query = useProcessingApplication(id);
	return {
		application: query.data ? toApplication(query.data) : null,
		isLoading: listLoading || Boolean(id) && query.isPending,
		error: query.error instanceof ApiError ? query.error : null
	};
}
//#endregion
export { useAppState as _, Panel as a, RegisterState as c, ScoreBar as d, StatCard as f, statusTone as g, sectionLabel as h, PageHeader as i, RiskBadge as l, processingTypeLabel as m, AppStateProvider as n, PanelHeader as o, outstandingFromError as p, PROCESSING_TYPES as r, Pill as s, ActionDialog as t, SECTIONS as u, useApplicationDetail as v, useProcessingChecklist as y };
