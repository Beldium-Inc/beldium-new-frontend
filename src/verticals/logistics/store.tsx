import * as React from "react";

import { ApiError } from "@/lib/api/errors";
import type * as Api from "@/lib/api/logistics";
import {
  useLinkConditionEvidence,
  useResolveCondition,
  useSubmitConditionEvidence,
  useCreateInformationRequest,
  useDecideApplication,
  useLogisticsApplications,
  useLogisticsAudit,
  useLogisticsCompanies,
  useLogisticsDashboard,
  useLogisticsDocuments,
  useLogisticsDrivers,
  useLogisticsMe,
  useLogisticsNotifications,
  useLogisticsRequests,
  useLogisticsRestrictions,
  useLogisticsVehicles,
  useMarkNotificationRead,
  useReviewDocument,
  useReviewLogisticsApplicationSection,
  useRespondToRequest,
  useReviewRequestResponse,
  useWithdrawRequest,
  useAddDocumentNote,
  useAssignReviewer,
  useStartReview,
  useUploadLogisticsApplicationDocument,
} from "@/lib/api/logistics-queries";
import { useCurrentUser, useMyOrganisations } from "@/lib/api/queries";
import { apiUrl } from "@/lib/api/config";
import { documentDownloadUrl, type LogisticsDomainKey } from "@/lib/api/logistics";
import type {
  AuditEntry,
  CheckSection,
  CheckStatus,
  Company,
  ComplianceDocument,
  CompanyStatus,
  DocStatus,
  Driver,
  ExpiringDoc,
  InfoRequest,
  Notification,
  RiskBand,
  Role,
  Vehicle,
} from "./mock-data";

export type Session = {
  role: Role;
  person: string;
  title: string;
  org: string;
  email: string;
};

export type Decision = "Approved" | "Conditionally Approved" | "Rejected" | "More Info Requested";

const ROLE_TITLE: Record<Role, string> = {
  operator: "Compliance Operator",
  partner: "Logistics Partner",
  regulator: "Regulatory Oversight Officer",
  admin: "Platform Administrator",
};

export const DOMAIN_LABEL: Record<LogisticsDomainKey, string> = {
  corporate: "Corporate Verification",
  regulatory: "Regulatory Licensing",
  fleet: "Fleet Compliance",
  driver: "Driver Compliance",
  insurance: "Insurance Cover",
  hs: "Health & Safety",
  operational: "Operational Capability",
  mineral: "Mineral Transport",
  data: "Data & Platform",
};

const DOMAIN_DESCRIPTION: Record<LogisticsDomainKey, string> = {
  corporate: "Legal entity, ownership and tax standing.",
  regulatory: "Federal and state transport authorisations.",
  fleet: "Vehicle registration, roadworthiness and telematics.",
  driver: "Licensing, medicals and competency training.",
  insurance: "Motor, goods-in-transit and liability cover.",
  hs: "HSE governance, incidents and training culture.",
  operational: "Journey management, depots and service delivery.",
  mineral: "Solid-minerals haulage authorisation and custody controls.",
  data: "NDPR attestation and platform integration readiness.",
};

const DOMAIN_ORDER: LogisticsDomainKey[] = [
  "corporate",
  "regulatory",
  "fleet",
  "driver",
  "insurance",
  "hs",
  "operational",
  "mineral",
  "data",
];

const CHECK_STATUS: Record<Api.DomainReviewStatus, CheckStatus> = {
  pending: "pending",
  passed: "passed",
  attention: "attention",
  failed: "failed",
};

const DOC_STATUS: Record<Api.EvidenceStatus, DocStatus> = {
  pending: "pending",
  verified: "verified",
  rejected: "rejected",
};

const APPLICATION_STATUS_LABEL: Record<Api.LogisticsApplicationStatus, CompanyStatus> = {
  draft: "Not Submitted",
  submitted: "Pending Review",
  under_review: "Under Review",
  awaiting_information: "Awaiting Information",
  conditionally_approved: "Conditionally Approved",
  approved: "Approved",
  rejected: "Rejected",
};

const CREDENTIAL_STATUS: Record<Api.CredentialValidity, Vehicle["status"]> = {
  current: "Compliant",
  expiring: "Attention",
  expired: "Non-compliant",
  undeclared: "Attention",
};

