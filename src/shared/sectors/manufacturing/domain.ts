// Manufacturing compliance rules, ported from the Manufacturing Compliance Hub
// v3 prototype (dist/data.js and dist/app.js). Pure data and functions, no
// React, so the back end can match them rule for rule (back end list for Leke,
// items 92 onward). The Manufacturing Hub itself (the manufacturers' own site)
// comes later; until then applications arrive here as practice records.

export const ROLES = [
  "Head of Manufacturing Compliance",
  "Application Intake Officer",
  "Corporate Verification Officer",
  "Beneficial Ownership Analyst",
  "Regulatory Compliance Officer",
  "Industrial Facility Inspector",
  "Industrial Equipment Assessor",
  "Manufacturing Engineering Assessor",
  "Chemical Process Assessor",
  "Materials and Metallurgical Assessor",
  "Electrical and Mechanical Engineering Assessor",
  "Production Capacity Analyst",
  "Industrial Quality Assessor",
  "Environmental Compliance Specialist",
  "Occupational Health and Safety Specialist",
  "Responsible Sourcing Specialist",
  "Professional Competency Verification Officer",
  "Financial Readiness Liaison",
  "Insurance Readiness Liaison",
  "Legal Counsel",
  "Risk and Governance Officer",
  "Senior Manufacturing Compliance Approver",
  "Continuous Monitoring Officer",
  "Appeals and Reconsideration Officer",
  "Data Protection Officer",
  "Internal Auditor",
  "System Administrator",
] as const;
export type Role = (typeof ROLES)[number];

/** Named roles the rules refer to. */
export const HEAD: Role = ROLES[0];
export const INTAKE: Role = ROLES[1];
export const FACILITY_INSPECTOR: Role = ROLES[5];
export const CAPACITY_ANALYST: Role = ROLES[11];
export const COMPETENCY_OFFICER: Role = ROLES[16];
export const APPROVER: Role = ROLES[21];
export const MONITORING_OFFICER: Role = ROLES[22];
export const APPEALS_OFFICER: Role = ROLES[23];
export const AUDITOR: Role = ROLES[25];

/** Roles that read but never record an assessment outcome (app.js changeRecord). */
export const NO_WRITE_ROLES: readonly Role[] = [
  ROLES[24],
  ROLES[25],
  ROLES[26],
  ROLES[17],
  ROLES[18],
];

// ---------------------------------------------------------------------------
// Workspace sections and their tabs (data.js NAV, plus the professional
// access tabs access.js adds to Settings).

export const SECTIONS = {
  Applications: [
    "All applications",
    "New submissions",
    "Intake review",
    "Incomplete applications",
    "Assigned applications",
    "Additional information requests",
    "Assessment pending",
    "Approval pending",
    "Completed applications",
    "Withdrawn applications",
  ],
  Assessments: [
    "Corporate verification",
    "Ownership and governance",
    "Regulatory compliance",
    "Facility verification",
    "Equipment verification",
    "Production line assessment",
    "Technical manufacturing assessment",
    "Material compatibility assessment",
    "Production capacity assessment",
    "Quality management assessment",
    "Environmental assessment",
    "Occupational safety assessment",
    "Responsible sourcing assessment",
    "Professional competency assessment",
    "Commercial readiness",
    "Consolidated assessment dossiers",
    "Independent approvals",
  ],
  Institutions: [
    "Institutional register",
    "Manufacturing facility register",
    "Equipment register",
    "Production line register",
    "Manufacturing capability register",
    "Manufacturing capacity register",
    "Professional personnel register",
    "Approved institutions",
    "Conditionally approved institutions",
    "Restricted institutions",
    "Manufacturing Eligibility Records",
    "Historical eligibility decisions",
  ],
  Monitoring: [
    "Institutional monitoring",
    "Regulatory monitoring",
    "Facility monitoring",
    "Equipment monitoring",
    "Production capacity monitoring",
    "Technical capability monitoring",
    "Quality monitoring",
    "Environmental monitoring",
    "Occupational safety monitoring",
    "Professional competency monitoring",
    "Expiring documentation",
    "Corrective actions",
    "Reassessment",
    "Restrictions and suspensions",
    "Appeals and reinstatement",
  ],
  Settings: [
    "Personal profile",
    "Professional qualifications",
    "Institutional appointments",
    "Professional eligibility",
    "Supporting evidence",
    "Assigned assessments",
    "Delegated authority",
    "Institutional departments",
    "Personnel management",
    "Professional roles",
    "Assessment methodologies",
    "Regulatory requirement libraries",
    "Evidence requirement libraries",
    "Risk classifications",
    "Approval workflows",
    "Notifications",
    "Security",
    "Integration management",
    "Audit records",
  ],
} as const;
export type Section = keyof typeof SECTIONS | "Overview" | "Access";

