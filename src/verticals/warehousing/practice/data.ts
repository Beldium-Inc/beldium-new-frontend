// Types, form definitions and rules for the warehousing practice records: the
// eight-step operator application, the facility and evidence declarations, the
// invited reviewer profiles and the verification engine. They come from the
// Lovable warehousing prototype and stay in the browser until the warehousing
// API stores them (see store.ts).

export type Values = Record<string, string>;

export type Lifecycle =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Information Requested"
  | "Resubmitted"
  | "Verification Completed"
  | "Decision Recorded";

export type Decision = "Verified" | "Conditionally Eligible" | "Rejected" | "Restricted";
export const DECISIONS: Decision[] = [
  "Verified",
  "Conditionally Eligible",
  "Rejected",
  "Restricted",
];

export const VERIFICATION_METHODS = [
  "Manual source check",
  "Evidence examination",
  "Issuing-authority check",
  "Manual discrepancy assessment",
  "Escalation for senior review",
];

export const VERIFICATION_RESULTS = [
  "Verified",
  "Discrepancy recorded",
  "Additional evidence required",
  "Escalated for senior review",
];

export const PERSONNEL_ROLES = [
  "Warehouse Administrator",
  "Warehouse Manager",
  "Inventory Officer",
  "Receiving Officer",
  "Dispatch Officer",
];

/** The eight evidence categories every application is examined against. */
export const CATEGORIES = [
  "Corporate registration",
  "Facility documentation",
  "Operating authorizations",
  "Safety procedures",
  "Environmental controls",
  "Security controls",
  "Equipment and maintenance",
  "Insurance and custody arrangements",
];

/** Categories examined once for the organization; the rest per facility. */
export const ORGANIZATION_CATEGORIES = [
  "Corporate registration",
  "Operating authorizations",
  "Insurance and custody arrangements",
];

export const FACILITY_CATEGORIES = CATEGORIES.filter((c) => !ORGANIZATION_CATEGORIES.includes(c));

export interface Facility {
  id: string;
  values: Values;
}

export interface Evidence {
  id: string;
  category: string;
  /** Empty for organization-level evidence. */
  facilityId: string;
  type: string;
  reference: string;
  authority: string;
  issued: string;
  expires: string;
  applicability: string;
  filename: string;
  completion: string;
  version: number;
  /** The version this one replaces, after an information request. */
  previousId?: string;
  timestamp: string;
}

export interface Application {
  id: string;
  /** "self" for the signed-in operator's own application; a sample id otherwise. */
  owner: string;
  orgRef: string;
  step: number;
  values: Values;
  facilities: Facility[];
  evidence: Evidence[];
  status: Lifecycle;
  submittedAt: string;
  /** Final decisions on this application need a senior reviewer. */
  seniorRequired: boolean;
}

export interface Reviewer {
  email: string;
  name: string;
  phone: string;
  role: string;
  scope: string[];
  supervisor: string;
  /** This reviewer's decisions are recommendations for senior review. */
  seniorRequired: boolean;
  personnelRef: string;
  /** Reviewer onboarding (six steps) answers and progress. */
  step: number;
  values: Values;
  onboarded: boolean;
}

export interface Verification {
  id: string;
  applicationId: string;
  facilityId: string;
  requirement: string;
  evidenceId: string;
  evidenceReference: string;
  source: string;
  method: string;
  officer: string;
  timestamp: string;
  findings: string;
  result: string;
  scope: string;
  nextReview: string;
}

export interface InformationRequest {
  id: string;
  applicationId: string;
  facilityId: string;
  category: string;
  question: string;
  officer: string;
  timestamp: string;
  response?: string;
  respondedAt?: string;
  evidenceId?: string;
}

export interface DecisionRecord {
  id: string;
  applicationId: string;
  facilityId: string;
  decision: Decision;
  officer: string;
  timestamp: string;
  scope: string;
  findings: string;
  conditions: string;
  restriction: string;
  nextReview: string;
  /** True when recorded as a recommendation awaiting senior review. */
  recommendation: boolean;
  evidenceIds: string[];
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  entity: string;
  timestamp: string;
}

