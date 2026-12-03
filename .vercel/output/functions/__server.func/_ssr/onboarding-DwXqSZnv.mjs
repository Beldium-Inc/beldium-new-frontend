import { i as apiFetch } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding-DwXqSZnv.js
function fetchOnboardingMe(sector) {
	return apiFetch("/onboarding/me/", { query: { sector } });
}
function listParticipantApplications() {
	return apiFetch("/onboarding/participants/");
}
function registerParticipant(input) {
	return apiFetch("/onboarding/participants/", {
		method: "POST",
		body: input
	});
}
function saveParticipantSection(id, section, data) {
	return apiFetch(`/onboarding/participants/${id}/sections/${section}/`, {
		method: "PUT",
		body: data
	});
}
function uploadParticipantDocument(id, title, file) {
	const form = new FormData();
	form.append("title", title);
	form.append("file", file);
	return apiFetch(`/onboarding/participants/${id}/documents/`, {
		method: "POST",
		body: form
	});
}
function submitParticipantApplication(id) {
	return apiFetch(`/onboarding/participants/${id}/submit/`, { method: "POST" });
}
function useParticipantApplications(enabled = true) {
	return useQuery({
		queryKey: ["onboarding", "participants"],
		queryFn: listParticipantApplications,
		enabled
	});
}
function createRegulatorRequest(input) {
	const form = new FormData();
	for (const [key, value] of Object.entries(input)) {
		if (value === void 0 || value === null || key === "authority_letter") continue;
		form.append(key, Array.isArray(value) ? value.join(",") : String(value));
	}
	if (input.authority_letter) form.append("authority_letter", input.authority_letter);
	return apiFetch("/onboarding/regulator-requests/", {
		method: "POST",
		body: form
	});
}
/** Beldium operators only. */
function listRegulatorRequests(status) {
	return apiFetch("/onboarding/regulator-requests/", { query: { status } });
}
function approveRegulatorRequest(id, sectors) {
	return apiFetch(`/onboarding/regulator-requests/${id}/approve/`, {
		method: "POST",
		body: { sectors }
	});
}
function rejectRegulatorRequest(id, reason) {
	return apiFetch(`/onboarding/regulator-requests/${id}/reject/`, {
		method: "POST",
		body: { reason }
	});
}
function useRegulatorRequests(status) {
	return useQuery({
		queryKey: [
			"onboarding",
			"regulator-requests",
			"all",
			status ?? "any"
		],
		queryFn: () => listRegulatorRequests(status)
	});
}
function useDecideRegulatorRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => input.decision === "approve" ? approveRegulatorRequest(input.id, input.sectors) : rejectRegulatorRequest(input.id, input.reason),
		onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["onboarding", "regulator-requests"] })
	});
}
/**
* Beldium operators verify or reject a participant company once its
* application is submitted (the existing POST /organisations/{id}/decide/).
*/
function decideParticipantOrganisation(organisationId, decision, reason = "") {
	return apiFetch(`/organisations/${organisationId}/decide/`, {
		method: "POST",
		body: {
			decision,
			reason
		}
	});
}
function useDecideParticipantOrganisation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideParticipantOrganisation(input.organisationId, input.decision, input.reason ?? ""),
		onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["onboarding", "participants"] })
	});
}
//#endregion
export { saveParticipantSection as a, useDecideParticipantOrganisation as c, useRegulatorRequests as d, registerParticipant as i, useDecideRegulatorRequest as l, fetchOnboardingMe as n, submitParticipantApplication as o, listParticipantApplications as r, uploadParticipantDocument as s, createRegulatorRequest as t, useParticipantApplications as u };