/** The 15 specialist assessment areas (data.js areas). */
export const AREAS = SECTIONS.Assessments.slice(0, 15);

/** Which assessment areas each role works in (access.js roleAreas). */
export const ROLE_AREAS: Partial<Record<Role, readonly string[]>> = {
  [ROLES[2]]: ["Corporate verification"],
  [ROLES[3]]: ["Ownership and governance"],
  [ROLES[4]]: ["Regulatory compliance"],
  [ROLES[5]]: ["Facility verification"],
  [ROLES[6]]: ["Equipment verification"],
  [ROLES[7]]: ["Production line assessment", "Technical manufacturing assessment"],
  [ROLES[8]]: ["Technical manufacturing assessment"],
  [ROLES[9]]: ["Material compatibility assessment"],
  [ROLES[10]]: ["Equipment verification", "Production line assessment"],
  [ROLES[11]]: ["Production capacity assessment"],
  [ROLES[12]]: ["Quality management assessment"],
  [ROLES[13]]: ["Environmental assessment"],
  [ROLES[14]]: ["Occupational safety assessment"],
  [ROLES[15]]: ["Responsible sourcing assessment"],
  [ROLES[16]]: ["Professional competency assessment"],
  [ROLES[17]]: ["Commercial readiness"],
  [ROLES[18]]: ["Commercial readiness"],
  [ROLES[19]]: ["Regulatory compliance"],
  [ROLES[20]]: ["Consolidated assessment dossiers"],
  [ROLES[21]]: ["Independent approvals"],
};

// ---------------------------------------------------------------------------
// Records

export type RegisterKey =
  | "applications"
  | "assessments"
  | "facilities"
  | "equipment"
  | "lines"
  | "capabilities"
  | "personnel"
  | "evidence"
  | "monitoring"
  | "corrective"
  | "decisions"
  | "requests"
  | "appeals"
  | "audit"
  | "events";

/** One register row. The prototype keeps every register in this one shape. */
export type Rec = {
  id: string;
  name: string;
  status: string;
  scope?: string;
  location?: string;
  type?: string;
  risk?: string;
  owner?: string;
  date?: string;
  detail?: string;
  requirement?: string;
  finding?: string;
  evidence?: string;
  version?: number;
  issuer?: string;
  issued?: string;
  expiry?: string;
  due?: string;
  actor?: string;
};

export type Capacity = {
  installed: number;
  demonstrated: number;
  effective: number;
  shared: number;
  committed: number;
  reserved: number;
  output: number;
};

export const CAPACITY_LABELS: Record<keyof Capacity, string> = {
  installed: "Declared installed input (MT/month)",
  demonstrated: "Demonstrated input (MT/month)",
  effective: "Independent effective input (MT/month)",
  shared: "Shared equipment maximum (MT/month)",
  committed: "Existing commitments (MT/month)",
  reserved: "Temporary reservations (MT/month)",
  output: "Assessed output capacity (MT/month)",
};

export type Notification = { name: string; detail: string; read: boolean };

export type DeskDb = Record<RegisterKey, Rec[]> & {
  capacity: Capacity;
  notifications: Notification[];
  config: Record<string, string>;
};

/** The workflow outcomes each register offers (app.js detail opts). */
export const OUTCOMES: Partial<Record<RegisterKey, readonly string[]>> = {
  applications: [
    "Intake review",
    "Accepted",
    "Assessment assigned",
    "Assessment in progress",
    "Additional information required",
    "Awaiting independent approval",
    "Withdrawn",
  ],
  assessments: ["Under review", "Verified", "Additional information required", "Restricted"],
  evidence: [
    "Under review",
    "Authenticated",
    "Independently corroborated",
    "Additional information required",
    "Rejected",
    "Expired",
    "Superseded",
  ],
  facilities: ["Under review", "Verified", "Restricted"],
  equipment: ["Under review", "Verified", "Restricted"],
  lines: ["Under review", "Verified", "Restricted"],
  capabilities: ["Under review", "Verified", "Restricted"],
  personnel: ["Under review", "Verified", "Restricted"],
  monitoring: ["Under review", "Restricted", "Scheduled", "Reassessment required"],
  corrective: ["Open", "Remediation submitted", "Under review", "Closed"],
  appeals: ["Under review", "Deferred", "Referred for reassessment"],
  requests: ["Submitted", "Under review", "Responded"],
};

