// Processing operator registration, verification and operations records that
// the back end does not hold yet. Everything here is practice data kept in
// this browser (see store.ts) and every screen that shows it says so. The
// lists and rules come from the processing prototype and are what the API
// needs to enforce (beldium-sectors/processing-backend-needs.md).

export const OPERATOR_CATEGORIES = [
  "Mineral Crushing Operator",
  "Mineral Screening Operator",
  "Mineral Washing Operator",
  "Mineral Beneficiation Company",
  "Mineral Concentration Plant Operator",
  "Toll Processing Service Provider",
  "Integrated Mining and Processing Company",
  "Industrial Mineral Processing Company",
  "Other Mineral Processing Service Provider",
];

export const PROCESSING_METHODS = [
  "Crushing",
  "Screening",
  "Washing",
  "Sorting",
  "Beneficiation",
  "Gravity separation",
  "Magnetic separation",
  "Flotation",
  "Concentration",
  "Drying",
  "Dewatering",
  "Blending",
  "Other",
];

export const MINERALS = [
  "Lithium (spodumene)",
  "Tin (cassiterite)",
  "Columbite / Tantalite",
  "Gold ore",
  "Barite",
  "Lead / Zinc",
  "Iron ore",
  "Granite aggregate",
  "Kaolin",
  "Gemstones",
];

export const EQUIPMENT_CATEGORIES = [
  "Crushers",
  "Screens",
  "Washers",
  "Conveyors",
  "Feeders",
  "Mills",
  "Separators",
  "Concentrators",
  "Dryers",
  "Pumps",
  "Weighing systems",
  "Material handling equipment",
];

export const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

export const OFFICER_ROLES = [
  "Processing Compliance Reviewer",
  "Senior Compliance Reviewer",
  "Processing Facility Verification Specialist",
  "Environmental and Safety Evidence Reviewer",
  "Compliance Supervisor",
] as const;
export type OfficerRole = (typeof OFFICER_ROLES)[number];

/** Only these reviewer roles may issue a final decision; the rest recommend. */
export const DECISION_AUTHORITY: OfficerRole[] = [
  "Senior Compliance Reviewer",
  "Compliance Supervisor",
];

export const EVIDENCE_GROUPS = [
  "Corporate registration",
  "Processing authorizations",
  "Facility documentation",
  "Equipment and technical capability",
  "Environmental controls",
  "Occupational health and safety",
  "Quality and process controls",
  "Material traceability",
] as const;
export type EvidenceGroup = (typeof EVIDENCE_GROUPS)[number];

export type Requirement = {
  id: string;
  group: EvidenceGroup;
  label: string;
  authority?: string;
  /** Applies only when one of these processing methods is declared. */
  when?: string[];
  /** Evidence is held per facility rather than once for the organisation. */
  perFacility?: boolean;
};

export const REQUIREMENTS: Requirement[] = [
  {
    id: "cac",
    group: "Corporate registration",
    label: "CAC certificate of incorporation",
    authority: "Corporate Affairs Commission",
  },
  {
    id: "tin",
    group: "Corporate registration",
    label: "Tax Identification Number evidence",
    authority: "FIRS",
  },
  {
    id: "rep",
    group: "Corporate registration",
    label: "Authorized representative board resolution",
  },
  {
    id: "mpl",
    group: "Processing authorizations",
    label: "Applicable mineral processing permission",
    authority: "Mining Cadastre Office (where applicable)",
  },
  {
    id: "fop",
    group: "Processing authorizations",
    label: "Facility operating authorization",
    authority: "State authority (where applicable)",
    perFacility: true,
  },
  {
    id: "land",
    group: "Facility documentation",
    label: "Land-use / site occupation document",
    perFacility: true,
  },
  {
    id: "layout",
    group: "Facility documentation",
    label: "Plant layout and process flow diagram",
    perFacility: true,
  },
  {
    id: "equip",
    group: "Equipment and technical capability",
    label: "Equipment register and maintenance records",
    perFacility: true,
  },
  {
    id: "calib",
    group: "Equipment and technical capability",
    label: "Weighing system calibration certificate",
    perFacility: true,
  },
  {
    id: "eia",
    group: "Environmental controls",
    label: "Environmental assessment / approval (where applicable)",
    authority: "Federal Ministry of Environment / NESREA",
  },
  {
    id: "dust",
    group: "Environmental controls",
    label: "Dust and emissions control plan",
    when: ["Crushing", "Screening", "Drying", "Sorting"],
  },
  {
    id: "water",
    group: "Environmental controls",
    label: "Water use and discharge controls",
    when: ["Washing", "Dewatering", "Flotation", "Gravity separation"],
  },
  {
    id: "tail",
    group: "Environmental controls",
    label: "Tailings management plan",
    when: ["Beneficiation", "Flotation", "Concentration", "Gravity separation"],
  },
  {
    id: "reag",
    group: "Environmental controls",
    label: "Reagent storage and spill prevention",
    when: ["Flotation"],
  },
  {
    id: "hse",
    group: "Occupational health and safety",
    label: "HSE policy and hazard identification",
  },
  {
    id: "erp",
    group: "Occupational health and safety",
    label: "Emergency response and fire safety plan",
    perFacility: true,
  },
  {
    id: "guard",
    group: "Occupational health and safety",
    label: "Machine guarding and noise controls",
    when: ["Crushing", "Screening", "Magnetic separation"],
  },
  {
    id: "proc",
    group: "Quality and process controls",
    label: "Process control and sampling procedures",
  },
  { id: "lab", group: "Quality and process controls", label: "Laboratory evidence references" },
  {
    id: "trace",
    group: "Material traceability",
    label: "Feedstock identification and batch traceability procedure",
  },
  {
    id: "recon",
    group: "Material traceability",
    label: "Material reconciliation and dispatch procedure",
  },
];

