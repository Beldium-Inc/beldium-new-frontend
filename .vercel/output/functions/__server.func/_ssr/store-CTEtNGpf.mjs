import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens, U as useCurrentUser, v as organisationDirectory } from "./queries-DekPZGz_.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as resolveRiskFlag, D as submitQualityReview, O as updateTestResult, S as registerSample, T as setDocumentStatus, _ as listSamples, a as closeQualityNonConformity, c as decideQualityProfessionalApplication, d as listBuyerSpecs, f as listCertificates, g as listQualityProfessionalApplications, h as listQualityNotifications, i as assignApplication, k as uploadQualityApplicationDocument, l as fetchQualityCapabilities, m as listQualityNonConformities, n as addCustodyEvent, o as createTestRequest, p as listQualityApplications, r as advanceCorrectiveAction, s as decideQualityApplication, t as addCorrectiveAction, u as issueCertificate, v as markQualityNotificationRead, w as revokeCertificate, x as raiseQualityNonConformity } from "./quality-B6v6Ryh6.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-CTEtNGpf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var qualityKeys = {
	root: ["quality"],
	capabilities: ["quality", "capabilities"],
	dashboard: ["quality", "dashboard"],
	applications: (query = {}) => [
		"quality",
		"applications",
		query
	],
	application: (id) => [
		"quality",
		"application",
		id
	],
	professionalApplications: ["quality", "professional-applications"],
	samples: (query = {}) => [
		"quality",
		"samples",
		query
	],
	sample: (id) => [
		"quality",
		"sample",
		id
	],
	certificates: (query = {}) => [
		"quality",
		"certificates",
		query
	],
	certificate: (id) => [
		"quality",
		"certificate",
		id
	],
	buyerSpecs: (query = {}) => [
		"quality",
		"buyer-specs",
		query
	],
	notifications: ["quality", "notifications"],
	nonConformities: (query = {}) => [
		"quality",
		"non-conformities",
		query
	]
};
/** Lists are large and change slowly; a dashboard remount shouldn't refetch all of them. */
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function invalidateQuality(queryClient) {
	queryClient.invalidateQueries({ queryKey: qualityKeys.root });
}
function useQualityCapabilities() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.capabilities,
		queryFn: ({ signal }) => fetchQualityCapabilities(signal),
		enabled: hasTokens,
		staleTime: 3e5,
		retry: false
	});
}
function useQualityApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.applications(query),
		queryFn: () => listQualityApplications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useQualitySamples(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.samples(query),
		queryFn: () => listSamples(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useQualityCertificates(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.certificates(query),
		queryFn: () => listCertificates(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
/**
* Verified laboratories the quality desk can assign a test request to. Only
* the desk needs this list, so the query is off for every other role.
*/
function useVerifiedLaboratories(enabled) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: ["quality", "verified-laboratories"],
		queryFn: () => organisationDirectory({
			organisation_type: "laboratory",
			verification_status: "verified",
			page_size: 100
		}),
		enabled: enabled && hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useBuyerSpecs(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.buyerSpecs(query),
		queryFn: () => listBuyerSpecs(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useQualityNonConformities(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.nonConformities(query),
		queryFn: () => listQualityNonConformities(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useSetDocumentStatus() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => setDocumentStatus(input.appId, input.docId, input.status),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useUploadQualityApplicationDocument() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => uploadQualityApplicationDocument(input.appId, input.docId, input.file),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useResolveRiskFlag() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => resolveRiskFlag(input.appId, input.flagId),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useDecideQualityApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideQualityApplication(input.id, {
			status: input.status,
			note: input.note
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useQualityProfessionalApplications() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.professionalApplications,
		queryFn: () => listQualityProfessionalApplications(FULL_PAGE),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useDecideQualityProfessionalApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideQualityProfessionalApplication(input.id, {
			status: input.status,
			note: input.note
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useAssignApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => assignApplication(id),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useRegisterSample() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => registerSample(input),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useAddCustodyEvent() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => addCustodyEvent(input.id, {
			action: input.action,
			location: input.location,
			seal_intact: input.seal_intact
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useCreateTestRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createTestRequest(input.id, {
			methods: input.methods,
			priority: input.priority,
			turnaround: input.turnaround,
			...input.laboratory ? { laboratory: input.laboratory } : {}
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useUpdateTestResult() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateTestResult(input.sampleId, input.resultId, {
			value: input.value,
			unit: input.unit,
			spec: input.spec,
			uncertainty: input.uncertainty
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useSubmitQualityReview() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => submitQualityReview(input.id, {
			verdict: input.verdict,
			note: input.note
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useIssueCertificate() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (sampleId) => issueCertificate(sampleId),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useRevokeCertificate() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => revokeCertificate(input.id, input.reason),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useRaiseNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => raiseQualityNonConformity(input),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useAddCorrectiveAction() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => addCorrectiveAction(input.id, {
			action: input.action,
			owner: input.owner,
			due: input.due
		}),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useAdvanceCorrectiveAction() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => advanceCorrectiveAction(input.ncId, input.actionId),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
function useCloseQualityNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => closeQualityNonConformity(input.id, input.reason),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
/** Polled so assignments and verdicts reach the bell without a reload. */
function useQualityNotifications() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityKeys.notifications,
		queryFn: () => listQualityNotifications({ page_size: 50 }),
		enabled: hasTokens,
		refetchInterval: 6e4
	});
}
function useMarkQualityNotificationRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => markQualityNotificationRead(id),
		onSuccess: () => invalidateQuality(queryClient)
	});
}
var roleMeta = {
	operator: {
		label: "Compliance Operator",
		tagline: "Verifies Quality & Control Partners and owns the decision record",
		color: "navy"
	},
	partner: {
		label: "Quality Partner",
		tagline: "Accredited laboratory executing tests and issuing certificates",
		color: "blue"
	},
	miner: {
		label: "Miner / Producer",
		tagline: "Registers lots and samples, tracks custody to the lab",
		color: "amber"
	},
	buyer: {
		label: "Buyer",
		tagline: "Matches delivered material against purchase specifications",
		color: "mint"
	},
	regulator: {
		label: "Regulatory Oversight",
		tagline: "Read-only supervision of the traceability chain",
		color: "slate"
	}
};
function toApplication(row) {
	return {
		id: row.id,
		ref: row.reference,
		submittedAt: row.submitted_at,
		status: row.status,
		assignedTo: row.assigned_to,
		riskScore: row.risk_score,
		organisation: {
			legalName: row.organisation.legal_name,
			tradingName: row.organisation.trading_name,
			registrationNo: row.organisation.registration_no,
			country: row.organisation.country,
			city: row.organisation.city,
			incorporated: row.organisation.incorporated,
			website: row.organisation.website,
			beneficialOwners: row.organisation.beneficial_owners,
			contact: row.organisation.contact
		},
		capability: {
			leadAssessor: row.capability.lead_assessor,
			credential: row.capability.credential,
			yearsExperience: row.capability.years_experience,
			registry: row.capability.registry,
			registryId: row.capability.registry_id,
			staff: row.capability.staff
		},
		laboratory: {
			facility: row.laboratory.facility,
			accreditation: row.laboratory.accreditation,
			accreditationBody: row.laboratory.accreditation_body,
			certificateNo: row.laboratory.certificate_no,
			validUntil: row.laboratory.valid_until,
			lastSurveillance: row.laboratory.last_surveillance,
			proficiencyTesting: row.laboratory.proficiency_testing,
			scope: row.laboratory.scope
		},
		...row.organisation.organisation_type ? { onboarding: {
			organisationType: row.organisation.organisation_type,
			taxIdentifier: row.organisation.tax_identifier ?? "",
			registeredAddress: row.organisation.registered_address ?? "",
			capabilities: row.capability.capabilities ?? [],
			minerals: row.capability.minerals ?? [],
			laboratories: row.laboratory.laboratories ?? [],
			equipment: row.laboratory.equipment ?? [],
			accreditedScope: row.laboratory.accredited_scope ?? "",
			offersSampling: row.capability.sampling?.offers_sampling ?? true,
			coverage: row.capability.sampling?.geographic_coverage ?? [],
			samplingTeams: row.capability.sampling?.field_sampling_teams ?? null,
			sealing: row.capability.sampling?.tamper_evident_sealing ?? "",
			samplingProcedure: row.capability.sampling?.sampling_procedure_summary ?? ""
		} } : {},
		documents: row.documents.map((d) => ({
			id: d.id,
			name: d.name,
			category: d.category,
			reference: d.reference,
			issuer: d.issuer,
			issued: d.issued,
			expires: d.expires,
			status: d.status,
			...d.note ? { note: d.note } : {},
			...d.conditional_on ? { conditionalOn: d.conditional_on } : {},
			...d.file_id ? { hasFile: true } : {}
		})),
		riskFlags: row.risk_flags,
		audit: row.audit.map((a) => ({
			...a,
			role: a.role || "operator"
		})),
		...row.decision_note ? { decisionNote: row.decision_note } : {}
	};
}
function toSample(row) {
	return {
		id: row.id,
		ref: row.reference,
		material: row.material,
		lot: row.lot,
		mineSite: row.mine_site,
		origin: row.origin,
		massKg: row.mass_kg,
		registeredAt: row.registered_at,
		minerOrg: row.miner_org,
		partnerOrg: row.partner_org,
		buyerOrg: row.buyer_org,
		buyerSpecId: row.buyer_spec ?? "",
		status: row.status,
		custody: row.custody.map((c) => ({
			id: c.id,
			at: c.at,
			actor: c.actor,
			location: c.location,
			action: c.action,
			sealIntact: c.seal_intact,
			hash: c.hash
		})),
		testRequest: row.test_request ? {
			id: row.test_request.id,
			requestedAt: row.test_request.requested_at,
			priority: row.test_request.priority,
			methods: row.test_request.methods,
			turnaround: row.test_request.turnaround,
			status: row.test_request.status
		} : null,
		results: row.results,
		qualityReview: row.quality_review,
		audit: row.audit.map((a) => ({
			...a,
			role: a.role || "operator"
		}))
	};
}
function toCertificate(row) {
	return {
		id: row.id,
		ref: row.reference,
		sampleRef: row.sample_reference,
		material: row.material,
		issuedAt: row.issued_at,
		issuedBy: row.issued_by,
		validUntil: row.valid_until,
		status: row.status,
		verificationHash: row.verification_hash,
		scans: row.scans,
		displayStatus: row.display_status ?? row.status,
		legacyLabel: row.legacy_label ?? (row.is_legacy ? "Legacy, not verified" : null)
	};
}
function toBuyerSpec(row) {
	return {
		id: row.id,
		name: row.name,
		buyerOrg: row.buyer_org,
		material: row.material,
		limits: row.limits.map((l) => ({
			analyte: l.analyte,
			unit: l.unit ?? "",
			min: l.min ?? "",
			max: l.max ?? "",
			method: l.method ?? ""
		}))
	};
}
function toNonConformity(row) {
	return {
		id: row.id,
		ref: row.reference,
		title: row.title,
		raisedAt: row.raised_at,
		raisedBy: row.raised_by,
		against: row.against,
		severity: row.severity,
		status: row.status,
		detail: row.detail,
		capa: row.capa
	};
}
var ROLE_TITLE = {
	operator: "Quality Officer",
	partner: "Technical Manager",
	miner: "Site Compliance Lead",
	buyer: "Procurement Lead",
	regulator: "Federal Minerals Inspectorate"
};
/** Surface a failed API call instead of dropping the rejection on the floor. */
function reportFailure(error) {
	toast.error(error instanceof ApiError ? error.message : "Something went wrong. Please try again.");
}
/**
* Run one server call. Resolves true only when the server accepted it; a failure
* is reported and resolves false.
*/
async function runAction(call) {
	try {
		await call();
		return true;
	} catch (error) {
		reportFailure(error);
		return false;
	}
}
var BeldiumContext = import_react.createContext(null);
var EMPTY_LIST = { results: [] };
function BeldiumProvider({ children, onSignOut }) {
	const currentUser = useCurrentUser();
	const capabilities = useQualityCapabilities();
	const applicationsQuery = useQualityApplications();
	const samplesQuery = useQualitySamples();
	const certificatesQuery = useQualityCertificates();
	const nonConformitiesQuery = useQualityNonConformities();
	const setDocStatusFor = useSetDocumentStatus();
	const uploadDocumentFor = useUploadQualityApplicationDocument();
	const resolveFlagFor = useResolveRiskFlag();
	const decideApplicationFor = useDecideQualityApplication();
	const assignApplicationFor = useAssignApplication();
	const registerSampleFor = useRegisterSample();
	const addCustodyFor = useAddCustodyEvent();
	const createTestRequestFor = useCreateTestRequest();
	const updateTestResultFor = useUpdateTestResult();
	const submitQualityReviewFor = useSubmitQualityReview();
	const issueCertificateFor = useIssueCertificate();
	const revokeCertificateFor = useRevokeCertificate();
	const raiseNonConformityFor = useRaiseNonConformity();
	const addCorrectiveActionFor = useAddCorrectiveAction();
	const advanceCorrectiveActionFor = useAdvanceCorrectiveAction();
	const closeNonConformityFor = useCloseQualityNonConformity();
	const effectiveRole = capabilities.data?.role ?? null;
	const permissions = capabilities.data?.permissions;
	const canDo = import_react.useCallback((record, action) => Boolean(permissions?.[record]?.includes(action)), [permissions]);
	const user = import_react.useMemo(() => {
		const account = currentUser.data;
		if (!account || !effectiveRole) return null;
		const name = [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email;
		const parts = name.split(/\s+/).filter(Boolean);
		const initials = parts.length === 0 ? "??" : (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
		return {
			role: effectiveRole,
			name,
			title: ROLE_TITLE[effectiveRole],
			org: roleMeta[effectiveRole]?.label ?? "Beldium Quality & Control",
			initials
		};
	}, [currentUser.data, effectiveRole]);
	const applications = import_react.useMemo(() => (applicationsQuery.data ?? EMPTY_LIST).results.map(toApplication), [applicationsQuery.data]);
	const samples = import_react.useMemo(() => (samplesQuery.data ?? EMPTY_LIST).results.map(toSample), [samplesQuery.data]);
	const certificates = import_react.useMemo(() => (certificatesQuery.data ?? EMPTY_LIST).results.map(toCertificate), [certificatesQuery.data]);
	const nonConformities = import_react.useMemo(() => (nonConformitiesQuery.data ?? EMPTY_LIST).results.map(toNonConformity), [nonConformitiesQuery.data]);
	const queries = [
		currentUser,
		capabilities,
		applicationsQuery,
		samplesQuery,
		certificatesQuery,
		nonConformitiesQuery
	];
	const isLoading = queries.some((query) => query.isPending);
	const firstError = queries.map((query) => query.error).find(Boolean) ?? null;
	const value = {
		ready: !isLoading,
		user,
		role: effectiveRole,
		can: {
			review: capabilities.data?.can_review ?? false,
			decide: capabilities.data?.can_decide ?? false
		},
		roleCodes: capabilities.data?.role_codes ?? [],
		canDo,
		restrictedViews: capabilities.data?.restricted_views ?? [],
		secondStepOutstanding: Boolean(capabilities.data?.second_factor_required && !capabilities.data?.second_factor_enrolled),
		state: {
			applications,
			samples,
			certificates,
			nonConformities
		},
		logout: onSignOut,
		uploadDocument: async (appId, docId, file) => {
			try {
				await uploadDocumentFor.mutateAsync({
					appId,
					docId,
					file
				});
				return true;
			} catch (error) {
				reportFailure(error);
				return false;
			}
		},
		setDocStatus: (appId, docId, status) => runAction(() => setDocStatusFor.mutateAsync({
			appId,
			docId,
			status
		})),
		resolveFlag: (appId, flagId) => runAction(() => resolveFlagFor.mutateAsync({
			appId,
			flagId
		})),
		decideApplication: (appId, status, note) => runAction(() => decideApplicationFor.mutateAsync({
			id: appId,
			status,
			note
		})),
		assignApplication: (appId) => runAction(() => assignApplicationFor.mutateAsync(appId)),
		registerSample: async (input) => {
			try {
				return (await registerSampleFor.mutateAsync({
					material: input.material,
					lot: input.lot,
					mine_site: input.mineSite,
					origin: input.origin,
					mass_kg: input.massKg,
					buyer_spec: input.buyerSpecId
				})).id;
			} catch (error) {
				reportFailure(error);
				return null;
			}
		},
		addCustody: (sampleId, action, location, sealIntact) => runAction(() => addCustodyFor.mutateAsync({
			id: sampleId,
			action,
			location,
			seal_intact: sealIntact
		})),
		createTestRequest: (sampleId, input) => runAction(() => createTestRequestFor.mutateAsync({
			id: sampleId,
			...input
		})),
		updateResult: (sampleId, resultId, input) => runAction(() => updateTestResultFor.mutateAsync({
			sampleId,
			resultId,
			...input
		})),
		submitQualityReview: (sampleId, verdict, note) => runAction(() => submitQualityReviewFor.mutateAsync({
			id: sampleId,
			verdict,
			note
		})),
		setSampleStatus: () => {},
		issueCertificate: async (sampleId) => {
			try {
				return (await issueCertificateFor.mutateAsync(sampleId)).id;
			} catch (error) {
				reportFailure(error);
				return null;
			}
		},
		revokeCertificate: (certId, reason) => runAction(() => revokeCertificateFor.mutateAsync({
			id: certId,
			reason
		})),
		raiseNonConformity: (input) => runAction(() => raiseNonConformityFor.mutateAsync(input)),
		addCorrectiveAction: (ncrId, action) => runAction(() => addCorrectiveActionFor.mutateAsync({
			id: ncrId,
			action: action.action,
			owner: action.owner,
			due: action.due
		})),
		advanceCorrectiveAction: (ncrId, actionId) => runAction(() => advanceCorrectiveActionFor.mutateAsync({
			ncId: ncrId,
			actionId
		})),
		closeNonConformity: (ncrId, reason) => runAction(() => closeNonConformityFor.mutateAsync({
			id: ncrId,
			reason
		})),
		isLoading,
		error: firstError instanceof ApiError ? firstError : null,
		retry: () => {
			for (const query of queries) query.refetch();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumContext.Provider, {
		value,
		children
	});
}
function useBeldium() {
	const ctx = import_react.useContext(BeldiumContext);
	if (!ctx) throw new Error("useBeldium must be used inside BeldiumProvider");
	return ctx;
}
function useBuyerSpecList() {
	const query = useBuyerSpecs();
	return import_react.useMemo(() => (query.data ?? EMPTY_LIST).results.map(toBuyerSpec), [query.data]);
}
//#endregion
export { useDecideQualityProfessionalApplication as a, useQualityProfessionalApplications as c, useBuyerSpecList as i, useVerifiedLaboratories as l, roleMeta as n, useMarkQualityNotificationRead as o, useBeldium as r, useQualityNotifications as s, BeldiumProvider as t };