/** The outcomes only the Senior Approver can give (back end list v1.2, item 105). */
export const DECISION_OUTCOMES = [
  "Approved",
  "Conditionally approved",
  "Restricted",
  "Deferred",
  "Declined",
] as const;

export type DecisionOutcome = (typeof DECISION_OUTCOMES)[number];

/** The outcomes that let an institution take part, so they wait for every check. */
const APPROVING_OUTCOMES: readonly string[] = ["Approved", "Conditionally approved"];

export const isApproval = (outcome: string) => APPROVING_OUTCOMES.includes(outcome);

/** Which application statuses each Applications tab lists (app.js page). */
export const APPLICATION_TAB_STATUSES: Record<string, readonly string[]> = {
  "New submissions": ["Submitted"],
  "Intake review": ["Intake review", "Submitted"],
  "Incomplete applications": ["Incomplete", "Additional information required"],
  "Assigned applications": ["Assessment assigned", "Assessment in progress"],
  "Additional information requests": ["Additional information required"],
  "Assessment pending": ["Assessment in progress", "Assessment assigned"],
  "Approval pending": ["Awaiting independent approval"],
  "Completed applications": [
    "Approved",
    "Conditionally approved",
    "Restricted",
    "Deferred",
    "Declined",
  ],
  "Withdrawn applications": ["Withdrawn"],
};

/** Which register an Institutions tab reads. */
export const INSTITUTION_TAB_REGISTER: Record<string, RegisterKey> = {
  "Manufacturing facility register": "facilities",
  "Equipment register": "equipment",
  "Production line register": "lines",
  "Manufacturing capability register": "capabilities",
  "Professional personnel register": "personnel",
};

// ---------------------------------------------------------------------------
// Capacity (README: availability = max(0, min(effective, shared) - committed - reserved))

export function effectiveInput(c: Capacity): number {
  return Math.min(c.effective, c.shared);
}

export function availableInput(c: Capacity): number {
  return Math.max(0, effectiveInput(c) - c.committed - c.reserved);
}

/** Why a capacity reassessment is refused, or null when it may be saved. */
export function capacityRefusal(role: Role, n: Capacity): string | null {
  if (role !== CAPACITY_ANALYST && role !== HEAD) return "Capacity analyst authority required.";
  if (Object.values(n).some((v) => !Number.isFinite(v) || v < 0))
    return "Every capacity figure must be a number of zero or more.";
  if (
    n.effective > n.installed ||
    n.effective > n.demonstrated ||
    n.effective > n.shared ||
    n.committed + n.reserved > n.effective
  )
    return "Capacity cannot exceed evidence or shared constraints; commitments cannot exceed effective capacity.";
  return null;
}

// ---------------------------------------------------------------------------
// Transaction readiness (app.js validateTx)

export const TX_FACILITIES = [
  { id: "FAC-001", label: "North facility (lines A1 and A2)" },
  { id: "FAC-002", label: "East facility (restricted)" },
] as const;
export const TX_MATERIALS = ["Verified lithium concentrate", "Unspecified mixed material"] as const;
export const TX_AUTHORITIES = [
  "Verified commercial representative",
  "Engineer: production recording only",
] as const;

export type TxInput = {
  facility: string;
  material: string;
  quantity: number;
  authority: string;
  quality: boolean;
  finance: boolean;
  insurance: boolean;
};

/** Every gate a simulated transaction fails. Empty means ready. */
export function readinessFaults(db: DeskDb, tx: TxInput): string[] {
  const faults: string[] = [];
  // Newest first: a later refusal replaces an earlier approval.
  if (!isApproval(db.decisions[0]?.status ?? ""))
    faults.push("No active manufacturing eligibility record");
  const facility = db.facilities.find((f) => f.id === tx.facility);
  if (tx.facility !== "FAC-001" || facility?.status !== "Verified")
    faults.push("Facility or line is restricted");
  if (tx.material !== "Verified lithium concentrate") faults.push("Input material is incompatible");
  if (!(tx.quantity > 0) || tx.quantity > availableInput(db.capacity))
    faults.push("Requested capacity exceeds availability");
  if (tx.authority !== "Verified commercial representative")
    faults.push("Professional lacks commercial authority");
  if (!tx.quality) faults.push("Independent quality evidence outstanding");
  if (!tx.finance) faults.push("Independent finance evidence outstanding");
  if (!tx.insurance) faults.push("Independent insurance evidence outstanding");
  return faults;
}

