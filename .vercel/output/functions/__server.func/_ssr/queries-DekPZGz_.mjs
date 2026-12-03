import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as clearTokens, h as writeTokens, i as apiFetch, l as hasSession, m as subscribeTokens, s as bindCrossTabSync, t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/queries-DekPZGz_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Create an account. The backend emails a six-digit code; the account cannot
* sign in until `verifyEmail` consumes it.
*/
function register(input) {
	return apiFetch("/auth/register/", {
		method: "POST",
		body: input,
		auth: false
	});
}
/**
* Consume the signup code. This returns a token pair, so a verified account is
* signed in immediately without a second round-trip through the login form.
*/
async function verifyEmail(input) {
	const response = await apiFetch("/auth/verify-email/", {
		method: "POST",
		body: input,
		auth: false
	});
	if (typeof response.access === "string") writeTokens({ access: response.access });
	return response;
}
/**
* Ask for another signup code. The reply is deliberately the same whether or
* not the address has an unverified account, so don't infer existence from it.
*/
function resendVerification(email) {
	return apiFetch("/auth/resend-verification/", {
		method: "POST",
		body: { email },
		auth: false
	});
}
/**
* Ask for a password reset code. The reply is the same whether or not an
* account exists for the address, so never tell the person which it was.
*/
function requestPasswordReset(email) {
	return apiFetch("/auth/password-reset/request/", {
		method: "POST",
		body: { email },
		auth: false
	});
}
/**
* Set a new password with the six-digit code from the reset email. The server
* signs the account out everywhere, so the person signs in again afterwards.
*/
function confirmPasswordReset(input) {
	return apiFetch("/auth/password-reset/confirm/", {
		method: "POST",
		body: input,
		auth: false
	});
}
function isMfaChallenge(result) {
	return "mfa_required" in result && result.mfa_required === true;
}
/**
* Exchange credentials for a token pair, or for a two-step challenge when the
* account has an authenticator app. Throws `email_not_verified` (403) on an
* unverified account.
*/
async function login(input) {
	const result = await apiFetch("/auth/token/", {
		method: "POST",
		body: input,
		auth: false
	});
	if (!isMfaChallenge(result)) writeTokens(result);
	return result;
}
/** Second sign-in step: the challenge plus an authenticator or backup code. */
async function verifyMfa(input) {
	const tokens = await apiFetch("/auth/mfa/verify/", {
		method: "POST",
		body: input,
		auth: false
	});
	writeTokens(tokens);
	return tokens;
}
function fetchMfaStatus() {
	return apiFetch("/auth/mfa/");
}
/** Starts (or restarts) pairing. Returns the secret and the otpauth:// link for the QR code. */
function startMfaSetup() {
	return apiFetch("/auth/mfa/setup/", { method: "POST" });
}
/** Finishes pairing. The backup codes come back once and are never shown again. */
function confirmMfaSetup(code) {
	return apiFetch("/auth/mfa/confirm/", {
		method: "POST",
		body: { code }
	});
}
function disableMfa(input) {
	return apiFetch("/auth/mfa/disable/", {
		method: "POST",
		body: input
	});
}
function regenerateBackupCodes(code) {
	return apiFetch("/auth/mfa/backup-codes/", {
		method: "POST",
		body: { code }
	});
}
function fetchCurrentUser(signal) {
	return apiFetch("/auth/me/", { signal });
}
/**
* End the session. The refresh token is blacklisted server-side so it cannot be
* replayed. The local pair is cleared either way: a
* failed call must not strand someone signed in.
*/
async function logout() {
	try {
		if (hasSession()) await apiFetch("/auth/logout/", {
			method: "POST",
			body: {}
		});
	} catch {} finally {
		clearTokens();
	}
}
/** Organisations the signed-in user belongs to. */
function listOrganisations(query = {}) {
	return apiFetch("/organisations/", { query: { ...query } });
}
/** Every verified organisation, whether or not the user belongs to it. */
function organisationDirectory(query = {}) {
	return apiFetch("/organisations/directory/", { query: { ...query } });
}
function getOrganisation(id) {
	return apiFetch(`/organisations/${id}/`);
}
/** Creates the organisation and makes the caller its owner. */
function createOrganisation(input) {
	return apiFetch("/organisations/", {
		method: "POST",
		body: input
	});
}
function updateOrganisation(id, patch) {
	return apiFetch(`/organisations/${id}/`, {
		method: "PATCH",
		body: patch
	});
}
/**
* is_staff only on the backend (organisations/views.py
* OrganisationViewSet.dedupe_duplicates). Groups organisations by
* (name, organisation_type) and, for any group with more than one row,
* keeps a single verified organisation if there is exactly one, otherwise
* the oldest — apply: true actually deletes the rest (and their orphanable
* mine sites / mining applications); omit it (or pass false) for a dry run.
*/
function dedupeOrganisations(apply) {
	return apiFetch("/organisations/dedupe_duplicates/", {
		method: "POST",
		body: { apply }
	});
}
function listMembers(id) {
	return apiFetch(`/organisations/${id}/members/`);
}
/** Administrators only. */
function listInvitations(id) {
	return apiFetch(`/organisations/${id}/invitations/`);
}
/** Administrators only. `expires_at` must be in the future. */
function createInvitation(id, input) {
	return apiFetch(`/organisations/${id}/invitations/`, {
		method: "POST",
		body: input
	});
}
/** Administrators only: every request to join this organisation. */
function listOrganisationJoinRequests(id) {
	return apiFetch(`/organisations/${id}/join-requests/`);
}
/** Redeem an invitation token. The invitation must match the caller's email. */
/**
* Pass the sector the person is signing up in: an invitation from another
* sector's organisation is refused (409 invitation_wrong_sector).
*/
function acceptInvitation(token, sector) {
	return apiFetch("/invitations/accept/", {
		method: "POST",
		body: sector ? {
			token,
			sector
		} : { token }
	});
}
/** The caller's own join requests. */
function listMyJoinRequests(query = {}) {
	return apiFetch("/join-requests/", { query: { ...query } });
}
/** The requester withdraws a join request that is still pending (backend task BE-O4). */
function cancelJoinRequest(id) {
	return apiFetch(`/join-requests/${id}/cancel/`, { method: "POST" });
}
function createJoinRequest(input) {
	return apiFetch("/join-requests/", {
		method: "POST",
		body: input
	});
}
/** Name the organisation behind a join code before asking to join it. */
/** With a sector, a code from another sector answers 409 join_code_wrong_sector. */
function lookupJoinCode(joinCode, sector) {
	return apiFetch("/join-requests/lookup/", {
		method: "POST",
		body: sector ? {
			join_code: joinCode,
			sector
		} : { join_code: joinCode }
	});
}
/** Administrators only: the code and link colleagues use to ask to join. */
function getJoinCode(id) {
	return apiFetch(`/organisations/${id}/join-code/`);
}
/** Administrators only. The old code and every link built from it stop working. */
function rotateJoinCode(id) {
	return apiFetch(`/organisations/${id}/join-code/rotate/`, { method: "POST" });
}
function updateMember(id, membershipId, patch) {
	return apiFetch(`/organisations/${id}/members/${membershipId}/`, {
		method: "PATCH",
		body: patch
	});
}
function suspendMember(id, membershipId) {
	return apiFetch(`/organisations/${id}/members/${membershipId}/suspend/`, { method: "POST" });
}
function activateMember(id, membershipId) {
	return apiFetch(`/organisations/${id}/members/${membershipId}/activate/`, { method: "POST" });
}
function removeMember(id, membershipId) {
	return apiFetch(`/organisations/${id}/members/${membershipId}/remove/`, { method: "DELETE" });
}
function revokeInvitation(id, invitationId) {
	return apiFetch(`/organisations/${id}/invitations/${invitationId}/revoke/`, { method: "POST" });
}
/** Administrators of the target organisation only. */
function decideJoinRequest(id, input) {
	return apiFetch(`/join-requests/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
/** Public headline counts for the sign-in page; cached for five minutes server-side. */
function getPlatformStats(signal) {
	return apiFetch("/platform-stats/", {
		auth: false,
		signal
	});
}
/** No progress for this long and the upload is given up as stalled. */
var STALL_MS = 6e4;
var TYPES_BY_EXTENSION = {
	pdf: "application/pdf",
	doc: "application/msword",
	docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	png: "image/png"
};
/** Some phones report no type for a picked file; fall back to its extension. */
function contentTypeOf(file) {
	const byName = TYPES_BY_EXTENSION[file.name.includes(".") ? (file.name.split(".").pop() ?? "").toLowerCase() : ""];
	if (byName) return byName;
	return file.type || "application/octet-stream";
}
function uploadFailure(message, code, status = 0) {
	return new ApiError(message, {
		code,
		status
	});
}
/** Post the file to storage with the presigned form, reporting progress. */
function sendToStorage(url, fields, file, { onProgress, signal }) {
	return new Promise((resolve, reject) => {
		const form = new FormData();
		for (const [name, value] of Object.entries(fields)) form.append(name, value);
		form.append("file", file);
		const xhr = new XMLHttpRequest();
		let stallTimer;
		let stalled = false;
		const armStallTimer = () => {
			clearTimeout(stallTimer);
			stallTimer = setTimeout(() => {
				stalled = true;
				xhr.abort();
			}, STALL_MS);
		};
		const finish = (error) => {
			clearTimeout(stallTimer);
			signal?.removeEventListener("abort", onAbort);
			if (error) reject(error);
			else resolve();
		};
		const onAbort = () => xhr.abort();
		xhr.upload.onprogress = (event) => {
			armStallTimer();
			if (event.lengthComputable) onProgress?.("sending", event.loaded / event.total);
		};
		xhr.onload = () => {
			if (xhr.status >= 200 && xhr.status < 300) {
				onProgress?.("sending", 1);
				finish();
				return;
			}
			const code = /<Code>([^<]+)<\/Code>/.exec(xhr.responseText ?? "")?.[1] ?? "";
			const message = code === "EntityTooLarge" ? "File too large; the maximum size is 10 MB." : code === "AccessDenied" && /expired/i.test(xhr.responseText ?? "") ? "The upload window closed before the file was sent. Retry to start again." : "Storage refused the file. Retry, and if it fails again choose a different file.";
			finish(uploadFailure(message, "upload_storage_refused", xhr.status));
		};
		xhr.onerror = () => finish(uploadFailure("The connection dropped while sending the file. Check your internet connection and retry.", "upload_connection_lost"));
		xhr.onabort = () => {
			if (stalled) finish(uploadFailure("The upload stopped making progress. Check your internet connection and retry.", "upload_stalled"));
			else finish(uploadFailure("Upload cancelled.", "upload_cancelled"));
		};
		if (signal?.aborted) {
			reject(uploadFailure("Upload cancelled.", "upload_cancelled"));
			return;
		}
		signal?.addEventListener("abort", onAbort);
		xhr.open("POST", url);
		armStallTimer();
		xhr.send(form);
	});
}
/**
* Upload one checklist document. Direct to storage when the API offers it,
* through the API otherwise (local development keeps files on disk).
*/
async function uploadComplianceDocumentDirect(applicationId, input, callbacks = {}) {
	const { onProgress, signal } = callbacks;
	onProgress?.("starting", 0);
	const contentType = contentTypeOf(input.file);
	const started = await apiFetch(`/compliance-applications/${applicationId}/documents/uploads/`, {
		method: "POST",
		body: {
			document_type: input.document_type,
			file_name: input.file.name,
			content_type: contentType,
			size: input.file.size
		},
		...signal ? { signal } : {}
	});
	if (started.mode === "server") {
		const form = new FormData();
		form.append("document_type", input.document_type);
		form.append("title", input.title ?? input.document_type);
		form.append("file", input.file);
		onProgress?.("sending", 0);
		const document = await apiFetch(`/compliance-applications/${applicationId}/documents/`, {
			method: "POST",
			body: form,
			...signal ? { signal } : {}
		});
		onProgress?.("checking", 1);
		return document;
	}
	await sendToStorage(started.url, started.fields, input.file, callbacks);
	onProgress?.("checking", 0);
	const complete = () => apiFetch(`/compliance-applications/${applicationId}/documents/uploads/${started.upload_id}/complete/`, {
		method: "POST",
		...signal ? { signal } : {}
	});
	try {
		return await complete();
	} catch (error) {
		if (error instanceof ApiError && error.code === "upload_not_received") {
			await new Promise((r) => setTimeout(r, 1500));
			return complete();
		}
		throw error;
	}
}
/**
* What to tell the applicant when an upload fails. Keeps a session that has
* ended, a file that was refused, a connection that dropped and a fault on
* our side apart, since each asks for something different.
*/
function uploadErrorMessage(error) {
	if (!(error instanceof ApiError)) return "The file could not be uploaded. Retry in a moment.";
	if (error.status === 401) return "Your session has ended. Sign in again, then retry this file. Your saved answers are kept.";
	if (error.code === "network_error") return "Could not reach Beldium. Check your internet connection and retry.";
	if (error.code.startsWith("upload_")) return error.message;
	if (error.status === 400 || error.status === 409 || error.status === 403) {
		const fields = Object.values(error.fieldErrors());
		return fields.length ? fields.join(" ") : error.message;
	}
	if (error.status >= 500) return "Beldium could not save the file just now. Retry in a moment; nothing you entered was lost.";
	return error.message || "The file could not be uploaded. Retry in a moment.";
}
function listComplianceApplications() {
	return apiFetch("/compliance-applications/");
}
/**
* Staff vetting desk: every application from organisations of these types,
* newest first. Filtered server-side — the unfiltered list is one page of
* every vertical's applications, which new partner applications fall off.
*/
function listApplicationsByOrganisationType(types) {
	const query = new URLSearchParams({
		organisation__organisation_type__in: types.join(","),
		ordering: "-created_at",
		page_size: "100"
	});
	return apiFetch(`/compliance-applications/?${query}`);
}
function getComplianceApplication(id) {
	return apiFetch(`/compliance-applications/${id}/`);
}
function createComplianceApplication(organisation, sector) {
	return apiFetch("/compliance-applications/", {
		method: "POST",
		body: sector ? {
			organisation,
			sector
		} : { organisation }
	});
}
/**
* File an application under a sector. Staff only once the application exists:
* it is how the vetting desk sorts applications that predate the field.
*/
function setApplicationSector(id, sector) {
	return apiFetch(`/compliance-applications/${id}/`, {
		method: "PATCH",
		body: { sector }
	});
}
/**
* Approve/reject a compliance-partner application — is_staff only on the
* backend (compliance/views.py ComplianceApplicationViewSet.decide). Deciding
* "verified" requires 100% progress and every document already verified
* (via reviewComplianceDocument below); the backend enforces both and
* answers with the same shape as ApplicationProgress on the reject path.
*/
function decideComplianceApplication(id, input) {
	return apiFetch(`/compliance-applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function reviewComplianceDocument(applicationId, documentId, input) {
	return apiFetch(`/compliance-applications/${applicationId}/documents/${documentId}/review/`, {
		method: "POST",
		body: input
	});
}
/**
* Save one section. The backend validates the whole `data` object on every
* write (there is no partial save) and returns the full application, so the
* caller can replace its cached copy with the saved state rather than assuming
* the optimistic one took.
*/
function saveSection(id, section, data) {
	return apiFetch(`/compliance-applications/${id}/sections/${section}/`, {
		method: "PATCH",
		body: { data }
	});
}
function saveQualitySection(id, section, data) {
	return apiFetch(`/compliance-applications/${id}/sections/${section}/`, {
		method: "PATCH",
		body: { data }
	});
}
/**
* Personnel accepts JSON or multipart; the CV and certificate are file fields,
* so anything carrying one has to go up as multipart.
*/
function personnelBody(input) {
	const { cv, certificate, ...rest } = input;
	if (!cv && !certificate) return rest;
	const form = new FormData();
	for (const [key, value] of Object.entries(rest)) {
		if (value === void 0 || value === null) continue;
		form.append(key, String(value));
	}
	if (cv) form.append("cv", cv);
	if (certificate) form.append("certificate", certificate);
	return form;
}
function createPersonnel(id, input) {
	return apiFetch(`/compliance-applications/${id}/personnel/`, {
		method: "POST",
		body: personnelBody(input)
	});
}
/**
* Upload (or replace) one document. `title` is ignored for the types on the sector's
* checklist (the backend substitutes its own label) and the endpoint rejects a
* `document_type` that is neither required nor already requested by a reviewer.
* Re-uploading an existing type returns 200 and resets it to `submitted`.
*/
/**
* Upload or replace a checklist document. Sends the file straight to storage
* when the API offers it (see direct-upload.ts), with progress.
*/
function uploadDocument(id, input, callbacks) {
	return uploadComplianceDocumentDirect(id, input, callbacks);
}
/** The checklist for the application's sector and where each document stands. */
function listDocumentRequirements(id) {
	return apiFetch(`/compliance-applications/${id}/document-requirements/`);
}
/**
* Submit for review. Rejects with 409 `application_incomplete` unless progress
* is at 100%, which needs all seven sections, at least one person, and every
* required document on the sector's checklist.
*/
function submitApplication(id) {
	return apiFetch(`/compliance-applications/${id}/submit/`, { method: "POST" });
}
/** Non-staff callers only ever see the non-internal thread. */
function listMessages(id) {
	return apiFetch(`/compliance-applications/${id}/messages/`);
}
function postMessage(id, body) {
	return apiFetch(`/compliance-applications/${id}/messages/`, {
		method: "POST",
		body: { body }
	});
}
function markMessagesRead(id) {
	return apiFetch(`/compliance-applications/${id}/messages/mark-read/`, { method: "POST" });
}
/**
* What has happened to this application. Paginated, newest first, and readable
* by any member: reviewer entries are attributed to the team rather than to a
* named person, and carry none of the audit row's network detail.
*/
function listActivity(id, page) {
	return apiFetch(`/compliance-applications/${id}/activity/`, { query: page ? { page } : {} });
}
function fetchDashboard(signal) {
	return apiFetch("/dashboard/", { signal });
}
/**
* Cache keys. Everything under "auth" is dropped on sign-out; organisation
* lists are keyed by their query so filters don't collide.
*/
var queryKeys = {
	currentUser: ["auth", "me"],
	organisations: (query = {}) => [
		"organisations",
		"list",
		query
	],
	directory: (query = {}) => [
		"organisations",
		"directory",
		query
	],
	organisation: (id) => [
		"organisations",
		"detail",
		id
	],
	members: (id) => [
		"organisations",
		id,
		"members"
	],
	invitations: (id) => [
		"organisations",
		id,
		"invitations"
	],
	organisationJoinRequests: (id) => [
		"organisations",
		id,
		"join-requests"
	],
	joinCode: (id) => [
		"organisations",
		id,
		"join-code"
	],
	myJoinRequests: ["join-requests", "mine"],
	applications: ["compliance", "list"],
	application: (id) => [
		"compliance",
		"detail",
		id
	],
	personnel: (id) => [
		"compliance",
		id,
		"personnel"
	],
	documents: (id) => [
		"compliance",
		id,
		"documents"
	],
	documentRequirements: (id) => [
		"compliance",
		id,
		"document-requirements"
	],
	messages: (id) => [
		"compliance",
		id,
		"messages"
	],
	dashboard: ["compliance", "dashboard"],
	activity: (id) => [
		"compliance",
		id,
		"activity"
	]
};
/**
* Whether this browser holds a session, tracked across tabs. True as soon as
* the signed in flag is read, even before a reloaded tab has swapped the
* refresh cookie for an access token. False during SSR and hydration.
*/
function useHasTokens() {
	return (0, import_react.useSyncExternalStore)((onChange) => {
		bindCrossTabSync();
		return subscribeTokens(onChange);
	}, () => hasSession(), () => false);
}
function useCurrentUser(options = {}) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: queryKeys.currentUser,
		queryFn: ({ signal }) => fetchCurrentUser(signal),
		enabled: (options.enabled ?? true) && hasTokens,
		staleTime: 6e4,
		retry: false
	});
}
function useMyOrganisations(query = {}) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: queryKeys.organisations(query),
		queryFn: () => listOrganisations(query),
		enabled: hasTokens
	});
}
function useOrganisationDirectory(query = {}, options = {}) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: queryKeys.directory(query),
		queryFn: () => organisationDirectory(query),
		enabled: (options.enabled ?? true) && hasTokens,
		staleTime: 3e4
	});
}
function useOrganisationMembers(id) {
	return useQuery({
		queryKey: queryKeys.members(id ?? "none"),
		queryFn: () => listMembers(id),
		enabled: Boolean(id)
	});
}
function useOrganisationInvitations(id) {
	return useQuery({
		queryKey: queryKeys.invitations(id ?? "none"),
		queryFn: () => listInvitations(id),
		enabled: Boolean(id)
	});
}
function useOrganisationJoinRequests(id) {
	return useQuery({
		queryKey: queryKeys.organisationJoinRequests(id ?? "none"),
		queryFn: () => listOrganisationJoinRequests(id),
		enabled: Boolean(id)
	});
}
function useJoinCode(id) {
	return useQuery({
		queryKey: queryKeys.joinCode(id ?? "none"),
		queryFn: () => getJoinCode(id),
		enabled: Boolean(id)
	});
}
function useRotateJoinCode(id) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => rotateJoinCode(id),
		onSuccess: (code) => queryClient.setQueryData(queryKeys.joinCode(id), code)
	});
}
function useMyJoinRequests(options = {}) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: queryKeys.myJoinRequests,
		queryFn: () => listMyJoinRequests(),
		enabled: (options.enabled ?? true) && hasTokens
	});
}
function useCreateOrganisation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createOrganisation(input),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["organisations"] })
	});
}
function useCreateInvitation(id) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createInvitation(id, input),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.invitations(id) })
	});
}
function useAcceptInvitation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => typeof input === "string" ? acceptInvitation(input) : acceptInvitation(input.token, input.sector),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["organisations"] })
	});
}
function useCreateJoinRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createJoinRequest(input),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.myJoinRequests })
	});
}
function useDecideJoinRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideJoinRequest(input.id, {
			decision: input.decision,
			...input.notes ? { notes: input.notes } : {}
		}),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["organisations"] });
			queryClient.invalidateQueries({ queryKey: queryKeys.myJoinRequests });
		}
	});
}
function useComplianceApplications(options = {}) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: queryKeys.applications,
		queryFn: () => listComplianceApplications(),
		enabled: (options.enabled ?? true) && hasTokens
	});
}
/** Keyed under `applications`, so every mutation that invalidates the list refreshes this too. */
function useApplicationsByOrganisationType(types) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: [
			...queryKeys.applications,
			"by-type",
			types
		],
		queryFn: () => listApplicationsByOrganisationType(types),
		enabled: hasTokens
	});
}
function useComplianceApplication(id) {
	return useQuery({
		queryKey: queryKeys.application(id ?? "none"),
		queryFn: () => getComplianceApplication(id),
		enabled: Boolean(id)
	});
}
function useCreateComplianceApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createComplianceApplication(input.organisation, input.sector),
		onSuccess: (application) => {
			queryClient.setQueryData(queryKeys.application(application.id), application);
			queryClient.invalidateQueries({ queryKey: queryKeys.applications });
			queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
		}
	});
}
/**
* One hook for all seven sections: the slug picks the endpoint and, through
* `SectionData`, the payload type the caller must supply.
*/
function useSaveSection(id, section) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (data) => saveSection(id, section, data),
		onSuccess: (application) => {
			queryClient.setQueryData(queryKeys.application(application.id), application);
			queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
			if (section === "organisation") queryClient.invalidateQueries({ queryKey: ["organisations"] });
		}
	});
}
function useCreatePersonnel(id) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createPersonnel(id, input),
		onSuccess: () => invalidateApplication(queryClient, id)
	});
}
function useDocumentRequirements(id) {
	return useQuery({
		queryKey: queryKeys.documentRequirements(id ?? "none"),
		queryFn: () => listDocumentRequirements(id),
		enabled: Boolean(id)
	});
}
function useSubmitApplication(id) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => submitApplication(id),
		onSuccess: (application) => {
			queryClient.setQueryData(queryKeys.application(application.id), application);
			queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
			queryClient.invalidateQueries({ queryKey: ["organisations"] });
		}
	});
}
/** is_staff only on the backend — see compliance/views.py ComplianceApplicationViewSet.decide. */
function useSetApplicationSector() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => setApplicationSector(input.id, input.sector),
		onSuccess: (application) => {
			queryClient.setQueryData(queryKeys.application(application.id), application);
			queryClient.invalidateQueries({ queryKey: queryKeys.applications });
		}
	});
}
function useDecideComplianceApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideComplianceApplication(input.id, {
			status: input.status,
			notes: input.notes
		}),
		onSuccess: (application) => {
			queryClient.setQueryData(queryKeys.application(application.id), application);
			queryClient.invalidateQueries({ queryKey: queryKeys.applications });
			queryClient.invalidateQueries({ queryKey: ["organisations"] });
		}
	});
}
/** is_staff only on the backend, and only a submitted (not yet reviewed) document can be reviewed. */
function useReviewComplianceDocument(applicationId) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewComplianceDocument(applicationId, input.documentId, {
			status: input.status,
			notes: input.notes
		}),
		onSuccess: () => invalidateApplication(queryClient, applicationId)
	});
}
function useApplicationMessages(id) {
	return useQuery({
		queryKey: queryKeys.messages(id ?? "none"),
		queryFn: () => listMessages(id),
		enabled: Boolean(id)
	});
}
function usePostMessage(id) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (body) => postMessage(id, body),
		onSuccess: () => {
			if (id) queryClient.invalidateQueries({ queryKey: queryKeys.messages(id) });
			queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
		}
	});
}
function useMarkMessagesRead(id) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => markMessagesRead(id),
		onSuccess: () => {
			if (id) queryClient.invalidateQueries({ queryKey: queryKeys.messages(id) });
			queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
		}
	});
}
function useDashboard(options = {}) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: queryKeys.dashboard,
		queryFn: ({ signal }) => fetchDashboard(signal),
		enabled: (options.enabled ?? true) && hasTokens
	});
}
/** Personnel and document writes change `progress`, so the parent is stale too. */
function invalidateApplication(queryClient, id) {
	if (!id) return;
	queryClient.invalidateQueries({ queryKey: queryKeys.application(id) });
	queryClient.invalidateQueries({ queryKey: queryKeys.personnel(id) });
	queryClient.invalidateQueries({ queryKey: queryKeys.documents(id) });
	queryClient.invalidateQueries({ queryKey: queryKeys.activity(id) });
	queryClient.invalidateQueries({ queryKey: queryKeys.dashboard });
}
function useApplicationActivity(id) {
	return useQuery({
		queryKey: queryKeys.activity(id ?? "none"),
		queryFn: () => listActivity(id),
		enabled: Boolean(id)
	});
}
function useMemberMutation(id, fn) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => fn(id, input),
		onSuccess: () => {
			if (id) queryClient.invalidateQueries({ queryKey: ["organisations", id] });
		}
	});
}
function useUpdateMember(id) {
	return useMemberMutation(id, (orgId, input) => updateMember(orgId, input.membershipId, { role: input.role }));
}
function useSuspendMember(id) {
	return useMemberMutation(id, (orgId, membershipId) => suspendMember(orgId, membershipId));
}
function useActivateMember(id) {
	return useMemberMutation(id, (orgId, membershipId) => activateMember(orgId, membershipId));
}
function useRemoveMember(id) {
	return useMemberMutation(id, (orgId, membershipId) => removeMember(orgId, membershipId));
}
function useRevokeInvitation(id) {
	return useMemberMutation(id, (orgId, invitationId) => revokeInvitation(orgId, invitationId));
}
function useCancelJoinRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => cancelJoinRequest(id),
		onSuccess: () => void queryClient.invalidateQueries({ queryKey: queryKeys.myJoinRequests })
	});
}
//#endregion
export { useOrganisationDirectory as $, useAcceptInvitation as A, useCreateJoinRequest as B, resendVerification as C, updateOrganisation as D, startMfaSetup as E, useCancelJoinRequest as F, useDecideComplianceApplication as G, useCreatePersonnel as H, useComplianceApplication as I, useHasTokens as J, useDecideJoinRequest as K, useComplianceApplications as L, useApplicationActivity as M, useApplicationMessages as N, uploadDocument as O, useApplicationsByOrganisationType as P, useMyOrganisations as Q, useCreateComplianceApplication as R, requestPasswordReset as S, saveSection as T, useCurrentUser as U, useCreateOrganisation as V, useDashboard as W, useMarkMessagesRead as X, useJoinCode as Y, useMyJoinRequests as Z, lookupJoinCode as _, disableMfa as a, useReviewComplianceDocument as at, regenerateBackupCodes as b, getOrganisation as c, useSaveSection as ct, isMfaChallenge as d, useSuspendMember as dt, useOrganisationInvitations as et, listComplianceApplications as f, useUpdateMember as ft, logout as g, login as h, dedupeOrganisations as i, useRemoveMember as it, useActivateMember as j, uploadErrorMessage as k, getPlatformStats as l, useSetApplicationSector as lt, listOrganisations as m, verifyMfa as mt, confirmPasswordReset as n, useOrganisationMembers as nt, fetchCurrentUser as o, useRevokeInvitation as ot, listMyJoinRequests as p, verifyEmail as pt, useDocumentRequirements as q, createOrganisation as r, usePostMessage as rt, fetchMfaStatus as s, useRotateJoinCode as st, confirmMfaSetup as t, useOrganisationJoinRequests as tt, invalidateApplication as u, useSubmitApplication as ut, organisationDirectory as v, saveQualitySection as w, register as x, queryKeys as y, useCreateInvitation as z };