export interface Personnel {
  id: string;
  owner: string;
  facilityId: string;
  name: string;
  role: string;
  email: string;
}

export interface PracticeDb {
  version: 1;
  applications: Application[];
  reviewers: Reviewer[];
  /** Email of the reviewer profile the compliance user is acting as. */
  activeReviewer: string;
  verifications: Verification[];
  requests: InformationRequest[];
  decisions: DecisionRecord[];
  audit: AuditEvent[];
  personnel: Personnel[];
}

export interface Invitation {
  code: string;
  email: string;
  name: string;
  role: string;
  scope: string[];
  supervisor: string;
  seniorRequired: boolean;
}

/** Practice invitations, as an administrator would issue them. */
export const INVITATIONS: Invitation[] = [
  {
    code: "BWC-INV-REVIEWER-2026",
    email: "reviewer@beldium.demo",
    name: "Adaeze Nwachukwu",
    role: "Warehousing Compliance Reviewer",
    scope: CATEGORIES,
    supervisor: "Chidi Okafor",
    seniorRequired: true,
  },
  {
    code: "BWC-INV-SENIOR-2026",
    email: "senior@beldium.demo",
    name: "Chidi Okafor",
    role: "Senior Compliance Reviewer",
    scope: CATEGORIES,
    supervisor: "Beldium Compliance Director",
    seniorRequired: false,
  },
  {
    code: "BWC-INV-FACILITY-2026",
    email: "facility.reviewer@beldium.demo",
    name: "Amina Yusuf",
    role: "Facility Verification Specialist",
    scope: [
      "Facility documentation",
      "Safety procedures",
      "Environmental controls",
      "Security controls",
      "Equipment and maintenance",
    ],
    supervisor: "Chidi Okafor",
    seniorRequired: true,
  },
];

/** Roles that can record a final decision on an application that needs senior review. */
export const SENIOR_ROLES = ["Senior Compliance Reviewer", "Compliance Supervisor"];