// ---------------------------------------------------------------------------
// Eligibility decision (app.js decision and issueDecision, changed by back end
// list v1.2, item 105: Approved is new, and a refusal no longer waits)

/**
 * Why this eligibility decision cannot be issued yet, or null. Approved and
 * Conditionally approved wait for every check. Restricted, Deferred and
 * Declined can be given at any point.
 */
export function decisionRefusal(db: DeskDb, role: Role, outcome: string): string | null {
  if (role !== APPROVER)
    return "Only the Senior Manufacturing Compliance Approver issues an eligibility decision.";
  if (!(DECISION_OUTCOMES as readonly string[]).includes(outcome)) return "Choose an outcome.";
  if (!isApproval(outcome)) return null;
  if (db.assessments.some((a) => a.status === "Under review"))
    return `${outcome} has to wait: some specialist assessments are still under review.`;
  const firstFacility = db.facilities[0];
  const mandatory = db.assessments.filter((a) =>
    ["Corporate verification", "Ownership and governance", "Regulatory compliance"].includes(
      a.name,
    ),
  );
  if (firstFacility?.status !== "Verified" || mandatory.some((a) => a.status !== "Verified"))
    return `${outcome} has to wait: corporate verification, ownership and governance, regulatory compliance and the facility must all be verified.`;
  return null;
}

export const DOSSIER = {
  application: "MCA-2026-0001",
  institution: "Aster Lithium Chemicals Ltd",
  approvedScope: "North facility · lines A1 and A2",
  restrictedScope: "East facility / line B",
  conditionalScope: "FAC-001 / A1, A2 only",
} as const;

// ---------------------------------------------------------------------------
// Recording an outcome on a register row (app.js changeRecord)

export function outcomeRefusal(
  role: Role,
  key: RegisterKey,
  record: Rec,
  outcome: string,
): string | null {
  if (NO_WRITE_ROLES.includes(role)) return "Your role does not have assessment write authority.";
  if (key === "assessments" && role !== record.owner && role !== HEAD)
    return "This assessment requires the assigned specialist role.";
  if (key === "applications" && role !== HEAD && role !== INTAKE)
    return "Intake authority required.";
  if (
    key === "corrective" &&
    outcome === "Closed" &&
    (record.status !== "Under review" || role !== MONITORING_OFFICER)
  )
    return "Independent monitoring officer review required before closure.";
  if (
    (key === "facilities" || key === "lines" || key === "equipment") &&
    record.status === "Restricted" &&
    outcome === "Verified"
  )
    return "Restricted scope requires separate independent reassessment and reinstatement.";
  return null;
}

// ---------------------------------------------------------------------------
// Seed data, fictional, from data.js and access.js

const SUBJECT = DOSSIER.institution;

const FINDINGS: [string, string][] = [
  [
    "Corporate registration, representative mandate, legal identity",
    "Identity and representative mandate independently corroborated.",
  ],
  [
    "Shareholding register, beneficial ownership declaration, board mandate",
    "Ownership and governance independently corroborated.",
  ],
  [
    "Jurisdiction-specific operating permits, scope and validity",
    "North plant permit within scope; East plant documentation incomplete.",
  ],
  [
    "Facility ownership, utilities, inspection report, infrastructure",
    "North plant inspected; East plant restricted pending evidence.",
  ],
  [
    "Serial identities, condition, calibration, maintenance",
    "Shared processing equipment verified; East equipment under review.",
  ],
  [
    "Equipment dependencies, utilities, personnel, line suitability",
    "North line A verified. East line B restricted for safety deficiency.",
  ],
  [
    "Process classification, engineering evidence, capability limits",
    "Lithium material conversion capability assessed; no industrial instructions included.",
  ],
  [
    "Approved input classification, output specification, quality evidence",
    "Compatible lithium concentrate classification; unspecified mixed feed rejected.",
  ],
  [
    "Installed capacity, demonstrated capacity, effective capacity, constraints",
    "Effective input 10,000 MT/month; shared equipment cap 10,000 MT/month.",
  ],
  [
    "Quality system evidence, lab arrangements, release authority",
    "Independent release authority reserved to verified quality officer.",
  ],
  [
    "Environmental permits, emissions, waste and resource records",
    "East plant remediation and permit renewal required.",
  ],
  [
    "Safety inspection, training, emergency preparedness",
    "Critical safety deficiency on East line B; affected line restricted.",
  ],
  [
    "Supplier due diligence, provenance, chain of custody",
    "Traceability records reviewed; risk-based due diligence remains ongoing.",
  ],
  [
    "Identity, qualification, appointment, technical scope",
    "Engineer can record production only; no quality release or commercial acceptance.",
  ],
  [
    "Financial and insurance referrals, transaction readiness",
    "Manufacturing eligibility does not confer mineral purchasing eligibility.",
  ],
];

