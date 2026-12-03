import { a as apiFetchBlob, i as apiFetch, o as apiUrl, u as readTokens } from "./client-CU6z9Orn.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality-B6v6Ryh6.js
var BASE = "/quality";
function fetchQualityCapabilities(signal) {
	return apiFetch(`${BASE}/me/`, { signal });
}
function listQualityApplications(query = {}) {
	return apiFetch(`${BASE}/applications/`, { query });
}
function setDocumentStatus(appId, docId, status) {
	return apiFetch(`${BASE}/applications/${appId}/documents/${docId}/`, {
		method: "PATCH",
		body: { status }
	});
}
function resolveRiskFlag(appId, flagId) {
	return apiFetch(`${BASE}/applications/${appId}/risk-flags/${flagId}/resolve/`, { method: "POST" });
}
function decideQualityApplication(id, input) {
	return apiFetch(`${BASE}/applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function assignApplication(id) {
	return apiFetch(`${BASE}/applications/${id}/assign/`, { method: "POST" });
}
function listSamples(query = {}) {
	return apiFetch(`${BASE}/samples/`, { query });
}
function registerSample(input) {
	return apiFetch(`${BASE}/samples/`, {
		method: "POST",
		body: input
	});
}
function addCustodyEvent(id, input) {
	return apiFetch(`${BASE}/samples/${id}/custody/`, {
		method: "POST",
		body: input
	});
}
/**
* `laboratory` is an organisation id. Only the quality desk may send it, and the
* API refuses a laboratory that is not verified. Leave it out for everyone else.
*/
function createTestRequest(id, input) {
	return apiFetch(`${BASE}/samples/${id}/test-request/`, {
		method: "POST",
		body: {
			methods: input.methods,
			priority: input.priority,
			turnaround: input.turnaround,
			...input.laboratory ? { laboratory: input.laboratory } : {}
		}
	});
}
/**
* Record a measurement. The verdict is not sent: the API derives it from the
* measured value and the buyer-spec limit on the row.
*/
function updateTestResult(sampleId, resultId, input) {
	return apiFetch(`${BASE}/samples/${sampleId}/results/${resultId}/`, {
		method: "PATCH",
		body: input
	});
}
function submitQualityReview(id, input) {
	return apiFetch(`${BASE}/samples/${id}/review/`, {
		method: "POST",
		body: input
	});
}
function listCertificates(query = {}) {
	return apiFetch(`${BASE}/certificates/`, { query });
}
function issueCertificate(sampleId) {
	return apiFetch(`${BASE}/samples/${sampleId}/certificate/`, { method: "POST" });
}
/** The reason is stored on the server with the revocation. */
function revokeCertificate(id, reason) {
	return apiFetch(`${BASE}/certificates/${id}/revoke/`, {
		method: "POST",
		body: { reason }
	});
}
function listBuyerSpecs(query = {}) {
	return apiFetch(`${BASE}/buyer-specs/`, { query });
}
function listQualityNonConformities(query = {}) {
	return apiFetch(`${BASE}/non-conformities/`, { query });
}
function raiseQualityNonConformity(input) {
	return apiFetch(`${BASE}/non-conformities/`, {
		method: "POST",
		body: input
	});
}
function addCorrectiveAction(id, input) {
	return apiFetch(`${BASE}/non-conformities/${id}/capa/`, {
		method: "POST",
		body: input
	});
}
function advanceCorrectiveAction(ncId, actionId) {
	return apiFetch(`${BASE}/non-conformities/${ncId}/capa/${actionId}/advance/`, { method: "POST" });
}
/** The reason is stored on the server with the closure. */
function closeQualityNonConformity(id, reason) {
	return apiFetch(`${BASE}/non-conformities/${id}/close/`, {
		method: "POST",
		body: { reason }
	});
}
function uploadQualityApplicationDocument(appId, docId, file) {
	const form = new FormData();
	form.append("file", file);
	return apiFetch(`${BASE}/applications/${appId}/documents/${docId}/upload/`, {
		method: "POST",
		body: form
	});
}
/**
* Fetch an uploaded document with the bearer token and open it in a new tab.
* The download route is authenticated, so a plain link would arrive without it.
*/
async function openApplicationDocument(appId, docId) {
	const blob = await apiFetchBlob(apiUrl(`${BASE}/applications/${appId}/documents/${docId}/download/`));
	const url = URL.createObjectURL(blob);
	window.open(url, "_blank", "noopener");
	setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
function listQualityNotifications(query = {}) {
	return apiFetch(`${BASE}/notifications/`, { query });
}
function markQualityNotificationRead(id) {
	return apiFetch(`${BASE}/notifications/${id}/read/`, { method: "POST" });
}
/** Unauthenticated: anyone holding the hash from a certificate's QR code can check it. */
function verifyCertificate(hash) {
	return apiFetch(`${BASE}/certificates/verify/${encodeURIComponent(hash)}/`, { auth: false });
}
/**
* One multipart request: the answers as a JSON string under `data`, and each
* attached file under its document type.
*/
function submitQualityProfessionalApplication(input, files) {
	const form = new FormData();
	form.append("data", JSON.stringify(input));
	for (const [documentType, file] of Object.entries(files)) form.append(documentType, file);
	return apiFetch(`${BASE}/professional-applications/`, {
		method: "POST",
		body: form
	});
}
/** Operators see every application; anyone else sees only their own. */
function listQualityProfessionalApplications(query = {}) {
	return apiFetch(`${BASE}/professional-applications/`, { query });
}
function decideQualityProfessionalApplication(id, input) {
	return apiFetch(`${BASE}/professional-applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
/** Same reason as `openApplicationDocument`: the download route needs the token. */
async function openProfessionalDocument(appId, docId) {
	const tokens = readTokens();
	const response = await fetch(apiUrl(`${BASE}/professional-applications/${appId}/documents/${docId}/download/`), { headers: tokens ? { Authorization: `Bearer ${tokens.access}` } : {} });
	if (!response.ok) throw new Error("The document could not be opened.");
	const url = URL.createObjectURL(await response.blob());
	window.open(url, "_blank", "noopener");
	setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
//#endregion
export { verifyCertificate as A, resolveRiskFlag as C, submitQualityReview as D, submitQualityProfessionalApplication as E, updateTestResult as O, registerSample as S, setDocumentStatus as T, listSamples as _, closeQualityNonConformity as a, openProfessionalDocument as b, decideQualityProfessionalApplication as c, listBuyerSpecs as d, listCertificates as f, listQualityProfessionalApplications as g, listQualityNotifications as h, assignApplication as i, uploadQualityApplicationDocument as k, fetchQualityCapabilities as l, listQualityNonConformities as m, addCustodyEvent as n, createTestRequest as o, listQualityApplications as p, advanceCorrectiveAction as r, decideQualityApplication as s, addCorrectiveAction as t, issueCertificate as u, markQualityNotificationRead as v, revokeCertificate as w, raiseQualityNonConformity as x, openApplicationDocument as y };