/** The requirements that apply to the declared processing methods. */
export function applicableRequirements(methods: string[]): Requirement[] {
  return REQUIREMENTS.filter((r) => !r.when || r.when.some((m) => methods.includes(m)));
}

export type OperatorAccount = {
  id: string;
  first: string;
  last: string;
  email: string;
  phone: string;
  company: string;
  categories: string[];
  createdAt: string;
};

export type Facility = {
  ref: string;
  name: string;
  address: string;
  state: string;
  lga: string;
  tenure: string;
  type: string;
  status: string;
  minerals: string[];
  methods: string[];
  capacity: string;
  unit: string;
  hours: string;
  manager: string;
  contact: string;
};

export type Equipment = {
  id: string;
  facility: string;
  category: string;
  name: string;
  manufacturer: string;
  model: string;
  throughput: string;
  unit: string;
  condition: string;
  maintenance: string;
  inspected: boolean;
  calibrated: boolean;
  available: string;
};

export type EvidenceItem = {
  reference: string;
  authority: string;
  issue: string;
  expiry: string;
  facility: string;
  filename: string;
  applicable: "Applicable" | "Not applicable";
  complete: boolean;
  version: number;
  history: { version: number; filename: string; at: string }[];
};

export type Lifecycle =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Information Requested"
  | "Resubmitted"
  | "Verification Completed"
  | "Decision Recorded";

export const DECISIONS = ["Verified", "Conditionally Eligible", "Rejected", "Restricted"] as const;
export type Decision = (typeof DECISIONS)[number];

/** Decisions that open a facility for intake, batches and dispatch. */
export const OPERATING_DECISIONS: Decision[] = ["Verified", "Conditionally Eligible"];

export type DecisionScope = "Organization" | "Facility" | "Activity";

export type DecisionRecord = {
  id: string;
  scope: DecisionScope;
  subject: string;
  decision: Decision | "Recommendation";
  recommended?: Decision;
  officer: string;
  authority: string;
  at: string;
  findings: string;
  conditions: string;
  nextReview: string;
  evidence: string[];
  final: boolean;
};

export type Officer = { role: string; name: string; email: string };

export type Services = {
  primary: string;
  secondary: string[];
  minerals: string[];
  feedstock: string;
  inputForm: string;
  outputForm: string;
  states: string;
  customers: string;
  model: string;
  duration: string;
  capacity: string;
};

export type OperatorApplication = {
  orgRef: string;
  organization: Record<string, string>;
  representative: Record<string, string>;
  officers: Officer[];
  services: Services;
  facilities: Facility[];
  equipment: Equipment[];
  operational: Record<string, string>;
  compliance: Record<string, "Applicable" | "Not applicable" | "">;
  evidence: Record<string, EvidenceItem>;
  declarations: Record<string, boolean>;
  status: Lifecycle;
  reference: string;
  submittedAt: string;
  step: number;
  assignedOfficer: string;
  decisions: DecisionRecord[];
};

export type VerificationOutcome =
  | "Consistent with source"
  | "Discrepancy"
  | "Clarification requested"
  | "Replacement requested"
  | "Escalated"
  | "Technical finding";