function riskBandLabel(
  band: Api.LogisticsApplication["risk"]["risk_band"] | null | undefined,
): RiskBand {
  if (band === "high") return "High";
  if (band === "medium") return "Medium";
  return "Low";
}

function toVehicle(row: Api.Vehicle): Vehicle {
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
    ownership:
      row.ownership === "owned" ? "Owned" : row.ownership === "leased" ? "Leased" : "Contracted",
    insurer: row.insurer,
    insuranceExpiry: row.insurance_expiry ?? "Not declared",
    roadworthinessExpiry: row.roadworthiness_expiry ?? "Not declared",
    insuranceDeclared: row.insurance_declared,
    roadworthinessDeclared: row.roadworthiness_declared,
    safetyEquipmentDeclared: row.safety_equipment_declared,
    operatingStatus: row.operating_status,
    maintenanceStatus: row.maintenance_status,
    trackingCapability: row.tracking_capability,
    gps:
      row.gps_status === "active"
        ? "Active"
        : row.gps_status === "intermittent"
          ? "Intermittent"
          : "Inactive",
    status: row.is_active ? CREDENTIAL_STATUS[row.credential_status] : "Non-compliant",
    location: row.location,
  };
}

function toDriver(row: Api.Driver, vehicleReg: string): Driver {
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
    status: row.is_active ? CREDENTIAL_STATUS[row.credential_status] : "Non-compliant",
  };
}

const FILE_DETAILS: [string, string][] = [
  ["created", "File created"],
  ["modified", "File last changed"],
  ["software", "Made with"],
  ["producer", "PDF producer"],
  ["author", "File author"],
  ["modified_by", "Last changed by"],
  ["camera", "Camera"],
  ["pages", "Pages"],
];