export function rid(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(16).slice(2);
  return `${prefix}-${random.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

export const now = () => new Date().toISOString();

export function formatTime(iso: string | undefined): string {
  if (!iso) return "Not recorded";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

// ---------------------------------------------------------------------------
// Forms
// ---------------------------------------------------------------------------

export interface FormField {
  key: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "checkbox";
  options?: string[];
  optional?: boolean;
}

export const ORGANIZATION_TYPES = [
  "Independent Mineral Warehouse Operator",
  "Commercial Warehouse Company",
  "Mineral Aggregation and Storage Provider",
  "Integrated Logistics and Warehousing Provider",
  "Processing Company with Storage Facilities",
  "Bonded Warehouse Operator, where applicable",
  "Other Mineral Storage Service Provider",
];

export const OPERATOR_STEPS = [
  "Organization identity",
  "Authorized representatives",
  "Storage services",
  "Warehouse facilities",
  "Infrastructure",
  "Compliance declarations",
  "Evidence readiness",
  "Review and submit",
];

export const FACILITIES_STEP = 3;
export const EVIDENCE_STEP = 6;

export const OFFICER_STEPS = [
  "Professional identity",
  "Assigned verification role",
  "Verification scope",
  "Professional competence",
  "Verification protocols",
  "Review and activate",
];

export const OPERATOR_FIELDS: FormField[][] = [
  [
    { key: "company", label: "Registered company name" },
    { key: "cac", label: "CAC registration number" },
    { key: "tin", label: "Tax Identification Number" },
    { key: "address", label: "Registered address" },
    { key: "state", label: "State" },
    { key: "lga", label: "LGA" },
    { key: "businessEmail", label: "Business email", type: "email" },
    { key: "businessPhone", label: "Business telephone", type: "tel" },
    { key: "website", label: "Website", optional: true },
    { key: "established", label: "Year established", type: "number" },
    { key: "organizationType", label: "Organization type", options: ORGANIZATION_TYPES },
    { key: "description", label: "Organization description", type: "textarea" },
  ],
  [
    { key: "representative", label: "Representative full name" },
    { key: "jobTitle", label: "Job title" },
    { key: "representativeEmail", label: "Representative work email", type: "email" },
    { key: "representativePhone", label: "Representative phone", type: "tel" },
    { key: "relationship", label: "Relationship to organization" },
    {
      key: "authorization",
      label: "I am authorized to represent this organization",
      type: "checkbox",
    },
    {
      key: "officers",
      label: "Additional officers and contacts",
      type: "textarea",
      optional: true,
    },
  ],
  [
    {
      key: "primaryService",
      label: "Primary storage service",
      options: [
        "Bulk mineral storage",
        "Bagged mineral storage",
        "Mineral aggregation",
        "Container storage",
        "Transit storage",
        "Processing-linked storage",
        "Export consolidation",
        "Collateral-controlled storage",
      ],
    },
    { key: "secondaryServices", label: "Secondary services", optional: true },
    { key: "minerals", label: "Minerals handled" },
    { key: "storageTypes", label: "Storage types" },
    { key: "customers", label: "Customer categories" },
    { key: "geography", label: "Operating geography" },
    { key: "duration", label: "Typical storage duration" },
    { key: "ownership", label: "Ownership or lease model", options: ["Owned", "Leased", "Mixed"] },
    { key: "schedule", label: "Operating schedule" },
  ],
  [],
  [
    { key: "zones", label: "Storage zones" },
    { key: "segregation", label: "Material segregation arrangements" },
    { key: "loading", label: "Loading and unloading facilities" },
    {
      key: "weighbridge",
      label: "Weighbridge availability",
      options: ["On-site", "Approved external service", "Not available"],
    },
    { key: "equipment", label: "Material handling equipment" },
    { key: "security", label: "Security arrangements" },
    { key: "access", label: "Access control" },
    { key: "fire", label: "Fire safety arrangements" },
    { key: "environment", label: "Environmental controls" },
    { key: "maintenance", label: "Maintenance arrangements" },
    { key: "inventory", label: "Inventory management procedures" },
  ],
  [
    { key: "corporateDeclaration", label: "Corporate registration declaration", type: "textarea" },
    { key: "occupation", label: "Facility ownership or lawful occupation", type: "textarea" },
    {
      key: "authorizations",
      label: "Applicable facility and mineral-handling authorizations",
      type: "textarea",
    },
    { key: "hse", label: "HSE procedures and fire safety", type: "textarea" },
    { key: "environmentDeclaration", label: "Environmental controls", type: "textarea" },
    { key: "securityDeclaration", label: "Security procedures", type: "textarea" },
    { key: "insurance", label: "Insurance declarations", type: "textarea" },
    { key: "custody", label: "Custody and stock control procedures", type: "textarea" },
  ],
  [],
  [
    { key: "accuracy", label: "I confirm the accuracy of this submission", type: "checkbox" },
    {
      key: "authority",
      label: "I have authority to submit for this organization",
      type: "checkbox",
    },
    {
      key: "notApproval",
      label: "I understand submission is not regulatory approval",
      type: "checkbox",
    },
  ],
];

export const FACILITY_FIELDS: FormField[] = [
  { key: "name", label: "Facility name" },
  { key: "address", label: "Physical address" },
  { key: "state", label: "Facility state" },
  { key: "lga", label: "Facility LGA" },
  {
    key: "type",
    label: "Facility type",
    options: [
      "Covered warehouse",
      "Open mineral yard",
      "Bonded warehouse",
      "Container terminal",
      "Processing-linked storage",
    ],
  },
  {
    key: "occupation",
    label: "Ownership or lease declaration",
    options: ["Owned", "Leased", "Lawful occupation declared"],
  },
  { key: "capacity", label: "Declared storage capacity", type: "number" },
  { key: "unit", label: "Capacity unit", options: ["Tonnes", "Cubic metres", "Containers"] },
  { key: "covered", label: "Covered storage area (m²)", type: "number" },
  { key: "open", label: "Open storage area (m²)", type: "number" },
  { key: "minerals", label: "Supported minerals" },
  {
    key: "status",
    label: "Operating status",
    options: ["Proposed", "Operational", "Temporarily inactive"],
  },
  { key: "contact", label: "Facility contact" },
];

export const FACILITY_DEFAULTS: Values = {
  unit: "Tonnes",
  type: "Covered warehouse",
  occupation: "Owned",
  status: "Proposed",
  covered: "0",
  open: "0",
};

export const EVIDENCE_FIELDS: FormField[] = [
  { key: "type", label: "Evidence type" },
  { key: "reference", label: "Document reference" },
  { key: "authority", label: "Issuing authority", optional: true },
  { key: "issued", label: "Issue date", type: "date", optional: true },
  { key: "expires", label: "Expiry date", type: "date", optional: true },
  {
    key: "applicability",
    label: "Declared applicability",
    options: ["Applicable", "Not applicable — basis declared", "To be confirmed"],
  },
  { key: "filename", label: "Evidence file name", optional: true },
  {
    key: "completion",
    label: "Applicant completion status",
    options: ["Ready", "Pending", "Not applicable"],
  },
];

export const OFFICER_FIELDS: FormField[][] = [
  [
    { key: "name", label: "Full name" },
    { key: "email", label: "Work email", type: "email" },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "jobTitle", label: "Job title" },
    { key: "employer", label: "Employer or authorized verification organization" },
    { key: "personnel", label: "Personnel reference" },
  ],
  [
    {
      key: "roleAcknowledged",
      label: "I acknowledge my assigned role and decision authority",
      type: "checkbox",
    },
  ],
  [
    {
      key: "scopeAcknowledged",
      label: "I accept the assigned verification scope",
      type: "checkbox",
    },
  ],
  [
    { key: "qualifications", label: "Professional qualifications", type: "textarea" },
    { key: "experience", label: "Warehousing or compliance experience", type: "textarea" },
    { key: "training", label: "Training records", type: "textarea" },
    { key: "methodology", label: "Verification methodology familiarity", type: "textarea" },
    { key: "knowledge", label: "Regulatory knowledge areas", type: "textarea" },
    { key: "conflicts", label: "Conflict-of-interest declaration", type: "textarea" },
  ],
  [
    { key: "evidenceBased", label: "Evidence-based review", type: "checkbox" },
    { key: "sourceVerification", label: "Independent source verification", type: "checkbox" },
    { key: "conflictManagement", label: "Conflict-of-interest management", type: "checkbox" },
    { key: "confidentiality", label: "Confidentiality", type: "checkbox" },
    { key: "documentHandling", label: "Document handling", type: "checkbox" },
    { key: "authorityLimits", label: "Decision authority limits", type: "checkbox" },
    { key: "auditTrail", label: "Audit trail requirements", type: "checkbox" },
    { key: "escalation", label: "Escalation procedures", type: "checkbox" },
  ],
  [
    {
      key: "activate",
      label: "I confirm my declarations and accept activation within my assigned authority",
      type: "checkbox",
    },
  ],
];

/** Labels of required fields that are still empty. */
export function missingFields(fields: FormField[], values: Values): string[] {
  return fields
    .filter((f) =>
      f.optional ? false : f.type === "checkbox" ? values[f.key] !== "yes" : !values[f.key]?.trim(),
    )
    .map((f) => f.label);
}

const ALL_LABELS = new Map(
  [...OPERATOR_FIELDS.flat(), ...OFFICER_FIELDS.flat()].map((f) => [f.key, f.label]),
);

export function labelFor(key: string): string {
  return ALL_LABELS.get(key) ?? FACILITY_FIELDS.find((f) => f.key === key)?.label ?? key;
}

/** Example answers so a step can be tried quickly. Fictional by design. */
export const EXAMPLE_VALUES: Values = {
  company: "Northern Mineral Storage Ltd",
  cac: "RC-2026-100",
  tin: "TIN-2026-100",
  address: "12 Wharf Road, Apapa",
  state: "Lagos",
  lga: "Apapa",
  established: "2020",
  organizationType: "Commercial Warehouse Company",
  description: "Mineral storage and custody services",
  jobTitle: "Warehouse Administrator",
  relationship: "Authorized director",
  primaryService: "Bulk mineral storage",
  minerals: "Barite, Tin ore",
  storageTypes: "Covered bulk and bagged storage",
  customers: "Licensed mineral businesses",
  geography: "Lagos and northern Nigeria",
  duration: "30–90 days",
  ownership: "Owned",
  schedule: "Monday–Saturday, 08:00–18:00",
  zones: "Bays A1–A4",
  segregation: "Separate labelled bays per mineral",
  loading: "Forklift and loading apron",
  weighbridge: "On-site",
  equipment: "Forklifts and calibrated scales",
  security: "24-hour guards and CCTV",
  access: "Visitor register and controlled gates",
  fire: "Extinguishers and evacuation drills",
  environment: "Dust suppression and contained drainage",
  maintenance: "Monthly equipment inspections",
  inventory: "Batch identification and daily reconciliation",
  corporateDeclaration: "CAC reference supplied for manual examination",
  occupation: "Owned premises; title reference supplied",
  authorizations: "Applicability to be assessed for declared location and services",
  hse: "Documented HSE plan and fire response procedures",
  environmentDeclaration: "Dust and drainage controls declared",
  securityDeclaration: "Guarding, access registers and CCTV retention",
  insurance: "Custody cover declaration; insurer not verified",
  custody: "Segregated stock and controlled release procedures",
  employer: "Beldium Inc.",
  qualifications: "Compliance qualification declaration",
  experience: "Five years declared warehousing review experience",
  training: "Evidence examination training",
  methodology: "Manual source checks and documented findings",
  knowledge: "Corporate, facility and safety evidence",
  conflicts: "No conflict declared",
};

// ---------------------------------------------------------------------------
// Rules
// ---------------------------------------------------------------------------

export function emptyApplication(owner: string, orgRef: string): Application {
  return {
    id: rid("BWC-APP"),
    owner,
    orgRef,
    step: 0,
    values: {},
    facilities: [],
    evidence: [],
    status: "Draft",
    submittedAt: "",
    seniorRequired: false,
  };
}

/**
 * Make sure every organization category, and every facility category for each
 * facility, has an evidence line to declare against.
 */
export function withEvidenceLines(app: Application): Application {
  const evidence = [...app.evidence];
  const scopes = [
    { id: "", categories: ORGANIZATION_CATEGORIES },
    ...app.facilities.map((f) => ({ id: f.id, categories: FACILITY_CATEGORIES })),
  ];
  for (const scope of scopes) {
    for (const category of scope.categories) {
      if (!evidence.some((e) => e.category === category && e.facilityId === scope.id)) {
        evidence.push({
          id: rid("BWC-EV"),
          facilityId: scope.id,
          category,
          type: category,
          reference: "",
          authority: "",
          issued: "",
          expires: "",
          applicability: "Applicable",
          filename: "",
          completion: "Pending",
          version: 1,
          timestamp: now(),
        });
      }
    }
  }
  return { ...app, evidence };
}

/** Evidence lines not replaced by a newer version. */
export function currentEvidence(app: Application): Evidence[] {
  return app.evidence.filter((e) => !app.evidence.some((n) => n.previousId === e.id));
}

export function evidenceNotReady(e: Evidence): boolean {
  return !e.reference.trim() || e.completion === "Pending" || e.applicability === "To be confirmed";
}

/** What still blocks one step of the operator application. */
export function stepGaps(app: Application, step: number, editingFacility = false): string[] {
  if (step === FACILITIES_STEP) {
    const gaps = app.facilities.length ? [] : ["Add at least one warehouse facility"];
    if (editingFacility) gaps.push("Save the facility being edited before continuing");
    return gaps;
  }
  if (step === EVIDENCE_STEP) {
    return app.evidence
      .filter(evidenceNotReady)
      .map((e) => `${e.category}: document reference or non-applicability basis and readiness`);
  }
  return missingFields(OPERATOR_FIELDS[step] ?? [], app.values);
}

/** Everything that blocks submission, in step order. */
export function submissionGaps(app: Application): string[] {
  const gaps = OPERATOR_STEPS.flatMap((_, i) => stepGaps(app, i));
  if (
    app.facilities.some(
      (f) => missingFields(FACILITY_FIELDS, f.values).length || Number(f.values["capacity"]) <= 0,
    )
  )
    gaps.push("Each facility requires complete declarations and positive capacity");
  return gaps;
}

export function canReview(reviewer: Reviewer | null, category: string): boolean {
  return Boolean(reviewer?.onboarded && reviewer.scope.includes(category));
}

export function assertReview(reviewer: Reviewer | null, category: string) {
  if (!canReview(reviewer, category))
    throw new Error("Review is outside your assigned verification authority.");
}

/** The latest final decision for the organization ("") or one facility. */
export function decisionFor(
  decisions: DecisionRecord[],
  applicationId: string,
  facilityId: string,
): DecisionRecord | undefined {
  return decisions
    .filter((d) => d.applicationId === applicationId && d.facilityId === facilityId)
    .filter((d) => !d.recommendation)
    .at(-1);
}

export function latestVerification(
  verifications: Verification[],
  applicationId: string,
  evidenceId: string,
): Verification | undefined {
  return verifications
    .filter((v) => v.applicationId === applicationId && v.evidenceId === evidenceId)
    .at(-1);
}

/**
 * Check a decision against the evidence and the reviewer's authority. Returns
 * whether it is a recommendation for senior review and which evidence it rests on.
 */
export function validateDecision(input: {
  reviewer: Reviewer | null;
  app: Application;
  facilityId: string;
  verifications: Verification[];
  decision: Decision;
  findings: string;
  conditions: string;
  restriction: string;
}): { recommendation: boolean; evidenceIds: string[] } {
  const { reviewer, app, facilityId, verifications, decision } = input;
  const required = facilityId ? FACILITY_CATEGORIES : ORGANIZATION_CATEGORIES;
  required.forEach((c) => assertReview(reviewer, c));
  if (facilityId && !app.facilities.some((f) => f.id === facilityId))
    throw new Error("Unknown facility.");
  if (input.findings.trim().length < 12) throw new Error("Supporting findings are required.");
  if (decision === "Conditionally Eligible" && !input.conditions.trim())
    throw new Error("Specify the applicable conditions.");
  if (decision === "Restricted" && !input.restriction.trim())
    throw new Error("Specify the restriction scope and reason.");
  const applicable = currentEvidence(app).filter(
    (e) => e.facilityId === facilityId && required.includes(e.category),
  );
  if (!required.every((c) => applicable.some((e) => e.category === c)))
    throw new Error(
      "Every applicable requirement needs an evidence or not-applicable declaration.",
    );
  const basisRecorded = applicable.every((e) => {
    const record = latestVerification(verifications, app.id, e.id);
    return record && record.source.trim() && record.method.trim() && record.findings.trim();
  });
  if (!basisRecorded)
    throw new Error("Record the verification basis for every current requirement before deciding.");
  if (
    decision === "Verified" &&
    !applicable.every((e) => latestVerification(verifications, app.id, e.id)?.result === "Verified")
  )
    throw new Error("Verified requires all current requirements to pass examination.");
  const recommendation = Boolean(
    reviewer?.seniorRequired ||
    (app.seniorRequired && !SENIOR_ROLES.includes(reviewer?.role ?? "")),
  );
  return { recommendation, evidenceIds: applicable.map((e) => e.id) };
}

export function facilityName(app: Application, facilityId: string): string {
  if (!facilityId) return "Organization";
  return app.facilities.find((f) => f.id === facilityId)?.values["name"] ?? facilityId;
}