export type VerificationRecord = {
  id: string;
  accountId: string;
  appRef: string;
  org: string;
  facility: string;
  requirementId: string;
  requirement: string;
  evidenceRef: string;
  evidenceVersion: number;
  source: string;
  method: string;
  action: string;
  officer: string;
  at: string;
  findings: string;
  outcome: VerificationOutcome;
};

export type InformationRequest = {
  id: string;
  accountId: string;
  appRef: string;
  requirementId: string;
  requirement: string;
  message: string;
  officer: string;
  at: string;
  status: "Open" | "Responded" | "Closed";
  response?: string;
  respondedAt?: string;
  newVersion?: number;
};

export type AuditEvent = {
  id: string;
  at: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  detail: string;
};

export type ReviewerProfile = {
  email: string;
  name: string;
  phone: string;
  title: string;
  employer: string;
  sector: string;
  supervisor: string;
  role: OfficerRole;
  scope: EvidenceGroup[];
  personnelRef: string;
};

export type Invitation = {
  code: string;
  email: string;
  name: string;
  title: string;
  employer: string;
  sector: string;
  supervisor: string;
  role: OfficerRole;
  scope: EvidenceGroup[];
};

export type Personnel = {
  id: string;
  name: string;
  email: string;
  role: string;
  facilities: string[];
  status: "Invited" | "Active";
};

export type Intake = {
  id: string;
  assignment: string;
  facility: string;
  mineral: string;
  source: string;
  quantity: number;
  unit: string;
  basis: "Wet" | "Dry";
  at: string;
  receivedBy: string;
  qualityRef: string;
  weighRef: string;
};

export type Batch = {
  id: string;
  facility: string;
  inputLot: string;
  method: string;
  input: number;
  outputs: number;
  residues: number;
  losses: number;
  unit: string;
  basis: "Wet" | "Dry";
  start: string;
  end: string;
  operator: string;
  conditions: string;
  outputLots: string;
  exceptions: string;
};

export type Output = {
  id: string;
  batch: string;
  product: string;
  quantity: number;
  unit: string;
  qualityRef: string;
  storage: string;
  logisticsRef: string;
  dispatchedAt: string;
  receiver: string;
};

export type PracticeDb = {
  operators: OperatorAccount[];
  applications: Record<string, OperatorApplication>;
  reviewers: ReviewerProfile[];
  /** The reviewer profile the signed-in compliance user acts as. */
  activeReviewer: string;
  verifications: VerificationRecord[];
  requests: InformationRequest[];
  audit: AuditEvent[];
  personnel: Record<string, Personnel[]>;
  intake: Record<string, Intake[]>;
  batches: Record<string, Batch[]>;
  outputs: Record<string, Output[]>;
};

/** Administrator-issued reviewer invitations (practice codes). */
export const INVITATIONS: Invitation[] = [
  {
    code: "BPC-INV-4821",
    email: "chidi.okafor@beldium.demo",
    name: "Chidi Okafor",
    title: "Processing Compliance Reviewer",
    employer: "Beldium Inc.",
    sector: "Processing — South West",
    supervisor: "Halima Bello",
    role: "Processing Compliance Reviewer",
    scope: [
      "Corporate registration",
      "Processing authorizations",
      "Facility documentation",
      "Material traceability",
    ],
  },
  {
    code: "BPC-INV-7305",
    email: "ngozi.eze@beldium.demo",
    name: "Ngozi Eze",
    title: "Environmental Reviewer",
    employer: "Beldium Inc.",
    sector: "Processing — North Central",
    supervisor: "Halima Bello",
    role: "Environmental and Safety Evidence Reviewer",
    scope: ["Environmental controls", "Occupational health and safety"],
  },
];

/** Incoming processing assignments linked to marketplace RFQs (sample records). */
export const SAMPLE_ASSIGNMENTS = [
  {
    id: "BPC-ASG-2026-0071",
    rfq: "MKT-RFQ-3318",
    owner: "Oke-Ogun Miners Cooperative",
    origin: "Iseyin artisanal site (Oyo)",
    mineral: "Tin (cassiterite)",
    quantity: "42 t (wet)",
    quality: "QE-LAB-8841",
    logistics: "LOG-MV-2290",
    status: "Awaiting intake",
  },
  {
    id: "BPC-ASG-2026-0074",
    rfq: "MKT-RFQ-3342",
    owner: "Ekiti Gemstone Traders Ltd",
    origin: "BWH-Ado Ekiti warehouse",
    mineral: "Columbite / Tantalite",
    quantity: "18 t (dry)",
    quality: "QE-LAB-8860",
    logistics: "LOG-MV-2311",
    status: "Awaiting intake",
  },
  {
    id: "BPC-ASG-2026-0080",
    rfq: "MKT-RFQ-3390",
    owner: "Nasarawa Lithium Partners",
    origin: "Endo mine site (Nasarawa)",
    mineral: "Lithium (spodumene)",
    quantity: "60 t (wet)",
    quality: "Pending",
    logistics: "Pending",
    status: "Proposed",
  },
];