function fileSize(bytes: unknown): string {
  if (typeof bytes !== "number") return "";
  return bytes < 1024 * 1024
    ? `${Math.ceil(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function toDocument(row: Api.LogisticsDocument, submittedAt?: string | null): ComplianceDocument {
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
    }),
  };
}

function toCheckSections(
  application: Api.LogisticsApplication | undefined,
  documents: Api.LogisticsDocument[],
): CheckSection[] {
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
      ...(section?.pass_blockers ? { passBlockers: section.pass_blockers } : {}),
      reviewNotes: section?.review_notes ?? "",
      reviewedAt: section?.reviewed_at?.slice(0, 16).replace("T", " ") ?? "",
    };
  });
}

function toAuditEntry(row: Api.LogisticsAuditEvent): AuditEntry {
  return {
    id: row.id,
    at: row.created_at.slice(0, 16).replace("T", " "),
    actor: row.actor_id ?? "Beldium Platform",
    role: row.actor_id ? "" : "System",
    action: row.event_type.replace(/^logistics\./, "").replace(/_/g, " "),
    target: "",
    outcome: "",
  };
}

function toInfoRequest(
  row: Api.InformationRequest,
  companyId: string,
  companyName: string,
  documentTitle: (id: string) => string,
): InfoRequest {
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
    ...(latest
      ? {
          response: {
            at: latest.created_at.slice(0, 16).replace("T", " "),
            message: latest.message,
            files: latest.documents,
            fileNames: latest.documents.map((id) => ({ id, name: documentTitle(id) })),
          },
        }
      : {}),
  };
}

/** Tone and destination read off the title the API writes for each event. */
function notificationKind(title: string): Pick<Notification, "tone" | "tab"> {
  const t = title.toLowerCase();
  if (t.startsWith("document rejected") || t.includes("not approved") || t.includes("restricted"))
    return { tone: "critical", tab: t.startsWith("document") ? "documents" : "decision" };
  if (t.startsWith("information requested") || t.startsWith("credential"))
    return { tone: "warning", tab: "requests" };
  if (t.startsWith("document uploaded")) return { tone: "info", tab: "documents" };
  if (t.startsWith("response received") || t.startsWith("information request"))
    return { tone: "info", tab: "requests" };
  if (t.includes("approved") || t.startsWith("decision") || t.startsWith("application decision"))
    return { tone: "success", tab: "decision" };
  return { tone: "info", tab: "overview" };
}

function toNotification(row: Api.Notification, companyId?: string): Notification {
  return {
    id: row.id,
    audience: ["operator", "partner", "regulator", "admin"],
    title: row.title,
    body: row.body,
    at: row.created_at.slice(0, 16).replace("T", " "),
    read: Boolean(row.read_at),
    ...notificationKind(row.title),
    ...(companyId ? { companyId } : {}),
  };
}

export const NOT_VETTED_MESSAGE =
  "Reviewer access is pending staff vetting. You can view the register, but reviews, verification, requests and decisions are locked until your account is vetted.";

export interface ConditionInput {
  title: string;
  description: string;
  due_date: string;
  service_scope?: string;
  requested_document_type?: string;
  domain?: LogisticsDomainKey;
  instructions?: string;
}

interface Ctx {
  session: Session | null;
  /** True only for staff, or a compliance operator whose organisation Beldium staff have verified. */
  canReview: boolean;
  hydrated: boolean;
  signOut: () => void;

  companies: Company[];
  /**
   * The signed-in partner's own company. Reads are already scoped to the
   * caller (organisation membership or an explicit access grant), so for a
   * `partner` session this is simply the one company the API hands back.
   */
  myCompany: Company | null;
  requests: InfoRequest[];
  notifications: Notification[];
  audit: AuditEntry[];
  /** Every current document across the register expiring within 90 days, worst-first. */
  expiringDocuments: ExpiringDoc[];
  reviewNotes: { id: string; author: string; at: string; text: string }[];
  decisions: Record<string, { decision: Decision; at: string; summary: string; by: string }>;

  /** Resolves once the API has recorded the review; rejects with its error. */
  reviewDocument: (docId: string, status: "verified" | "rejected", notes: string) => Promise<void>;
  addDocumentNote: (companyId: string, docId: string, text: string) => Promise<void>;
  addReviewNote: (text: string) => void;
  /** Take the application for yourself; refused if another reviewer holds it. */
  claimApplication: (companyId: string) => Promise<void>;
  /**
   * Claims the application if nobody has, then moves a submitted one to
   * "under review". Resolves once the API has recorded both.
   */
  startReview: (companyId: string) => Promise<void>;
  /** Operator sign-off on one compliance check; rejects with the API's reason. */
  reviewSection: (
    companyId: string,
    key: string,
    input: {
      status: "passed" | "attention" | "failed";
      score: number;
      notes: string;
      applicable: boolean;
    },
  ) => Promise<void>;
  /** Resolves once the API has recorded the request; rejects with its reason. */
  createRequest: (
    companyId: string,
    reason: string,
    message: string,
    items: string[],
  ) => Promise<void>;
  /**
   * Answer a request with evidence: each file is uploaded to the application
   * first (the API wants document ids), then the response references them.
   */
  respondToRequest: (
    requestId: string,
    message: string,
    files: { item: string; file: File }[],
  ) => Promise<void>;
  /** Accept the partner's response, or send it back; rejects with the API's reason. */
  reviewResponse: (requestId: string, accepted: boolean, notes: string) => Promise<void>;
  /** Close a request that no longer needs an answer. */
  withdrawRequest: (requestId: string, notes: string) => Promise<void>;
  recordDecision: (
    companyId: string,
    decision: Exclude<Decision, "More Info Requested">,
    summary: string,
    conditions?: ConditionInput[],
  ) => Promise<void>;
  /** Applicant: upload evidence against one condition. Never resolves it. */
  submitConditionEvidence: (
    conditionId: string,
    input: { title: string; file: File; documentType?: string; domain?: LogisticsDomainKey },
  ) => Promise<void>;
  /** Officer: resolve a condition whose evidence has been accepted. */
  resolveCondition: (conditionId: string, notes: string) => Promise<void>;
  /** Officer: attach a current register document that arrived without a link. */
  linkConditionEvidence: (conditionId: string, documentId: string) => Promise<void>;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;

  isLoading: boolean;
  error: ApiError | null;
}

const AppContext = React.createContext<Ctx | null>(null);

const EMPTY_LIST = { results: [] };

export function AppStateProvider({
  children,
  role,
  onSignOut,
}: {
  children: React.ReactNode;
  /** Seeded from the shared session, this dashboard no longer signs anyone in. */
  role: Role;
  onSignOut: () => void;
}) {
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

  const session = React.useMemo<Session | null>(() => {
    const account = currentUser.data;
    if (!account) return null;
    const name = [account.first_name, account.last_name].filter(Boolean).join(" ") || account.email;
    return {
      role,
      person: name,
      title: ROLE_TITLE[role],
      org: "Beldium Logistics Compliance",
      email: account.email,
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

  // Every screen addresses a company by its human reference (the old mock's
  // `id`), while the API keys everything off a uuid; this is the one place
  // that bridge is built.
  const uuidByReference = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const row of companiesRaw) map.set(row.reference, row.id);
    return map;
  }, [companiesRaw]);

  const applicationByCompanyUuid = React.useMemo(() => {
    const map = new Map<string, Api.LogisticsApplication>();
    for (const row of applicationsRaw) map.set(row.company, row);
    return map;
  }, [applicationsRaw]);

  const applicationUuidToCompanyUuid = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const row of applicationsRaw) map.set(row.id, row.company);
    return map;
  }, [applicationsRaw]);

  const dashboardByCompanyUuid = React.useMemo(() => {
    const map = new Map<string, Api.LogisticsDashboardCompany>();
    for (const row of dashboard.data?.companies ?? []) map.set(row.company_id, row);
    return map;
  }, [dashboard.data]);

  const companies = React.useMemo<Company[]>(() => {
    return companiesRaw.map((row) => {
      const application = applicationByCompanyUuid.get(row.id);
      const vehicles = vehiclesRaw
        .filter((v) => v.company === row.id && v.is_active)
        .map(toVehicle);
      const vehicleRegById = new Map(
        vehiclesRaw.filter((v) => v.company === row.id).map((v) => [v.id, v.registration]),
      );
      const drivers = driversRaw
        .filter((d) => d.company === row.id && d.is_active)
        .map((d) =>
          toDriver(d, d.assigned_vehicle ? (vehicleRegById.get(d.assigned_vehicle) ?? "") : ""),
        );
      const documents = application
        ? documentsRaw.filter((doc) => doc.application === application.id)
        : [];
      // The register lists every version; a reviewer works the current one,
      // with the files it replaced kept underneath it.
      const currentDocuments = documents
        .filter((doc) => doc.is_current)
        .map((doc) => ({
          ...toDocument(doc, application?.submitted_at),
          previousVersions: documents
            .filter(
              (old) =>
                !old.is_current && old.document_type === doc.document_type && old.id !== doc.id,
            )
            .sort((a, b) => b.version - a.version)
            .map((old) => toDocument(old, application?.submitted_at)),
        }));
      const dashboardRow = dashboardByCompanyUuid.get(row.id);
      const baseStatus = application
        ? APPLICATION_STATUS_LABEL[application.status]
        : "Not Submitted";
      const status: CompanyStatus =
        (baseStatus === "Approved" || baseStatus === "Conditionally Approved") &&
        (dashboardRow?.expiring_documents ?? 0) > 0
          ? "Expiring Documents"
          : baseStatus;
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
        claim: !application?.reviewer
          ? "none"
          : application.reviewer === currentUser.data?.id
            ? "mine"
            : "other",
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
          operating: row.operating_profile,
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
          mineral: application?.sections.find((s) => s.key === "mineral")?.score ?? 0,
        },
        checks: toCheckSections(
          application,
          documents.filter((doc) => doc.is_current),
        ),
        milestoneEmails: (application?.milestone_emails ?? []).map((e) => ({
          id: e.id,
          event: e.event,
          status: e.status,
          recipient: e.recipient,
          attempts: e.attempts,
          lastError: e.last_error,
          createdAt: e.created_at.slice(0, 16).replace("T", " "),
          sentAt: e.sent_at?.slice(0, 16).replace("T", " ") ?? "",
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
          createdAt: c.created_at?.slice(0, 10) ?? "",
        })),
        restrictions: restrictionsRaw
          .filter((r) => r.company === row.id && !r.resolved_at)
          .map((r) => ({
            id: r.id,
            scope: r.service_scope,
            reason: r.reason,
            automatic: r.automatic,
          })),
        documents: currentDocuments,
        vehicles,
        drivers,
        activity: [],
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
    currentUser.data?.id,
  ]);

  const companyNameByUuid = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const row of companiesRaw) map.set(row.id, row.name);
    return map;
  }, [companiesRaw]);

  const companyReferenceByUuid = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const row of companiesRaw) map.set(row.id, row.reference);
    return map;
  }, [companiesRaw]);

  const documentTitleById = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const row of documentsRaw) map.set(row.id, `${row.title} (${row.original_name})`);
    return map;
  }, [documentsRaw]);

  const requests = React.useMemo<InfoRequest[]>(
    () =>
      requestsRaw.map((row) => {
        const companyUuid = applicationUuidToCompanyUuid.get(row.application);
        const companyId =
          (companyUuid && companyReferenceByUuid.get(companyUuid)) ?? row.application;
        const companyName = (companyUuid && companyNameByUuid.get(companyUuid)) ?? "";
        return toInfoRequest(
          row,
          companyId,
          companyName,
          (id) => documentTitleById.get(id) ?? "Attached file",
        );
      }),
    [
      requestsRaw,
      applicationUuidToCompanyUuid,
      companyReferenceByUuid,
      companyNameByUuid,
      documentTitleById,
    ],
  );

  const notifications = React.useMemo(
    () =>
      notificationsRaw.map((row) => toNotification(row, companyReferenceByUuid.get(row.company))),
    [notificationsRaw, companyReferenceByUuid],
  );
  const audit = React.useMemo(() => auditRaw.map(toAuditEntry), [auditRaw]);

  const expiringDocuments = React.useMemo<ExpiringDoc[]>(() => {
    const today = Date.now();
    const rows: ExpiringDoc[] = [];
    for (const company of companies) {
      for (const doc of company.documents) {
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
          severity: days <= 10 ? "critical" : days <= 30 ? "warning" : "watch",
        });
      }
    }
    return rows.sort((a, b) => a.daysLeft - b.daysLeft);
  }, [companies]);

  const decisions = React.useMemo(() => {
    const map: Record<string, { decision: Decision; at: string; summary: string; by: string }> = {};
    for (const row of applicationsRaw) {
      if (!["approved", "conditionally_approved", "rejected"].includes(row.status)) continue;
      const companyId = companyReferenceByUuid.get(row.company) ?? row.company;
      map[companyId] = {
        decision:
          row.status === "approved"
            ? "Approved"
            : row.status === "conditionally_approved"
              ? "Conditionally Approved"
              : "Rejected",
        at: row.reviewed_at?.slice(0, 16).replace("T", " ") ?? "",
        summary: row.rationale,
        by: "",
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
    auditQuery,
  ];
  const isLoading = queries.some((q) => q.isPending);
  const firstError = queries.map((q) => q.error).find(Boolean) ?? null;

  const applicationIdForCompany = React.useCallback(
    (companyId: string) => {
      const uuid = uuidByReference.get(companyId);
      return uuid ? (applicationByCompanyUuid.get(uuid)?.id ?? null) : null;
    },
    [uuidByReference, applicationByCompanyUuid],
  );

  const findRequest = React.useCallback(
    (requestId: string) => requestsRaw.find((r) => r.id === requestId),
    [requestsRaw],
  );

  // Vetting: staff, or a member of an organisation Beldium staff have verified on
  // the compliance vetting desk. Anything else (pending, rejected, unknown) is unvetted.
  const canReview =
    role === "operator" &&
    (currentUser.data?.is_staff === true ||
      (myOrganisations.data?.results ?? []).some(
        (o) => o.my_role !== null && o.verification_status === "verified",
      ));
  const reviewGuard = () => {
    if (!canReview) throw new Error(NOT_VETTED_MESSAGE);
  };

  const value: Ctx = {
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

    // The API requires a non-empty note with every review, and refuses one
    // outside "under review"; callers await this so they can show that.
    reviewDocument: async (docId, status, notes) => {
      reviewGuard();
      await reviewDocumentFor.mutateAsync({ id: docId, status, notes });
    },
    addDocumentNote: async (_companyId, docId, text) => {
      await addDocumentNoteFor.mutateAsync({ id: docId, body: text });
    },
    addReviewNote: () => {},
    claimApplication: async (companyId) => {
      reviewGuard();
      const id = applicationIdForCompany(companyId);
      const reviewer = currentUser.data?.id;
      if (!id || !reviewer) throw new Error("This company has no application to claim.");
      await assignReviewerFor.mutateAsync({ id, reviewer });
    },
    startReview: async (companyId) => {
      reviewGuard();
      const uuid = uuidByReference.get(companyId);
      const application = uuid ? applicationByCompanyUuid.get(uuid) : undefined;
      if (!application) throw new Error("This company has no application to review.");
      const reviewer = currentUser.data?.id;
      // Only the reviewer holding the application may act on it.
      if (!application.reviewer && reviewer)
        await assignReviewerFor.mutateAsync({ id: application.id, reviewer });
      if (application.status === "submitted") await startReviewFor.mutateAsync(application.id);
    },
    reviewSection: async (companyId, key, input) => {
      reviewGuard();
      const id = applicationIdForCompany(companyId);
      if (!id) throw new Error("This company has no application to review.");
      await reviewSectionFor.mutateAsync({ id, key: key as LogisticsDomainKey, ...input });
    },
    createRequest: async (companyId, reason, message, items) => {
      reviewGuard();
      const id = applicationIdForCompany(companyId);
      if (!id) throw new Error("This company has no application to request information on.");
      const due = new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10);
      await createRequestFor.mutateAsync({ id, reason, message, items, due_date: due });
    },
    reviewResponse: async (requestId, accepted, notes) => {
      reviewGuard();
      await reviewResponseFor.mutateAsync({ id: requestId, accepted, notes });
    },
    withdrawRequest: async (requestId, notes) => {
      reviewGuard();
      await withdrawRequestFor.mutateAsync({ id: requestId, notes });
    },
    respondToRequest: async (requestId, message, files) => {
      const request = findRequest(requestId);
      if (!request) throw new Error("This request is no longer open.");
      if (files.length === 0) throw new Error("Attach the requested documents before replying.");
      const documents: string[] = [];
      for (const [index, { item, file }] of files.entries()) {
        const doc = await uploadFor.mutateAsync({
          id: request.application,
          // A type of its own per request and item, so a response is never
          // mistaken for a new version of another file.
          domain: "operational",
          document_type: `information_request_evidence:${request.id}:${index + 1}`,
          title: item,
          file,
        });
        documents.push(doc.id);
      }
      await respondFor.mutateAsync({ id: requestId, message, documents });
    },
    recordDecision: async (companyId, decision, summary, conditions) => {
      reviewGuard();
      const id = applicationIdForCompany(companyId);
      if (!id) throw new Error("This company has no application to decide.");
      const status =
        decision === "Approved"
          ? "approved"
          : decision === "Conditionally Approved"
            ? "conditionally_approved"
            : "rejected";
      await decideFor.mutateAsync({
        id,
        status,
        rationale: summary,
        ...(conditions && conditions.length > 0 ? { conditions } : {}),
      });
    },
    submitConditionEvidence: async (conditionId, input) => {
      await conditionEvidenceFor.mutateAsync({
        id: conditionId,
        title: input.title,
        file: input.file,
        document_type: input.documentType || undefined,
        domain: input.domain,
      });
    },
    resolveCondition: async (conditionId, notes) => {
      reviewGuard();
      await resolveConditionFor.mutateAsync({ id: conditionId, notes });
    },
    linkConditionEvidence: async (conditionId, documentId) => {
      reviewGuard();
      await linkConditionEvidenceFor.mutateAsync({ id: conditionId, document: documentId });
    },
    markNotificationRead: (id) => void markReadFor.mutateAsync(id),
    markAllRead: () => {
      for (const row of notificationsRaw) {
        if (!row.read_at) void markReadFor.mutateAsync(row.id);
      }
    },

    isLoading,
    error: firstError instanceof ApiError ? firstError : null,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}

export function useCompany(id: string) {
  const { companies } = useApp();
  return companies.find((c) => c.id === id);
}

export { documentDownloadUrl };
