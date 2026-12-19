import type {
  LogisticsOperatingProfile,
  LogisticsRepresentative,
  LogisticsResponsibleOfficers,
} from "@/lib/api/logistics";
/**
 * View-model types for the Beldium Logistics Compliance dashboard. The data
 * itself comes from the API (see src/lib/api/logistics.ts and store.tsx,
 * which maps the API's snake_case shapes into these); nothing here is
 * seeded. `REQUEST_REASONS` is a static option list for a form, not data.
 */

export type Role = "operator" | "partner" | "regulator" | "admin";

export type DocStatus = "pending" | "verified" | "rejected" | "replacement";

export type CheckStatus = "passed" | "attention" | "pending" | "failed";

export type CompanyStatus =
  /** Registered or started an application, but never submitted it: nothing for the desk yet. */
  | "Not Submitted"
  | "Under Review"
  | "Pending Review"
  | "Awaiting Information"
  | "Approved"
  | "Conditionally Approved"
  | "Rejected"
  | "Expiring Documents";

export type RiskBand = "Low" | "Medium" | "High";

export interface ComplianceDocument {
  id: string;
  name: string;
  category: string;
  type: string;
  issuer: string;
  reference: string;
  issued: string;
  expires: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  status: DocStatus;
  notes: { id: string; author: string; at: string; text: string }[];
  /** Uploaded file name; drives the download name and preview type. */
  originalName?: string;
  /** Absolute, token-protected download endpoint for this document. */
  downloadUrl?: string;
  /** What the reviewer wrote when verifying or rejecting. */
  reviewNotes?: string;
  /** When the document was verified or rejected, as "YYYY-MM-DD HH:MM". */
  reviewedAt?: string;
  /** Advice from the file's own metadata; only reviewers are sent it. */
  reviewTags?: { code: string; tone: "info" | "warning"; label: string; detail: string }[];
  /** What the file records about how it was made, as label and value. */
  fileDetails?: [string, string][];
  /** 1 for a first upload; higher when the company replaced an earlier file. */
  version?: number;
  /** Backend document type key, which ties versions of one document together. */
  documentType?: string;
  /** The approval condition this version answers, if any. */
  conditionId?: string | null;
  /** True while this is the version the register counts. */
  isCurrent?: boolean;
  /** Uploaded after the application was submitted, so a reviewer has not seen it yet. */
  uploadedAfterSubmission?: boolean;
  /** Earlier uploads this file replaced, newest first. */
  previousVersions?: ComplianceDocument[];
}

export interface CheckItem {
  label: string;
  value: string;
  status: CheckStatus;
}

export interface CheckSection {
  key: string;
  label: string;
  description: string;
  status: CheckStatus;
  score: number;
  items: CheckItem[];
  documentIds: string[];
  /** False only for a domain the reviewer ruled out (mineral transport). */
  applicable?: boolean;
  /** The applicant has supplied this section's details. */
  hasData?: boolean;
  /** The details themselves, as the applicant saved them. */
  data?: Record<string, unknown>;
  /** The back end's own reasons a pass would be refused, when it sends them. */
  passBlockers?: string[];
  /** What the reviewer wrote at sign-off, and when. */
  reviewNotes?: string;
  reviewedAt?: string;
}

export type ConditionStatus =
  "open" | "under_review" | "evidence_accepted" | "evidence_rejected" | "resolved";

export interface CompanyCondition {
  id: string;
  title: string;
  description: string;
  due: string;
  scope: string;
  cleared: boolean;
  overdue: boolean;
  /** Backend document type the officer asked for; empty on older conditions. */
  requestedType?: string;
  /** Review section the evidence lands in, as its label. */
  section?: string;
  instructions?: string;
  status?: ConditionStatus;
  /** "YYYY-MM-DD HH:MM" */
  resolvedAt?: string;
  resolvedBy?: string;
  resolutionNotes?: string;
  resolvedVersion?: number | null;
  /** Every version submitted against it, newest first: the same records the register shows. */
  evidence?: ComplianceDocument[];
  createdAt?: string;
}

export interface CompanyRestriction {
  id: string;
  scope: string;
  reason: string;
  automatic: boolean;
}

export interface Vehicle {
  id: string;
  /** The company's own reference, and the fields below it, come from onboarding. */
  reference?: string;
  insuranceDeclared?: boolean;
  roadworthinessDeclared?: boolean;
  safetyEquipmentDeclared?: boolean;
  operatingStatus?: string;
  maintenanceStatus?: string;
  trackingCapability?: string;
  registration: string;
  type: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  capacity: string;
  ownership: "Owned" | "Leased" | "Contracted";
  insurer: string;
  insuranceExpiry: string;
  roadworthinessExpiry: string;
  gps: "Active" | "Inactive" | "Intermittent";
  status: "Compliant" | "Attention" | "Non-compliant";
  location: string;
}