export const PERSONNEL_ROLES = [
  "Processing Organization Administrator",
  "Plant Manager",
  "Operations Manager",
  "Process Engineer",
  "Equipment Operator",
  "Production Supervisor",
  "Quality Control Personnel",
  "HSE Officer",
  "Maintenance Officer",
];

export const RESPONSIBLE_OFFICER_TYPES = [
  "Plant Manager",
  "Operations Manager",
  "Technical Manager",
  "Process Engineer",
  "HSE Officer",
  "Quality Control Officer",
  "Maintenance Manager",
  "Internal Compliance Contact",
];

/* ---------- Helpers ---------- */

export const now = () => new Date().toISOString();

export const fmt = (iso: string) =>
  iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—";

export const rid = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

export function emptyApplication(account: OperatorAccount): OperatorApplication {
  return {
    orgRef: rid("BPC-ORG"),
    organization: { company: account.company },
    representative: {
      name: `${account.first} ${account.last}`.trim(),
      email: account.email,
      phone: account.phone,
    },
    officers: [],
    services: {
      primary: "",
      secondary: [],
      minerals: [],
      feedstock: "",
      inputForm: "",
      outputForm: "",
      states: "",
      customers: "",
      model: "",
      duration: "",
      capacity: "",
    },
    facilities: [],
    equipment: [],
    operational: {},
    compliance: {},
    evidence: {},
    declarations: {},
    status: "Draft",
    reference: "",
    submittedAt: "",
    step: 0,
    assignedOfficer: "",
    decisions: [],
  };
}

export function emptyFacility(): Facility {
  return {
    ref: rid("BPC-FAC"),
    name: "",
    address: "",
    state: "",
    lga: "",
    tenure: "",
    type: "",
    status: "",
    minerals: [],
    methods: [],
    capacity: "",
    unit: "tonnes / month",
    hours: "",
    manager: "",
    contact: "",
  };
}

export function emptyEvidence(): EvidenceItem {
  return {
    reference: "",
    authority: "",
    issue: "",
    expiry: "",
    facility: "",
    filename: "",
    applicable: "Applicable",
    complete: false,
    version: 1,
    history: [],
  };
}

/** Every processing method declared anywhere in the application. */
export function allMethods(app: OperatorApplication): string[] {
  return Array.from(
    new Set(
      [
        app.services.primary,
        ...app.services.secondary,
        ...app.facilities.flatMap((f) => f.methods),
      ].filter(Boolean),
    ),
  );
}

/** Latest final decision for a scope and subject, or where it stands without one. */
export function statusFor(app: OperatorApplication, scope: DecisionScope, subject: string): string {
  const records = app.decisions.filter((d) => d.scope === scope && d.subject === subject);
  const final = records.find((d) => d.final);
  if (final) return final.decision;
  if (records.length) return "Recommendation pending senior approval";
  return app.status === "Draft" ? "Not submitted" : "Not yet verified";
}

/** Applicant evidence readiness. This is never verified compliance. */
export function evidenceReadiness(app: OperatorApplication) {
  const required = applicableRequirements(allMethods(app));
  const done = required.filter(
    (r) => app.evidence[r.id]?.complete || app.evidence[r.id]?.applicable === "Not applicable",
  ).length;
  return {
    done,
    total: required.length,
    pct: required.length ? Math.round((done / required.length) * 100) : 0,
  };
}

/** Facilities with a final Verified or Conditionally Eligible decision may record operations. */
export function authorizedFacilities(app: OperatorApplication | undefined): Facility[] {
  if (!app) return [];
  return app.facilities.filter((f) =>
    (OPERATING_DECISIONS as string[]).includes(statusFor(app, "Facility", f.ref)),
  );
}

/** Input − outputs − residues − accounted losses, to three decimals. */
export function reconciliationDifference(
  b: Pick<Batch, "input" | "outputs" | "residues" | "losses">,
) {
  return +(b.input - b.outputs - b.residues - b.losses).toFixed(3);
}
