import { a as apiFetchBlob, i as apiFetch, o as apiUrl } from "./client-CU6z9Orn.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance-dZkCN9Oi.js
var BASE = "/governance";
var FULL_PAGE = { page_size: 100 };
var GOVERNANCE_SECTORS = [
	{
		value: "all",
		label: "All sectors"
	},
	{
		value: "mining",
		label: "Mining"
	},
	{
		value: "quality",
		label: "Quality & Control"
	},
	{
		value: "logistics",
		label: "Logistics"
	},
	{
		value: "warehousing",
		label: "Warehousing"
	},
	{
		value: "processing",
		label: "Processing"
	},
	{
		value: "export",
		label: "Exports"
	},
	{
		value: "marketplace",
		label: "Marketplace"
	}
];
var list = (path, signal, query = {}) => apiFetch(`${BASE}/${path}/`, {
	query: {
		...FULL_PAGE,
		...query
	},
	signal
}).then((page) => page.results);
var fetchGovernanceMe = (signal) => apiFetch(`${BASE}/me/`, { signal });
var fetchGovernancePeople = (signal) => apiFetch(`${BASE}/people/`, { signal });
var fetchGovernanceDashboard = (sector, signal) => apiFetch(`${BASE}/dashboard/`, {
	query: { sector },
	signal
});
var fetchGovernanceCompliance = (signal) => apiFetch(`${BASE}/compliance/`, { signal });
var fetchGovernanceAudit = (signal) => apiFetch(`${BASE}/audit/`, {
	query: { limit: 200 },
	signal
});
var listGovernanceReports = (signal) => apiFetch(`${BASE}/reports/`, { signal });
var listGovernancePolicies = (signal) => list("policies", signal);
var getGovernancePolicy = (id, signal) => apiFetch(`${BASE}/policies/${id}/`, { signal });
var createGovernancePolicy = (body) => apiFetch(`${BASE}/policies/`, {
	method: "POST",
	body
});
var updateGovernancePolicy = (id, body) => apiFetch(`${BASE}/policies/${id}/`, {
	method: "PATCH",
	body
});
var transitionGovernancePolicy = (id, action, comment = "") => apiFetch(`${BASE}/policies/${id}/transition/`, {
	method: "POST",
	body: {
		action,
		comment
	}
});
var listGovernanceRisks = (signal) => list("risks", signal);
var createGovernanceRisk = (body) => apiFetch(`${BASE}/risks/`, {
	method: "POST",
	body
});
var updateGovernanceRisk = (id, body) => apiFetch(`${BASE}/risks/${id}/`, {
	method: "PATCH",
	body
});
var escalateGovernanceRisk = (id, comment) => apiFetch(`${BASE}/risks/${id}/escalate/`, {
	method: "POST",
	body: { comment }
});
var setGovernanceRiskStatus = (id, status, comment = "") => apiFetch(`${BASE}/risks/${id}/set-status/`, {
	method: "POST",
	body: {
		status,
		comment
	}
});
var listGovernanceFindings = (signal) => list("findings", signal);
var createGovernanceFinding = (body) => apiFetch(`${BASE}/findings/`, {
	method: "POST",
	body
});
var verifyGovernanceFinding = (id, comment = "") => apiFetch(`${BASE}/findings/${id}/verify/`, {
	method: "POST",
	body: { comment }
});
var escalateGovernanceFinding = (id, comment) => apiFetch(`${BASE}/findings/${id}/escalate/`, {
	method: "POST",
	body: { comment }
});
var closeGovernanceFinding = (id, resolution) => apiFetch(`${BASE}/findings/${id}/close/`, {
	method: "POST",
	body: { resolution }
});
var listGovernanceStakeholders = (signal) => list("stakeholders", signal, { is_active: "true" });
var createGovernanceStakeholder = (body) => apiFetch(`${BASE}/stakeholders/`, {
	method: "POST",
	body
});
var updateGovernanceStakeholder = (id, body) => apiFetch(`${BASE}/stakeholders/${id}/`, {
	method: "PATCH",
	body
});
var listGovernanceMilestones = (signal) => list("milestones", signal);
var createGovernanceMilestone = (body) => apiFetch(`${BASE}/milestones/`, {
	method: "POST",
	body
});
var updateGovernanceMilestone = (id, body) => apiFetch(`${BASE}/milestones/${id}/`, {
	method: "PATCH",
	body
});
var listGovernanceAssessments = (signal) => list("assessments", signal);
var createGovernanceAssessment = (body) => apiFetch(`${BASE}/assessments/`, {
	method: "POST",
	body
});
var createGovernanceScenario = (body) => apiFetch(`${BASE}/scenarios/`, {
	method: "POST",
	body
});
var listGovernanceDocuments = (signal) => list("documents", signal);
function uploadGovernanceDocument(input) {
	const form = new FormData();
	form.append("name", input.name);
	form.append("document_type", input.document_type);
	form.append("classification", input.classification);
	form.append("file", input.file);
	return apiFetch(`${BASE}/documents/`, {
		method: "POST",
		body: form
	});
}
function saveBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
async function downloadGovernanceDocument(doc) {
	saveBlob(await apiFetchBlob(apiUrl(`${BASE}/documents/${doc.id}/download/`)), doc.original_filename);
}
async function downloadGovernanceReport(kind, output) {
	saveBlob(await apiFetchBlob(apiUrl(`${BASE}/reports/${kind}/?output=${output}`)), `beldium-governance-${kind}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.${output}`);
}
var askGovernanceCopilot = (question) => apiFetch(`${BASE}/copilot/`, {
	method: "POST",
	body: { question }
});
var listGovernanceMembers = (signal) => list("members", signal);
var decideGovernanceMember = (id, body) => apiFetch(`${BASE}/members/${id}/decide/`, {
	method: "POST",
	body
});
var listGovernanceInvitations = (signal) => list("invitations", signal);
var createGovernanceInvitation = (body) => apiFetch(`${BASE}/invitations/`, {
	method: "POST",
	body
});
var resendGovernanceInvitation = (id) => apiFetch(`${BASE}/invitations/${id}/resend/`, { method: "POST" });
var revokeGovernanceInvitation = (id) => apiFetch(`${BASE}/invitations/${id}/revoke/`, { method: "POST" });
var lookupGovernanceInvitation = (token) => apiFetch(`${BASE}/invitations/lookup/`, {
	method: "POST",
	body: { token },
	auth: false
});
var acceptGovernanceInvitation = (token) => apiFetch(`${BASE}/invitations/accept/`, {
	method: "POST",
	body: { token }
});
var requestGovernanceAccess = (body) => apiFetch(`${BASE}/access-requests/`, {
	method: "POST",
	body
});
//#endregion
export { listGovernancePolicies as A, updateGovernanceMilestone as B, getGovernancePolicy as C, listGovernanceInvitations as D, listGovernanceFindings as E, requestGovernanceAccess as F, verifyGovernanceFinding as G, updateGovernanceRisk as H, resendGovernanceInvitation as I, revokeGovernanceInvitation as L, listGovernanceRisks as M, listGovernanceStakeholders as N, listGovernanceMembers as O, lookupGovernanceInvitation as P, setGovernanceRiskStatus as R, fetchGovernancePeople as S, listGovernanceDocuments as T, updateGovernanceStakeholder as U, updateGovernancePolicy as V, uploadGovernanceDocument as W, escalateGovernanceRisk as _, createGovernanceAssessment as a, fetchGovernanceDashboard as b, createGovernanceMilestone as c, createGovernanceScenario as d, createGovernanceStakeholder as f, escalateGovernanceFinding as g, downloadGovernanceReport as h, closeGovernanceFinding as i, listGovernanceReports as j, listGovernanceMilestones as k, createGovernancePolicy as l, downloadGovernanceDocument as m, acceptGovernanceInvitation as n, createGovernanceFinding as o, decideGovernanceMember as p, askGovernanceCopilot as r, createGovernanceInvitation as s, GOVERNANCE_SECTORS as t, createGovernanceRisk as u, fetchGovernanceAudit as v, listGovernanceAssessments as w, fetchGovernanceMe as x, fetchGovernanceCompliance as y, transitionGovernancePolicy as z };
