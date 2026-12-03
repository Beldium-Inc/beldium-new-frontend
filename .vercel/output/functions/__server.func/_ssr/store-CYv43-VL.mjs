import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as apiUrl, t as ApiError } from "./client-CU6z9Orn.mjs";
import { Q as useMyOrganisations, U as useCurrentUser } from "./queries-DekPZGz_.mjs";
import { A as useReviewLogisticsApplicationSection, B as useWithdrawRequest, C as useLogisticsRequests, D as useResolveCondition, E as useMarkNotificationRead, N as useStartReview, O as useRespondToRequest, P as useSubmitConditionEvidence, T as useLogisticsVehicles, _ as useLogisticsDashboard, b as useLogisticsMe, c as useCreateInformationRequest, g as useLogisticsCompanies, h as useLogisticsAudit, i as useAssignReviewer, j as useReviewRequestResponse, k as useReviewDocument, m as useLogisticsApplications, p as useLinkConditionEvidence, r as useAddDocumentNote, t as documentDownloadUrl, u as useDecideApplication, v as useLogisticsDocuments, w as useLogisticsRestrictions, x as useLogisticsNotifications, y as useLogisticsDrivers, z as useUploadLogisticsApplicationDocument } from "./logistics-queries-B4RY_B5Z.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-CYv43-VL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLE_TITLE = {
	operator: "Compliance Operator",
	partner: "Logistics Partner",
	regulator: "Regulatory Oversight Officer",
	admin: "Platform Administrator"
};
var DOMAIN_LABEL = {
	corporate: "Corporate Verification",
	regulatory: "Regulatory Licensing",
	fleet: "Fleet Compliance",
	driver: "Driver Compliance",
	insurance: "Insurance Cover",
	hs: "Health & Safety",
	operational: "Operational Capability",
	mineral: "Mineral Transport",
	data: "Data & Platform"
};
var DOMAIN_DESCRIPTION = {
	corporate: "Legal entity, ownership and tax standing.",
	regulatory: "Federal and state transport authorisations.",
	fleet: "Vehicle registration, roadworthiness and telematics.",
	driver: "Licensing, medicals and competency training.",
	insurance: "Motor, goods-in-transit and liability cover.",
	hs: "HSE governance, incidents and training culture.",
	operational: "Journey management, depots and service delivery.",
	mineral: "Solid-minerals haulage authorisation and custody controls.",
	data: "NDPR attestation and platform integration readiness."
};
var DOMAIN_ORDER = [
	"corporate",
	"regulatory",
	"fleet",
	"driver",
	"insurance",
	"hs",
	"operational",
	"mineral",
	"data"
];
var CHECK_STATUS = {
	pending: "pending",
	passed: "passed",
	attention: "attention",
	failed: "failed"
};
var DOC_STATUS = {
	pending: "pending",
	verified: "verified",
	rejected: "rejected"
};
var APPLICATION_STATUS_LABEL = {
	draft: "Not Submitted",
	submitted: "Pending Review",
	under_review: "Under Review",
	awaiting_information: "Awaiting Information",
	conditionally_approved: "Conditionally Approved",
	approved: "Approved",
	rejected: "Rejected"
};
var CREDENTIAL_STATUS = {
	current: "Compliant",
	expiring: "Attention",
	expired: "Non-compliant",
	undeclared: "Attention"
};
function riskBandLabel(band) {
	if (band === "high") return "High";
	if (band === "medium") return "Medium";
	return "Low";
}
function toVehicle(row) {
	return {
		id: row.id,
		reference: row.vehicle_reference,
		registration: row.registration,
		type: row.vehicle_type,
		vin: row.vin || "Not declared",
		make: row.make,
		model: row.model,
		year: row.year,
		capacity: `${row.capacity} ${row.capacity_unit}`,
		ownership: row.ownership === "owned" ? "Owned" : row.ownership === "leased" ? "Leased" : "Contracted",
		insurer: row.insurer,
		insuranceExpiry: row.insurance_expiry ?? "Not declared",
		roadworthinessExpiry: row.roadworthiness_expiry ?? "Not declared",
		insuranceDeclared: row.insurance_declared,
		roadworthinessDeclared: row.roadworthiness_declared,
		safetyEquipmentDeclared: row.safety_equipment_declared,
		operatingStatus: row.operating_status,
		maintenanceStatus: row.maintenance_status,
		trackingCapability: row.tracking_capability,
		gps: row.gps_status === "active" ? "Active" : row.gps_status === "intermittent" ? "Intermittent" : "Inactive",
		status: row.is_active ? CREDENTIAL_STATUS[row.credential_status] : "Non-compliant",
		location: row.location
	};
}
function toDriver(row, vehicleReg) {
	return {
		id: row.id,
		reference: row.driver_reference,
		name: row.full_name,
		phone: row.phone ?? "",
		employment: row.employment_relationship,
		mineralExperience: row.mineral_haulage_experience,
		base: row.operating_base,
		availability: row.availability,
		emergencyContact: row.emergency_contact ?? "",
		safetyTrainingDeclared: row.safety_training_declared,
		licence: row.licence_number,
		licenceClass: row.licence_class,
		licenceExpiry: row.licence_expiry,
		nationalId: row.national_id,
		experience: `${row.years_experience} years`,
		assignedVehicle: vehicleReg,
		training: row.training,
		medicalExpiry: row.medical_expiry ?? "Not recorded",
		status: row.is_active ? CREDENTIAL_STATUS[row.credential_status] : "Non-compliant"
	};
}
var FILE_DETAILS = [
	["created", "File created"],
	["modified", "File last changed"],
	["software", "Made with"],
	["producer", "PDF producer"],
	["author", "File author"],
	["modified_by", "Last changed by"],
	["camera", "Camera"],
	["pages", "Pages"]
];
function fileSize(bytes) {
	if (typeof bytes !== "number") return "";
	return bytes < 1048576 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function toDocument(row, submittedAt) {
	const meta = row.file_metadata ?? {};
	return {
		id: row.id,
		name: row.title,
		category: DOMAIN_LABEL[row.domain],
		type: (row.original_name.split(".").pop() ?? "FILE").toUpperCase(),
		issuer: row.issuer,
		reference: row.reference,
		issued: row.issued_on ?? "-",
		expires: row.expires_on ?? "-",
		size: fileSize(meta["size"]),
		uploadedBy: "",
		uploadedAt: row.created_at.slice(0, 16).replace("T", " "),
		version: row.version,
		documentType: row.document_type,
		conditionId: row.condition,
		isCurrent: row.is_current,
		uploadedAfterSubmission: Boolean(submittedAt && row.created_at > submittedAt),
		status: DOC_STATUS[row.status],
		notes: [],
		originalName: row.original_name,
		downloadUrl: apiUrl(documentDownloadUrl(row.id)),
		reviewNotes: row.review_notes,
		reviewedAt: row.reviewed_at?.slice(0, 16).replace("T", " ") ?? "",
		reviewTags: row.review_tags ?? [],
		fileDetails: FILE_DETAILS.filter(([key]) => meta[key]).map(([key, label]) => {
			const value = String(meta[key]);
			return [label, key === "created" || key === "modified" ? value.slice(0, 10) : value];
		})
	};
}
function toCheckSections(application, documents) {
	const sections = application?.sections ?? [];
	return DOMAIN_ORDER.map((key) => {
		const section = sections.find((s) => s.key === key);
		return {
			key,
			label: DOMAIN_LABEL[key],
			description: DOMAIN_DESCRIPTION[key],
			status: section ? CHECK_STATUS[section.status] : "pending",
			score: section?.score ?? 0,
			items: [],
			documentIds: documents.filter((d) => d.domain === key).map((d) => d.id),
			applicable: section?.applicable ?? true,
			hasData: Boolean(section && Object.keys(section.data).length > 0),
			data: section?.data ?? {},
			reviewNotes: section?.review_notes ?? "",
			reviewedAt: section?.reviewed_at?.slice(0, 16).replace("T", " ") ?? ""
		};
	});
}
function toAuditEntry(row) {
	return {
		id: row.id,
		at: row.created_at.slice(0, 16).replace("T", " "),
		actor: row.actor_id ?? "Beldium Platform",
		role: row.actor_id ? "" : "System",
		action: row.event_type.replace(/^logistics\./, "").replace(/_/g, " "),
		target: "",
		outcome: ""
	};
}
function toInfoRequest(row, companyId, companyName, documentTitle) {
	const latest = row.responses[row.responses.length - 1];
	return {
		id: row.id,
		companyId,
		company: companyName,
		reason: row.reason,
		message: row.message,
		items: row.items,
		raisedBy: "",
		raisedAt: row.created_at.slice(0, 10),
		due: row.due_date,
		status: row.status === "open" ? "Open" : row.status === "responded" ? "Responded" : "Closed",
		reviewNotes: row.review_notes,
		overdue: row.is_overdue,
		...latest ? { response: {
			at: latest.created_at.slice(0, 16).replace("T", " "),
			message: latest.message,
			files: latest.documents,
			fileNames: latest.documents.map((id) => ({
				id,
				name: documentTitle(id)
			}))
		} } : {}
	};
}
/** Tone and destination read off the title the API writes for each event. */
function notificationKind(title) {
	const t = title.toLowerCase();
	if (t.startsWith("document rejected") || t.includes("not approved") || t.includes("restricted")) return {
		tone: "critical",
		tab: t.startsWith("document") ? "documents" : "decision"
	};
	if (t.startsWith("information requested") || t.startsWith("credential")) return {
		tone: "warning",
		tab: "requests"
	};
	if (t.startsWith("document uploaded")) return {
		tone: "info",
		tab: "documents"
	};
	if (t.startsWith("response received") || t.startsWith("information request")) return {
		tone: "info",
		tab: "requests"
	};
	if (t.includes("approved") || t.startsWith("decision") || t.startsWith("application decision")) return {
		tone: "success",
		tab: "decision"
	};
	return {
		tone: "info",
		tab: "overview"
	};
}
function toNotification(row, companyId) {
	return {
		id: row.id,
		audience: [
			"operator",
			"partner",
			"regulator",
			"admin"
		],
		title: row.title,
		body: row.body,
		at: row.created_at.slice(0, 16).replace("T", " "),
		read: Boolean(row.read_at),
		...notificationKind(row.title),
		...companyId ? { companyId } : {}
	};
}
var NOT_VETTED_MESSAGE = "Reviewer access is pending staff vetting. You can view the register, but reviews, verification, requests and decisions are locked until your account is vetted.";
var AppContext = import_react.createContext(null);
var EMPTY_LIST = { results: [] };
function AppStateProvider({ children, role, onSignOut }) {
	const currentUser = useCurrentUser();
	const myOrganisations = useMyOrganisations();
	const me = useLogisticsMe();
	const dashboard = useLogisticsDashboard();
	const companiesQuery = useLogisticsCompanies();
	const applicationsQuery = useLogisticsApplications();
	const vehiclesQuery = useLogisticsVehicles();
	const driversQuery = useLogisticsDrivers();
	const documentsQuery = useLogisticsDocuments();
	const requestsQuery = useLogisticsRequests();
	const restrictionsQuery = useLogisticsRestrictions();
	const notificationsQuery = useLogisticsNotifications();
	const auditQuery = useLogisticsAudit();
	const startReviewFor = useStartReview();
	const assignReviewerFor = useAssignReviewer();
	const decideFor = useDecideApplication();
	const createRequestFor = useCreateInformationRequest();
	const reviewResponseFor = useReviewRequestResponse();
	const withdrawRequestFor = useWithdrawRequest();
	const respondFor = useRespondToRequest();
	const reviewDocumentFor = useReviewDocument();
	const reviewSectionFor = useReviewLogisticsApplicationSection();
	const addDocumentNoteFor = useAddDocumentNote();
	const markReadFor = useMarkNotificationRead();
	const uploadFor = useUploadLogisticsApplicationDocument();
	const conditionEvidenceFor = useSubmitConditionEvidence();
	const resolveConditionFor = useResolveCondition();
	const linkConditionEvidenceFor = useLinkConditionEvidence();
	const session = import_react.useMemo(() => {
		const account = currentUser.data;
		if (!account) return null;
		return {
			role,
			person: [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email,
			title: ROLE_TITLE[role],
			org: "Beldium Logistics Compliance",
			email: account.email
		};
	}, [currentUser.data, role]);
	const companiesRaw = (companiesQuery.data ?? EMPTY_LIST).results;
	const applicationsRaw = (applicationsQuery.data ?? EMPTY_LIST).results;
	const vehiclesRaw = (vehiclesQuery.data ?? EMPTY_LIST).results;
	const driversRaw = (driversQuery.data ?? EMPTY_LIST).results;
	const documentsRaw = (documentsQuery.data ?? EMPTY_LIST).results;
	const requestsRaw = (requestsQuery.data ?? EMPTY_LIST).results;
	const restrictionsRaw = (restrictionsQuery.data ?? EMPTY_LIST).results;
	const notificationsRaw = (notificationsQuery.data ?? EMPTY_LIST).results;
	const auditRaw = auditQuery.data?.events ?? [];
	const uuidByReference = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of companiesRaw) map.set(row.reference, row.id);
		return map;
	}, [companiesRaw]);
	const applicationByCompanyUuid = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of applicationsRaw) map.set(row.company, row);
		return map;
	}, [applicationsRaw]);
	const applicationUuidToCompanyUuid = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of applicationsRaw) map.set(row.id, row.company);
		return map;
	}, [applicationsRaw]);
	const dashboardByCompanyUuid = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of dashboard.data?.companies ?? []) map.set(row.company_id, row);
		return map;
	}, [dashboard.data]);
	const companies = import_react.useMemo(() => {
		return companiesRaw.map((row) => {
			const application = applicationByCompanyUuid.get(row.id);
			const vehicles = vehiclesRaw.filter((v) => v.company === row.id && v.is_active).map(toVehicle);
			const vehicleRegById = new Map(vehiclesRaw.filter((v) => v.company === row.id).map((v) => [v.id, v.registration]));
			const drivers = driversRaw.filter((d) => d.company === row.id && d.is_active).map((d) => toDriver(d, d.assigned_vehicle ? vehicleRegById.get(d.assigned_vehicle) ?? "" : ""));
			const documents = application ? documentsRaw.filter((doc) => doc.application === application.id) : [];
			const currentDocuments = documents.filter((doc) => doc.is_current).map((doc) => ({
				...toDocument(doc, application?.submitted_at),
				previousVersions: documents.filter((old) => !old.is_current && old.document_type === doc.document_type && old.id !== doc.id).sort((a, b) => b.version - a.version).map((old) => toDocument(old, application?.submitted_at))
			}));
			const dashboardRow = dashboardByCompanyUuid.get(row.id);
			const baseStatus = application ? APPLICATION_STATUS_LABEL[application.status] : "Not Submitted";
			const status = (baseStatus === "Approved" || baseStatus === "Conditionally Approved") && (dashboardRow?.expiring_documents ?? 0) > 0 ? "Expiring Documents" : baseStatus;
			return {
				id: row.reference,
				name: row.name,
				regId: row.tax_identifier || row.reference,
				rcNumber: row.registration_number,
				location: row.address,
				state: row.state,
				country: "Nigeria",
				incorporated: row.incorporated_on ?? "",
				fleetSize: vehicles.length,
				driverCount: drivers.length,
				status,
				risk: riskBandLabel(application?.risk?.risk_band),
				riskScore: application?.risk?.compliance_score ?? 0,
				submitted: application?.submitted_at?.slice(0, 10) ?? "",
				reviewer: application?.reviewer_name || "Unassigned",
				claim: !application?.reviewer ? "none" : application.reviewer === currentUser.data?.id ? "mine" : "other",
				lastActivity: row.updated_at.slice(0, 10),
				contactName: row.contact_name,
				contactEmail: row.contact_email,
				contactPhone: row.contact_phone,
				website: row.website,
				declared: {
					businessEmail: row.business_email,
					businessPhone: row.business_phone,
					localGovernmentArea: row.local_government_area,
					yearEstablished: row.year_established ? String(row.year_established) : "",
					logisticsType: row.logistics_type,
					description: row.business_description,
					representative: row.representative,
					officers: row.responsible_officers,
					operating: row.operating_profile
				},
				employees: row.employees,
				annualTonnage: `${row.annual_tonnage} t`,
				services: row.services,
				operatingLocations: [],
				scores: {
					fleet: application?.sections.find((s) => s.key === "fleet")?.score ?? 0,
					drivers: application?.sections.find((s) => s.key === "driver")?.score ?? 0,
					insurance: application?.sections.find((s) => s.key === "insurance")?.score ?? 0,
					safety: application?.sections.find((s) => s.key === "hs")?.score ?? 0,
					mineral: application?.sections.find((s) => s.key === "mineral")?.score ?? 0
				},
				checks: toCheckSections(application, documents.filter((doc) => doc.is_current)),
				milestoneEmails: (application?.milestone_emails ?? []).map((e) => ({
					id: e.id,
					event: e.event,
					status: e.status,
					recipient: e.recipient,
					attempts: e.attempts,
					lastError: e.last_error,
					createdAt: e.created_at.slice(0, 16).replace("T", " "),
					sentAt: e.sent_at?.slice(0, 16).replace("T", " ") ?? ""
				})),
				conditions: (application?.conditions ?? []).map((c) => ({
					id: c.id,
					title: c.title,
					description: c.description,
					due: c.due_date,
					scope: c.service_scope,
					cleared: Boolean(c.cleared_at),
					overdue: c.is_overdue,
					requestedType: c.requested_document_type ?? "",
					section: c.domain ? DOMAIN_LABEL[c.domain] : "",
					instructions: c.instructions ?? "",
					status: c.status ?? (c.cleared_at ? "resolved" : "open"),
					resolvedAt: c.cleared_at?.slice(0, 16).replace("T", " ") ?? "",
					resolvedBy: c.cleared_by_name ?? "",
					resolutionNotes: c.resolution_notes ?? "",
					resolvedVersion: c.resolved_version ?? null,
					evidence: (c.evidence ?? []).map((doc) => toDocument(doc, application?.submitted_at)),
					createdAt: c.created_at?.slice(0, 10) ?? ""
				})),
				restrictions: restrictionsRaw.filter((r) => r.company === row.id && !r.resolved_at).map((r) => ({
					id: r.id,
					scope: r.service_scope,
					reason: r.reason,
					automatic: r.automatic
				})),
				documents: currentDocuments,
				vehicles,
				drivers,
				activity: []
			};
		});
	}, [
		companiesRaw,
		applicationByCompanyUuid,
		vehiclesRaw,
		driversRaw,
		documentsRaw,
		dashboardByCompanyUuid,
		restrictionsRaw,
		currentUser.data?.id
	]);
	const companyNameByUuid = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of companiesRaw) map.set(row.id, row.name);
		return map;
	}, [companiesRaw]);
	const companyReferenceByUuid = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of companiesRaw) map.set(row.id, row.reference);
		return map;
	}, [companiesRaw]);
	const documentTitleById = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const row of documentsRaw) map.set(row.id, `${row.title} (${row.original_name})`);
		return map;
	}, [documentsRaw]);
	const requests = import_react.useMemo(() => requestsRaw.map((row) => {
		const companyUuid = applicationUuidToCompanyUuid.get(row.application);
		return toInfoRequest(row, (companyUuid && companyReferenceByUuid.get(companyUuid)) ?? row.application, (companyUuid && companyNameByUuid.get(companyUuid)) ?? "", (id) => documentTitleById.get(id) ?? "Attached file");
	}), [
		requestsRaw,
		applicationUuidToCompanyUuid,
		companyReferenceByUuid,
		companyNameByUuid,
		documentTitleById
	]);
	const notifications = import_react.useMemo(() => notificationsRaw.map((row) => toNotification(row, companyReferenceByUuid.get(row.company))), [notificationsRaw, companyReferenceByUuid]);
	const audit = import_react.useMemo(() => auditRaw.map(toAuditEntry), [auditRaw]);
	const expiringDocuments = import_react.useMemo(() => {
		const today = Date.now();
		const rows = [];
		for (const company of companies) for (const doc of company.documents) {
			if (doc.expires === "-" || doc.status === "rejected") continue;
			const days = Math.round((new Date(doc.expires).getTime() - today) / 864e5);
			if (Number.isNaN(days) || days > 90) continue;
			rows.push({
				id: `${company.id}-${doc.id}`,
				company: company.name,
				companyId: company.id,
				document: doc.name,
				category: doc.category,
				expires: doc.expires,
				daysLeft: days,
				severity: days <= 10 ? "critical" : days <= 30 ? "warning" : "watch"
			});
		}
		return rows.sort((a, b) => a.daysLeft - b.daysLeft);
	}, [companies]);
	const decisions = import_react.useMemo(() => {
		const map = {};
		for (const row of applicationsRaw) {
			if (![
				"approved",
				"conditionally_approved",
				"rejected"
			].includes(row.status)) continue;
			const companyId = companyReferenceByUuid.get(row.company) ?? row.company;
			map[companyId] = {
				decision: row.status === "approved" ? "Approved" : row.status === "conditionally_approved" ? "Conditionally Approved" : "Rejected",
				at: row.reviewed_at?.slice(0, 16).replace("T", " ") ?? "",
				summary: row.rationale,
				by: ""
			};
		}
		return map;
	}, [applicationsRaw, companyReferenceByUuid]);
	const queries = [
		currentUser,
		me,
		dashboard,
		companiesQuery,
		applicationsQuery,
		vehiclesQuery,
		driversQuery,
		documentsQuery,
		requestsQuery,
		restrictionsQuery,
		notificationsQuery,
		auditQuery
	];
	const isLoading = queries.some((q) => q.isPending);
	const firstError = queries.map((q) => q.error).find(Boolean) ?? null;
	const applicationIdForCompany = import_react.useCallback((companyId) => {
		const uuid = uuidByReference.get(companyId);
		return uuid ? applicationByCompanyUuid.get(uuid)?.id ?? null : null;
	}, [uuidByReference, applicationByCompanyUuid]);
	const findRequest = import_react.useCallback((requestId) => requestsRaw.find((r) => r.id === requestId), [requestsRaw]);
	const canReview = role === "operator" && (currentUser.data?.is_staff === true || (myOrganisations.data?.results ?? []).some((o) => o.my_role !== null && o.verification_status === "verified"));
	const reviewGuard = () => {
		if (!canReview) throw new Error(NOT_VETTED_MESSAGE);
	};
	const value = {
		session,
		canReview,
		hydrated: !isLoading,
		signOut: onSignOut,
		companies,
		myCompany: companies[0] ?? null,
		requests,
		notifications,
		audit,
		expiringDocuments,
		reviewNotes: [],
		decisions,
		reviewDocument: async (docId, status, notes) => {
			reviewGuard();
			await reviewDocumentFor.mutateAsync({
				id: docId,
				status,
				notes
			});
		},
		addDocumentNote: async (_companyId, docId, text) => {
			await addDocumentNoteFor.mutateAsync({
				id: docId,
				body: text
			});
		},
		addReviewNote: () => {},
		claimApplication: async (companyId) => {
			reviewGuard();
			const id = applicationIdForCompany(companyId);
			const reviewer = currentUser.data?.id;
			if (!id || !reviewer) throw new Error("This company has no application to claim.");
			await assignReviewerFor.mutateAsync({
				id,
				reviewer
			});
		},
		startReview: async (companyId) => {
			reviewGuard();
			const uuid = uuidByReference.get(companyId);
			const application = uuid ? applicationByCompanyUuid.get(uuid) : void 0;
			if (!application) throw new Error("This company has no application to review.");
			const reviewer = currentUser.data?.id;
			if (!application.reviewer && reviewer) await assignReviewerFor.mutateAsync({
				id: application.id,
				reviewer
			});
			if (application.status === "submitted") await startReviewFor.mutateAsync(application.id);
		},
		reviewSection: async (companyId, key, input) => {
			reviewGuard();
			const id = applicationIdForCompany(companyId);
			if (!id) throw new Error("This company has no application to review.");
			await reviewSectionFor.mutateAsync({
				id,
				key,
				...input
			});
		},
		createRequest: async (companyId, reason, message, items) => {
			reviewGuard();
			const id = applicationIdForCompany(companyId);
			if (!id) throw new Error("This company has no application to request information on.");
			const due = new Date(Date.now() + 864e6).toISOString().slice(0, 10);
			await createRequestFor.mutateAsync({
				id,
				reason,
				message,
				items,
				due_date: due
			});
		},
		reviewResponse: async (requestId, accepted, notes) => {
			reviewGuard();
			await reviewResponseFor.mutateAsync({
				id: requestId,
				accepted,
				notes
			});
		},
		withdrawRequest: async (requestId, notes) => {
			reviewGuard();
			await withdrawRequestFor.mutateAsync({
				id: requestId,
				notes
			});
		},
		respondToRequest: async (requestId, message, files) => {
			const request = findRequest(requestId);
			if (!request) throw new Error("This request is no longer open.");
			if (files.length === 0) throw new Error("Attach the requested documents before replying.");
			const documents = [];
			for (const [index, { item, file }] of files.entries()) {
				const doc = await uploadFor.mutateAsync({
					id: request.application,
					domain: "operational",
					document_type: `information_request_evidence:${request.id}:${index + 1}`,
					title: item,
					file
				});
				documents.push(doc.id);
			}
			await respondFor.mutateAsync({
				id: requestId,
				message,
				documents
			});
		},
		recordDecision: async (companyId, decision, summary, conditions) => {
			reviewGuard();
			const id = applicationIdForCompany(companyId);
			if (!id) throw new Error("This company has no application to decide.");
			const status = decision === "Approved" ? "approved" : decision === "Conditionally Approved" ? "conditionally_approved" : "rejected";
			await decideFor.mutateAsync({
				id,
				status,
				rationale: summary,
				...conditions && conditions.length > 0 ? { conditions } : {}
			});
		},
		submitConditionEvidence: async (conditionId, input) => {
			await conditionEvidenceFor.mutateAsync({
				id: conditionId,
				title: input.title,
				file: input.file,
				document_type: input.documentType || void 0,
				domain: input.domain
			});
		},
		resolveCondition: async (conditionId, notes) => {
			reviewGuard();
			await resolveConditionFor.mutateAsync({
				id: conditionId,
				notes
			});
		},
		linkConditionEvidence: async (conditionId, documentId) => {
			reviewGuard();
			await linkConditionEvidenceFor.mutateAsync({
				id: conditionId,
				document: documentId
			});
		},
		markNotificationRead: (id) => void markReadFor.mutateAsync(id),
		markAllRead: () => {
			for (const row of notificationsRaw) if (!row.read_at) markReadFor.mutateAsync(row.id);
		},
		isLoading,
		error: firstError instanceof ApiError ? firstError : null
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContext.Provider, {
		value,
		children
	});
}
function useApp() {
	const ctx = import_react.useContext(AppContext);
	if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
	return ctx;
}
//#endregion
export { DOMAIN_LABEL as n, useApp as r, AppStateProvider as t };
