import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { $ as useOrganisationDirectory, U as useCurrentUser } from "./queries-DekPZGz_.mjs";
import { A as useMiningApplications, C as useEnvironmentalRecords, D as useLicences, F as useMiningDocuments, I as useMiningInspections, J as useReviewSiteSection, K as useRespondToInfoRequest, L as useMiningNonConformities, M as useMiningCapabilities, O as useMineSite, P as useMiningDashboard, R as useMiningSamples, T as useInfoRequests, V as usePendingReviews, Y as useSafetyIncidents, Z as useSubmitMiningNonConformityEvidence, _ as useCreateMiningNonConformity, et as useUpdateMineSite, f as useCloseMiningNonConformity, h as useCreateInspection, j as useMiningAudit, k as useMineSites, m as useCreateInfoRequest, nt as useUpdatePendingReview, w as useExpiringLicences, z as useOrganisationProfiles } from "./mining-queries-CklOos_r.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-klygm7QU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function invert(m) {
	const out = {};
	for (const k in m) out[m[k]] = k;
	return out;
}
var siteStatusToUi = {
	operational: "Operational",
	under_review: "Under Review",
	suspended: "Suspended",
	care_maintenance: "Care & Maintenance"
};
invert(siteStatusToUi);
var siteRiskToUi = {
	low: "Low",
	medium: "Medium",
	high: "High"
};
invert(siteRiskToUi);
var sectionStatusToUi = {
	pending: "Pending",
	under_review: "Under Review",
	verified: "Verified",
	rejected: "Rejected",
	info_requested: "Info Requested",
	inspection_requested: "Inspection Requested",
	flagged: "Flagged"
};
invert(sectionStatusToUi);
var ncSeverityToUi = {
	minor: "Minor",
	major: "Major",
	critical: "Critical"
};
var ncSeverityToApi = invert(ncSeverityToUi);
var ncStatusToUi = {
	open: "Open",
	in_progress: "In Progress",
	awaiting_review: "Awaiting Review",
	closed: "Closed",
	escalated: "Escalated"
};
invert(ncStatusToUi);
var inspectionStatusToUi = {
	requested: "Requested",
	scheduled: "Scheduled",
	completed: "Completed",
	overdue: "Overdue"
};
invert(inspectionStatusToUi);
var inspectionResultToUi = {
	pass: "Pass",
	pass_with_observations: "Pass with Observations",
	fail: "Fail"
};
invert(inspectionResultToUi);
var sampleStatusToUi = {
	verified: "Verified",
	pending: "Pending",
	disputed: "Disputed"
};
invert(sampleStatusToUi);
var licenceStatusToUi = {
	active: "Active",
	expiring: "Expiring",
	expired: "Expired",
	suspended: "Suspended"
};
invert(licenceStatusToUi);
var documentStatusToUi = {
	pending: "Pending",
	verified: "Verified",
	rejected: "Rejected",
	expired: "Expired",
	superseded: "Replaced"
};
invert(documentStatusToUi);
var evidenceStatusToUi = {
	pending: "Pending",
	verified: "Verified",
	rejected: "Rejected",
	expired: "Expired"
};
invert(evidenceStatusToUi);
var envStatusToUi = {
	within_limit: "Within Limit",
	watch: "Watch",
	breach: "Breach"
};
invert(envStatusToUi);
var safetyStatusToUi = {
	investigating: "Investigating",
	closed: "Closed"
};
invert(safetyStatusToUi);
invert({
	certified: "Certified",
	due_inspection: "Due Inspection",
	out_of_service: "Out of Service"
});
var applicationStatusToUi = {
	pending: "Pending",
	under_review: "Under Review",
	approved: "Approved",
	rejected: "Rejected",
	info_requested: "Info Requested"
};
invert(applicationStatusToUi);
var pendingReviewStatusToUi = {
	queued: "Queued",
	in_progress: "In Progress",
	completed: "Completed"
};
invert(pendingReviewStatusToUi);
var infoRequestStatusToUi = {
	open: "Open",
	responded: "Responded",
	closed: "Closed"
};
invert(infoRequestStatusToUi);
var priorityToUi = {
	low: "Low",
	normal: "Normal",
	high: "High"
};
var priorityToApi = invert(priorityToUi);
function isoDate(iso) {
	return iso ? iso.slice(0, 10) : "";
}
function toEvidence(row) {
	return {
		id: row.id,
		name: row.name,
		kind: [
			"PDF",
			"Image",
			"Certificate",
			"Spreadsheet",
			"Report"
		].includes(row.kind) ? row.kind : "PDF",
		uploaded: isoDate(row.created_at),
		size: "",
		status: evidenceStatusToUi[row.status],
		fileUrl: row.file_url,
		originalName: row.original_name,
		uploadedBy: row.uploaded_by_name,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
function toScoreFactor(row) {
	const trend = row.trend === "up" || row.trend === "down" ? row.trend : "flat";
	return {
		id: row.id,
		label: row.label,
		weight: row.weight,
		score: row.score,
		reason: row.reason,
		trend
	};
}
function toReviewSection(row) {
	return {
		key: row.key,
		title: row.title || row.label,
		summary: row.summary,
		weight: row.weight,
		score: row.score,
		status: sectionStatusToUi[row.status],
		fields: row.fields,
		evidence: row.evidence.map(toEvidence),
		...row.decision_note ? { decisionNote: row.decision_note } : {},
		...row.decided_by_name ? { decidedBy: row.decided_by_name } : {},
		...row.decided_at ? { decidedAt: row.decided_at } : {}
	};
}
var SECTION_KEYS = [
	"corporate",
	"licence",
	"site",
	"ownership",
	"environmental",
	"safety",
	"equipment",
	"production",
	"sampling",
	"inspection"
];
function toMineSite(row) {
	const verification = row.verification;
	return {
		id: row.id,
		code: row.code,
		name: row.name,
		orgId: row.organisation ?? "",
		mineral: row.mineral,
		state: row.state,
		lga: row.lga,
		lat: row.latitude ?? 0,
		lng: row.longitude ?? 0,
		areaHa: row.area_ha ?? 0,
		licenceId: "",
		status: siteStatusToUi[row.status],
		complianceScore: row.compliance_score,
		risk: siteRiskToUi[row.risk],
		capacityTpa: row.capacity_tpa ?? 0,
		currentTpa: row.current_tpa ?? 0,
		workforce: row.workforce ?? 0,
		lastInspection: row.last_inspection_on ?? "",
		verification: {
			site: Boolean(verification?.site),
			licence: Boolean(verification?.licence),
			documents: Boolean(verification?.documents),
			gps: Boolean(verification?.gps)
		},
		scoreFactors: row.score_factors.map(toScoreFactor),
		riskReasons: (Array.isArray(row.risk_reasons) ? row.risk_reasons : []).map((r) => typeof r === "string" ? r : [r.label, r.detail].filter(Boolean).join(": ")),
		sections: [],
		production: Array.isArray(row.production) ? row.production : [],
		inventory: Array.isArray(row.inventory) ? row.inventory : [],
		transactions: Array.isArray(row.transactions) ? row.transactions : []
	};
}
function toMineSiteDetail(row) {
	const site = toMineSite(row);
	const sections = row.sections.map(toReviewSection);
	for (const key of SECTION_KEYS) if (!sections.some((s) => s.key === key)) sections.push({
		key,
		title: key,
		summary: "",
		weight: 0,
		score: 0,
		status: "Pending",
		fields: [],
		evidence: []
	});
	return {
		...site,
		sections
	};
}
function toApplication(row) {
	return {
		id: row.id,
		ref: row.reference,
		orgId: row.organisation ?? "",
		siteName: row.site_name,
		type: row.type,
		mineral: row.mineral,
		submitted: row.submitted_on ?? "",
		stage: row.stage,
		status: applicationStatusToUi[row.status],
		assignedTo: row.assigned_to ?? "Unassigned",
		slaDays: row.sla_days ?? 0
	};
}
function toCorrectiveSubmission(row) {
	const decision = row.decision === "accepted" ? "Accepted" : row.decision === "rejected" ? "Rejected" : void 0;
	return {
		id: row.id,
		at: row.created_at,
		by: row.submitted_by_name,
		message: row.message,
		attachments: row.file ? [row.file] : [],
		...decision ? { decision } : {},
		...row.decision_note ? { decisionNote: row.decision_note } : {},
		...row.decided_at ? { decidedAt: row.decided_at } : {}
	};
}
function toNonConformity(row) {
	return {
		id: row.id,
		ref: row.reference,
		siteId: row.site,
		title: row.title,
		category: row.category,
		severity: ncSeverityToUi[row.severity],
		requiredAction: row.required_action,
		responsiblePerson: row.responsible_person,
		deadline: row.deadline,
		raisedBy: "",
		raisedAt: isoDate(row.created_at),
		status: ncStatusToUi[row.status],
		submissions: row.submissions.map(toCorrectiveSubmission)
	};
}
function toInspection(row) {
	return {
		id: row.id,
		ref: row.reference,
		siteId: row.site,
		type: row.type,
		scheduled: row.scheduled_for ?? "",
		inspector: row.inspector_display,
		status: inspectionStatusToUi[row.status],
		...row.result ? { result: inspectionResultToUi[row.result] } : {},
		findings: [],
		...row.notes ? { notes: row.notes } : {}
	};
}
function toSample(row) {
	return {
		id: row.id,
		ref: row.reference,
		siteId: row.site,
		collected: row.collected_on,
		lab: row.lab,
		certificate: row.certificate,
		li2o: row.li2o_percent ?? 0,
		fe2o3: row.fe2o3_percent ?? 0,
		moisture: row.moisture_percent ?? 0,
		status: sampleStatusToUi[row.status],
		method: row.method,
		chainOfCustody: row.chain_of_custody ? [row.chain_of_custody] : []
	};
}
function toPendingReview(row) {
	return {
		id: row.id,
		siteId: row.site,
		subject: row.subject,
		type: row.type,
		priority: priorityToUi[row.priority],
		submitted: row.submitted_on ?? "",
		due: row.due_on ?? "",
		status: pendingReviewStatusToUi[row.status],
		assignedTo: row.assigned_to ?? "Unassigned"
	};
}
function toInfoRequest(row) {
	return {
		id: row.id,
		siteId: row.site,
		section: row.section || "general",
		subject: row.subject,
		details: row.details,
		requestedFrom: row.site_name,
		requestedBy: row.requested_by_name,
		requestedAt: isoDate(row.created_at),
		dueBy: row.due_by ?? "",
		priority: priorityToUi[row.priority],
		status: infoRequestStatusToUi[row.status],
		...row.response_at ? { response: {
			at: row.response_at,
			by: "",
			message: row.response_message,
			attachments: []
		} } : {}
	};
}
function toLicenceDoc(row) {
	return {
		id: row.id,
		number: row.number,
		type: row.type,
		siteId: row.site,
		orgId: "",
		issued: row.issued_on ?? "",
		expiry: row.expires_on ?? "",
		status: licenceStatusToUi[row.status],
		authority: row.authority
	};
}
function toDocumentRecord(row) {
	return {
		id: row.id,
		name: row.name,
		category: row.category,
		siteId: row.site,
		uploaded: isoDate(row.created_at),
		...row.expires_on ? { expiry: row.expires_on } : {},
		status: documentStatusToUi[row.status],
		owner: row.uploaded_by_name
	};
}
function toEnvRecord(row) {
	return {
		id: row.id,
		siteId: row.site,
		metric: row.metric,
		value: row.value,
		limit: row.limit,
		status: envStatusToUi[row.status],
		measured: row.measured_on
	};
}
function toSafetyIncident(row) {
	return {
		id: row.id,
		siteId: row.site,
		date: row.date,
		type: row.type,
		severity: [
			"Minor",
			"Major",
			"Critical"
		].includes(row.severity) ? row.severity : "Minor",
		lostDays: row.lost_days,
		status: safetyStatusToUi[row.status],
		summary: row.summary
	};
}
var ORG_STATUS_UI = {
	verified: "Active",
	rejected: "Suspended",
	unverified: "Under Review",
	pending: "Under Review"
};
function toOrganisation(row, profile, sitesForOrg) {
	const scores = sitesForOrg.map((s) => s.complianceScore);
	const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
	return {
		id: row.id,
		name: row.name,
		rcNumber: row.registration_number,
		type: row.organisation_type,
		hq: row.address,
		contact: "",
		email: row.email,
		phone: row.phone_number,
		onboarded: isoDate(row.submitted_at),
		status: ORG_STATUS_UI[row.verification_status] ?? "Under Review",
		complianceScore: avg,
		risk: avg >= 80 ? "Low" : avg >= 60 ? "Medium" : "High",
		siteCount: sitesForOrg.length,
		directors: profile?.directors ?? [],
		beneficialOwners: profile?.beneficial_owners ?? []
	};
}
var ROLE_TITLE = {
	partner: "Mining Compliance Partner",
	miner: "Managing Director",
	regulator: "Regulatory Oversight Officer"
};
function audienceToRole(audience, fallback) {
	if (audience === "regulator") return "regulator";
	if (audience === "miner") return "miner";
	if (audience === "operator" || audience === "partner") return "partner";
	return fallback;
}
function initialsOf(name) {
	const parts = name.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "??";
	return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
var StoreContext = (0, import_react.createContext)(null);
var EMPTY_LIST = { results: [] };
function PrototypeStoreProvider({ children, role, onSignOut }) {
	const currentUser = useCurrentUser();
	const capabilities = useMiningCapabilities();
	const dashboard = useMiningDashboard();
	const sitesQuery = useMineSites();
	const nonConformitiesQuery = useMiningNonConformities();
	const inspectionsQuery = useMiningInspections();
	const samplesQuery = useMiningSamples();
	const applicationsQuery = useMiningApplications();
	const reviewsQuery = usePendingReviews();
	const infoRequestsQuery = useInfoRequests();
	const licencesQuery = useLicences();
	useExpiringLicences();
	const documentsQuery = useMiningDocuments();
	const envRecordsQuery = useEnvironmentalRecords();
	const safetyIncidentsQuery = useSafetyIncidents();
	const orgProfilesQuery = useOrganisationProfiles();
	const orgDirectory = useOrganisationDirectory();
	const auditQuery = useMiningAudit();
	const reviewSection = useReviewSiteSection();
	const updateSite = useUpdateMineSite();
	const createInspectionFor = useCreateInspection();
	const createInfoRequestFor = useCreateInfoRequest();
	const respondToInfoRequestFor = useRespondToInfoRequest();
	const createNonConformityFor = useCreateMiningNonConformity();
	const submitEvidenceFor = useSubmitMiningNonConformityEvidence();
	const closeNonConformityFor = useCloseMiningNonConformity();
	const updateReviewFor = useUpdatePendingReview();
	const audience = capabilities.data?.audience;
	const effectiveRole = audienceToRole(audience, role);
	const user = (0, import_react.useMemo)(() => {
		const account = currentUser.data;
		if (!account) return null;
		const name = [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email;
		return {
			name,
			initials: initialsOf(name),
			title: ROLE_TITLE[effectiveRole],
			isStaff: Boolean(account.is_staff)
		};
	}, [currentUser.data, effectiveRole]);
	const sites = (0, import_react.useMemo)(() => (sitesQuery.data ?? EMPTY_LIST).results.map(toMineSite), [sitesQuery.data]);
	const nonConformities = (0, import_react.useMemo)(() => (nonConformitiesQuery.data ?? EMPTY_LIST).results.map(toNonConformity), [nonConformitiesQuery.data]);
	const inspections = (0, import_react.useMemo)(() => (inspectionsQuery.data ?? EMPTY_LIST).results.map(toInspection), [inspectionsQuery.data]);
	const samples = (0, import_react.useMemo)(() => (samplesQuery.data ?? EMPTY_LIST).results.map(toSample), [samplesQuery.data]);
	const applications = (0, import_react.useMemo)(() => (applicationsQuery.data ?? EMPTY_LIST).results.map(toApplication), [applicationsQuery.data]);
	const reviews = (0, import_react.useMemo)(() => (reviewsQuery.data ?? EMPTY_LIST).results.map(toPendingReview), [reviewsQuery.data]);
	const infoRequests = (0, import_react.useMemo)(() => (infoRequestsQuery.data ?? EMPTY_LIST).results.map(toInfoRequest), [infoRequestsQuery.data]);
	const licences = (0, import_react.useMemo)(() => (licencesQuery.data ?? EMPTY_LIST).results.map(toLicenceDoc), [licencesQuery.data]);
	const documents = (0, import_react.useMemo)(() => (documentsQuery.data ?? EMPTY_LIST).results.map(toDocumentRecord), [documentsQuery.data]);
	const envRecords = (0, import_react.useMemo)(() => (envRecordsQuery.data ?? EMPTY_LIST).results.map(toEnvRecord), [envRecordsQuery.data]);
	const safetyIncidents = (0, import_react.useMemo)(() => (safetyIncidentsQuery.data ?? EMPTY_LIST).results.map(toSafetyIncident), [safetyIncidentsQuery.data]);
	const organisations = (0, import_react.useMemo)(() => {
		const profiles = (orgProfilesQuery.data ?? EMPTY_LIST).results;
		return (orgDirectory.data ?? EMPTY_LIST).results.map((row) => {
			return toOrganisation(row, profiles.find((p) => p.organisation === row.id), sites.filter((s) => s.orgId === row.id));
		});
	}, [
		orgProfilesQuery.data,
		orgDirectory.data,
		sites
	]);
	const activity = (0, import_react.useMemo)(() => (auditQuery.data ?? EMPTY_LIST).results.map((row) => ({
		id: row.id,
		at: row.created_at.slice(0, 16).replace("T", " "),
		actor: row.actor,
		role: row.role || "partner",
		action: row.action,
		detail: row.detail,
		...row.target ? { target: row.target } : {},
		tone: "neutral"
	})), [auditQuery.data]);
	const notifications = (0, import_react.useMemo)(() => (dashboard.data?.notifications ?? []).map((raw, i) => {
		const n = raw;
		return {
			id: String(n["id"] ?? i),
			at: String(n["at"] ?? ""),
			title: String(n["title"] ?? ""),
			body: String(n["body"] ?? ""),
			tone: [
				"neutral",
				"positive",
				"warning",
				"negative"
			].includes(n["tone"]) ? n["tone"] : "neutral",
			read: Boolean(n["read"]),
			audience: Array.isArray(n["audience"]) ? n["audience"] : [
				"partner",
				"miner",
				"regulator"
			]
		};
	}), [dashboard.data]);
	const complianceTrend = (0, import_react.useMemo)(() => (dashboard.data?.kpi_trend ?? []).map((raw) => {
		const p = raw;
		return {
			month: String(p["month"] ?? ""),
			score: Number(p["score"] ?? 0),
			inspections: Number(p["inspections"] ?? 0),
			nonConformities: Number(p["non_conformities"] ?? p["nonConformities"] ?? 0)
		};
	}), [dashboard.data]);
	const queries = [
		currentUser,
		capabilities,
		dashboard,
		sitesQuery,
		nonConformitiesQuery,
		inspectionsQuery,
		samplesQuery,
		applicationsQuery,
		reviewsQuery,
		infoRequestsQuery,
		licencesQuery,
		documentsQuery,
		envRecordsQuery,
		safetyIncidentsQuery,
		orgProfilesQuery,
		orgDirectory,
		auditQuery
	];
	const isLoading = queries.some((q) => q.isPending);
	const firstError = queries.map((q) => q.error).find(Boolean) ?? null;
	const logout = onSignOut;
	const resetDemo = (0, import_react.useCallback)(() => {}, []);
	const markNotificationsRead = (0, import_react.useCallback)(() => {}, []);
	const logActivity = (0, import_react.useCallback)(() => {}, []);
	const decideSection = (0, import_react.useCallback)(async (siteId, section, decision, note) => {
		const status = decision === "Verify" ? "verified" : decision === "Reject" ? "rejected" : decision === "Request Inspection" ? "inspection_requested" : decision === "Flag" ? "flagged" : "info_requested";
		await reviewSection.mutateAsync({
			id: siteId,
			key: section,
			status,
			note: note || void 0
		});
		if (decision === "Request Inspection") await createInspectionFor.mutateAsync({
			site: siteId,
			type: "follow_up",
			inspector_name: "Unassigned"
		});
	}, [reviewSection, createInspectionFor]);
	const requestInformation = (0, import_react.useCallback)(async (input) => {
		await createInfoRequestFor.mutateAsync({
			site: input.siteId,
			section: input.section === "general" ? void 0 : input.section,
			subject: input.subject,
			details: input.details,
			due_by: input.dueBy,
			priority: priorityToApi[input.priority]
		});
	}, [createInfoRequestFor]);
	const respondToInfoRequest = (0, import_react.useCallback)(async (id, message) => {
		await respondToInfoRequestFor.mutateAsync({
			id,
			message
		});
	}, [respondToInfoRequestFor]);
	const raiseNonConformity = (0, import_react.useCallback)(async (input) => {
		await createNonConformityFor.mutateAsync({
			site: input.siteId,
			title: input.title,
			category: input.category,
			severity: ncSeverityToApi[input.severity],
			required_action: input.requiredAction,
			responsible_person: input.responsiblePerson,
			deadline: input.deadline
		});
	}, [createNonConformityFor]);
	const submitCorrectiveAction = (0, import_react.useCallback)(async (ncId, message) => {
		await submitEvidenceFor.mutateAsync({
			id: ncId,
			message
		});
	}, [submitEvidenceFor]);
	const decideCorrectiveAction = (0, import_react.useCallback)(async (ncId, _submissionId, decision, note) => {
		await closeNonConformityFor.mutateAsync({
			id: ncId,
			accept: decision === "Accepted",
			note: note || void 0
		});
	}, [closeNonConformityFor]);
	const requestInspection = (0, import_react.useCallback)(async (siteId, _type, note) => {
		await createInspectionFor.mutateAsync({
			site: siteId,
			type: "follow_up",
			inspector_name: "Unassigned",
			scheduled_for: null
		});
	}, [createInspectionFor]);
	const startReview = (0, import_react.useCallback)(async (reviewId) => {
		await updateReviewFor.mutateAsync({
			id: reviewId,
			patch: { status: "in_progress" }
		});
	}, [updateReviewFor]);
	const completeReview = (0, import_react.useCallback)(async (reviewId) => {
		await updateReviewFor.mutateAsync({
			id: reviewId,
			patch: { status: "completed" }
		});
	}, [updateReviewFor]);
	const regulatorAction = (0, import_react.useCallback)(async (kind, siteId) => {
		if (kind === "Flag Site") await updateSite.mutateAsync({
			id: siteId,
			patch: {
				status: "under_review",
				risk: "high"
			}
		});
	}, [updateSite]);
	const value = {
		role: effectiveRole,
		user,
		actorName: user?.name ?? "System",
		hydrated: !isLoading,
		isLoading,
		error: firstError instanceof ApiError ? firstError : null,
		sites,
		nonConformities,
		infoRequests,
		inspections,
		reviews,
		applications,
		documents,
		activity,
		notifications,
		licences,
		organisations,
		envRecords,
		safetyIncidents,
		samples,
		complianceTrend,
		logout,
		resetDemo,
		markNotificationsRead,
		decideSection,
		requestInformation,
		respondToInfoRequest,
		raiseNonConformity,
		submitCorrectiveAction,
		decideCorrectiveAction,
		requestInspection,
		completeReview,
		startReview,
		regulatorAction,
		logActivity
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreContext.Provider, {
		value,
		children
	});
}
function useStore() {
	const ctx = (0, import_react.useContext)(StoreContext);
	if (!ctx) throw new Error("useStore must be used inside PrototypeStoreProvider");
	return ctx;
}
/**
* One site in full, including its ten review sections. The list read used by
* `useStore().sites` intentionally omits them, mirroring the API's list/detail split.
*/
function useSiteDetail(siteId) {
	const query = useMineSite(siteId);
	return {
		site: query.data ? toMineSiteDetail(query.data) : null,
		isLoading: query.isPending,
		error: query.error instanceof ApiError ? query.error : null
	};
}
//#endregion
export { useStore as i, toMineSiteDetail as n, useSiteDetail as r, PrototypeStoreProvider as t };