const AREA_OWNER = [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17];
const pad = (n: number) => String(n).padStart(3, "0");

export function seedDesk(): DeskDb {
  const facilities: Rec[] = [
    {
      id: "FAC-001",
      name: "Aster North Manufacturing Plant",
      location: "North Industrial Zone, Nigeria",
      scope: "Lithium material conversion",
      status: "Verified",
      risk: "Low risk",
      detail: "Facility inspection completed. Approved line A only.",
      version: 1,
    },
    {
      id: "FAC-002",
      name: "Aster East Manufacturing Plant",
      location: "East Industrial Zone, Nigeria",
      scope: "Lithium conversion line B",
      status: "Restricted",
      risk: "High risk",
      detail: "Critical safety deficiency; independent remediation and reassessment required.",
      version: 1,
    },
  ];
  const assessments: Rec[] = AREAS.map((name, i) => ({
    id: `MAS-${pad(i + 1)}`,
    name,
    scope: [3, 4, 5, 10, 11].includes(i) ? "North and East facilities" : SUBJECT,
    status: [3, 5, 10, 11].includes(i)
      ? "Restricted"
      : [6, 8, 13, 14].includes(i)
        ? "Under review"
        : "Verified",
    owner: ROLES[AREA_OWNER[i]!]!,
    requirement: FINDINGS[i]![0],
    finding: FINDINGS[i]![1],
    evidence: `EVD-${pad(i + 1)}`,
    version: 1,
  }));
  const evidence: Rec[] = AREAS.map((name, i) => ({
    id: `EVD-${pad(i + 1)}`,
    name: `${name} evidence pack`,
    scope: SUBJECT,
    status: [10, 11].includes(i) ? "Additional information required" : "Independently corroborated",
    detail: FINDINGS[i]![0],
    version: 1,
    issuer: "Fictional independent assessor",
    issued: "2026-12-18",
    expiry: "2027-12-18",
  }));
  // Facility-specific records, so an external inspector assigned to one
  // facility never sees the aggregate two-facility dossier (access.js).
  for (const f of facilities) {
    assessments.push({
      id: `MAS-${f.id}`,
      name: "Facility verification",
      scope: f.name,
      status: f.status,
      owner: FACILITY_INSPECTOR,
      requirement: "Facility-specific inspection, identity and safety evidence",
      finding: f.detail ?? "",
      evidence: `EVD-${f.id}`,
      version: 1,
    });
    evidence.push({
      id: `EVD-${f.id}`,
      name: `Facility inspection evidence · ${f.name}`,
      scope: f.id,
      status: "Submitted",
      detail: "Fictional facility-specific inspection record",
      version: 1,
    });
  }

  return {
    applications: [
      {
        id: "MCA-2026-0001",
        name: SUBJECT,
        location: "North Industrial Zone, Nigeria",
        type: "Lithium chemical manufacturing",
        status: "Assessment in progress",
        risk: "Medium risk",
        date: "28 Dec 2026",
        owner: "Assessment team",
      },
      {
        id: "MCA-2026-0002",
        name: "Cobalt Meridian Materials Ltd",
        location: "West Industrial Zone, Nigeria",
        type: "Materials manufacturing",
        status: "Submitted",
        risk: "Not assessed",
        date: "27 Dec 2026",
        owner: "Unassigned",
      },
      {
        id: "MCA-2026-0003",
        name: "Nova Mineral Products Ltd",
        location: "Central Industrial Zone, Nigeria",
        type: "Industrial materials",
        status: "Additional information required",
        risk: "Medium risk",
        date: "26 Dec 2026",
        owner: "Intake team",
      },
    ],
    assessments,
    facilities,
    equipment: [
      {
        id: "EQ-001",
        name: "Shared processing system",
        scope: "North plant / lines A1 and A2",
        status: "Verified",
        detail: "Combined input constraint: 10,000 MT/month. Do not sum line capacities.",
      },
      {
        id: "EQ-002",
        name: "East processing system",
        scope: "East plant / line B",
        status: "Restricted",
        detail: "Independent safety clearance required.",
      },
    ],
    lines: [
      {
        id: "LINE-A1",
        name: "North line A1",
        scope: "North plant / EQ-001",
        status: "Verified",
        detail: "Shares 10,000 MT monthly input constraint with A2.",
      },
      {
        id: "LINE-A2",
        name: "North line A2",
        scope: "North plant / EQ-001",
        status: "Verified",
        detail: "Shares capacity with A1; no double counting.",
      },
      {
        id: "LINE-B",
        name: "East line B",
        scope: "East plant / EQ-002",
        status: "Restricted",
        detail: "Critical safety deficiency; no new commitments.",
      },
    ],
    capabilities: [
      {
        id: "CAP-001",
        name: "Lithium material conversion",
        scope: "North facility / lines A1, A2",
        status: "Verified",
        detail:
          "Approved input: verified lithium concentrate. Output: lithium chemical product to agreed specification.",
      },
      {
        id: "CAP-002",
        name: "Mixed material conversion",
        scope: "East facility / line B",
        status: "Restricted",
        detail: "Unverified compatibility and facility safety restriction.",
      },
    ],
    personnel: [
      {
        id: "PER-001",
        name: "Amara Fields",
        scope: "Plant manager · North plant",
        status: "Verified",
        detail: "Plant administration only.",
      },
      {
        id: "PER-002",
        name: "Tari Morgan",
        scope: "Manufacturing engineer · North plant",
        status: "Verified",
        detail: "Record production activities only. No quality release or commercial acceptance.",
      },
      {
        id: "PER-003",
        name: "Nia Rivers",
        scope: "Quality officer · North plant",
        status: "Verified",
        detail: "Independent product release within approved scope.",
      },
      {
        id: "PER-004",
        name: "Sam Vale",
        scope: "Procurement officer · East plant",
        status: "Under review",
        detail: "Commercial acceptance not authorised.",
      },
    ],
    evidence,
    monitoring: [
      {
        id: "MON-001",
        name: "East line critical safety deficiency",
        scope: "FAC-002 / LINE-B",
        status: "Restricted",
        risk: "High risk",
        detail: "New activity blocked; unrelated North operations unaffected.",
      },
      {
        id: "MON-002",
        name: "Environmental authorisation renewal",
        scope: "FAC-002",
        status: "Expiring",
        risk: "Medium risk",
        detail: "Renewal evidence required.",
      },
      {
        id: "MON-003",
        name: "Professional appointment expiry",
        scope: "PER-004",
        status: "Under review",
        risk: "Medium risk",
        detail: "Delegated authority not active.",
      },
      {
        id: "MON-004",
        name: "Shared equipment capacity review",
        scope: "EQ-001",
        status: "Scheduled",
        risk: "Low risk",
        detail: "Review constraints before increasing commitments.",
      },
    ],
    corrective: [
      {
        id: "CAR-001",
        name: "East line safety remediation",
        scope: "FAC-002 / LINE-B",
        status: "Open",
        risk: "High risk",
        detail:
          "Submit independent remediation evidence and follow-up inspection. Restriction remains until independently reinstated.",
      },
    ],
    decisions: [],
    requests: [],
    appeals: [],
    audit: [],
    events: [],
    notifications: [
      {
        name: "East line B restriction",
        detail: "Critical safety deficiency requires corrective action.",
        read: false,
      },
      {
        name: "Capacity assessment ready",
        detail: "North facility shared equipment review awaits analyst assessment.",
        read: false,
      },
      {
        name: "New institutional submission",
        detail: "Cobalt Meridian Materials Ltd submitted an application.",
        read: false,
      },
    ],
    capacity: {
      installed: 12000,
      demonstrated: 10500,
      effective: 10000,
      shared: 10000,
      committed: 6000,
      reserved: 1500,
      output: 7800,
    },
    config: {},
  };
}

export const num = (n: number) => n.toLocaleString("en-US");