export interface Driver {
  id: string;
  /** The company's own reference, and the fields below it, come from onboarding. */
  reference?: string;
  phone?: string;
  employment?: string;
  mineralExperience?: string;
  base?: string;
  availability?: string;
  emergencyContact?: string;
  safetyTrainingDeclared?: boolean;
  name: string;
  licence: string;
  licenceClass: string;
  licenceExpiry: string;
  nationalId: string;
  experience: string;
  assignedVehicle: string;
  training: string[];
  medicalExpiry: string;
  status: "Compliant" | "Attention" | "Non-compliant";
}

export interface ActivityEvent {
  id: string;
  at: string;
  actor: string;
  action: string;
  detail: string;
  channel: "Operator" | "Partner" | "System" | "Regulator";
}

/** What the company declared during onboarding. Nothing here has been verified. */
export interface CompanyDeclaration {
  businessEmail: string;
  businessPhone: string;
  localGovernmentArea: string;
  yearEstablished: string;
  logisticsType: string;
  description: string;
  representative: LogisticsRepresentative;
  officers: LogisticsResponsibleOfficers;
  operating: LogisticsOperatingProfile;
}

export interface CompanyMilestoneEmail {
  id: string;
  event: "submitted" | "picked_up" | "verified";
  status: "pending" | "sent" | "failed";
  recipient: string;
  attempts: number;
  lastError: string;
  createdAt: string;
  sentAt: string;
}

export interface Company {
  declared?: CompanyDeclaration;
  /** Applicant milestone emails and their delivery (LC-02). */
  milestoneEmails?: CompanyMilestoneEmail[];
  /** Approval conditions recorded on the application. */
  conditions?: CompanyCondition[];
  /** Service scopes currently restricted for this company. */
  restrictions?: CompanyRestriction[];
  id: string;
  name: string;
  regId: string;
  rcNumber: string;
  location: string;
  state: string;
  country: string;
  incorporated: string;
  fleetSize: number;
  driverCount: number;
  status: CompanyStatus;
  risk: RiskBand;
  riskScore: number;
  submitted: string;
  reviewer: string;
  /**
   * Who holds the review. Every verified compliance desk sees the whole
   * register, so one reviewer claims an application before working it.
   */
  claim?: "mine" | "other" | "none";
  lastActivity: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  employees: number;
  annualTonnage: string;
  services: string[];
  operatingLocations: { name: string; type: string; address: string; staff: number }[];
  scores: { fleet: number; drivers: number; insurance: number; safety: number; mineral: number };
  checks: CheckSection[];
  documents: ComplianceDocument[];
  vehicles: Vehicle[];
  drivers: Driver[];
  activity: ActivityEvent[];
}

export interface ExpiringDoc {
  id: string;
  company: string;
  companyId: string;
  document: string;
  category: string;
  expires: string;
  daysLeft: number;
  severity: "critical" | "warning" | "watch";
}

export interface InfoRequest {
  id: string;
  companyId: string;
  company: string;
  reason: string;
  message: string;
  items: string[];
  raisedBy: string;
  raisedAt: string;
  due: string;
  status: "Open" | "Responded" | "Closed";
  response?: {
    at: string;
    message: string;
    /** Document ids, as the API sends them. */
    files: string[];
    /** The same files by name, for display. */
    fileNames?: { id: string; name: string }[];
  };
  /** What the reviewer said when sending a response back or closing the request. */
  reviewNotes?: string;
  overdue?: boolean;
}

export interface AuditEntry {
  id: string;
  at: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  outcome: string;
}

export interface Notification {
  id: string;
  audience: Role[];
  title: string;
  body: string;
  at: string;
  tone: "info" | "warning" | "critical" | "success";
  read: boolean;
  /** The company it is about, by its Beldium reference, when it is still on the register. */
  companyId?: string;
  /** Which tab of the company's application the notification points at. */
  tab?: "documents" | "requests" | "decision" | "overview";
}

export const REQUEST_REASONS = [
  "Missing document",
  "Illegible or poor-quality scan",
  "Expired document",
  "Details do not match registry records",
  "Incomplete fleet or driver schedule",
  "Insurance cover below required limit",
  "Additional clarification required",
  "Mineral transport authorisation outstanding",
];
