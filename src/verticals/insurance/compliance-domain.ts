// Insurance Compliance Hub rules, ported from the Insurance Compliance Hub v4
// prototype (dist/app.js). These are the rules the API must enforce once it
// exists (insurance back end list for Leke, items 82 to 91). Until then the
// practice store (store.ts) runs them in the browser.

export const DESK_ROLES = [
  "Head of Insurance Compliance",
  "Institutional Intake Officer",
  "Insurance Regulatory Compliance Officer",
  "Corporate Verification Officer",
  "Insurance Financial Analyst",
  "Actuarial Specialist",
  "Underwriting Competency Assessor",
  "Reinsurance Specialist",
  "Claims Competency Assessor",
  "Insurance Legal Counsel",
  "Professional Verification Officer",
  "Risk and Governance Specialist",
  "Financial Crime Compliance Officer",
  "Data Protection Specialist",
  "Compliance Monitoring Officer",
  "Senior Compliance Approver",
  "Appeals Review Officer",
  "Internal Auditor",
  "System Administrator",
] as const;
export type DeskRole = (typeof DESK_ROLES)[number];

export const CATEGORIES = [
  "Regulatory",
  "Corporate",
  "Financial",
  "Actuarial",
  "Underwriting",
  "Reinsurance",
  "Claims",
  "Professional competency",
  "Legal",
  "Governance",
  "Financial crime",
  "Operational resilience",
] as const;
export type Category = (typeof CATEGORIES)[number];

/** The one desk role that reviews each assessment category. */
export const CATEGORY_ROLE: Record<Category, DeskRole> = {
  Regulatory: "Insurance Regulatory Compliance Officer",
  Corporate: "Corporate Verification Officer",
  Financial: "Insurance Financial Analyst",
  Actuarial: "Actuarial Specialist",
  Underwriting: "Underwriting Competency Assessor",
  Reinsurance: "Reinsurance Specialist",
  Claims: "Claims Competency Assessor",
  "Professional competency": "Professional Verification Officer",
  Legal: "Insurance Legal Counsel",
  Governance: "Risk and Governance Specialist",
  "Financial crime": "Financial Crime Compliance Officer",
  "Operational resilience": "Data Protection Specialist",
};

export const APPLICANT_CLASSIFICATIONS = [
  "General insurance company",
  "Specialist insurance company",
  "Marine insurance company",
  "Mining and industrial insurance company",
  "Trade credit insurer",
  "Export credit insurer",
  "Political risk insurer",
  "Reinsurance company",
  "Insurance broker",
  "Insurance agent",
  "Managing general agent",
  "Insurance pool",
  "Insurance syndicate",
  "Loss adjusting company",
  "Risk surveying company",
  "Actuarial service provider",
  "Claims administration company",
  "Independent insurance professional",
];

export const ACTIVITY_TYPES = [
  "Marine cargo",
  "Goods in transit",
  "Warehouse stock",
  "Industrial property",
  "Trade credit",
  "Insurance placement",
  "Loss adjusting",
  "Risk surveying",
  "Reinsurance",
  "Actuarial services",
  "Claims administration",
];

export const EVIDENCE_BY_SECTION: Record<number, string[]> = {
  20: [
    "Corporate registration",
    "Constitutional documents",
    "Registered business address",
    "Ownership structure",
    "Beneficial ownership information",
    "Authorised representative appointment",
    "Directors and senior management",
    "Tax registration",
    "Regulatory authorisations",
    "Corporate governance framework",
    "Organisational structure",
    "Risk management policies",
    "Relevant financial crime policies",
    "Data protection policies",
    "Business continuity arrangements",
    "Professional competency evidence",
    "Relevant institutional experience",
  ],
  21: [
    "Insurance operating licence",
    "Approved insurance classes",
    "Regulatory standing evidence",
    "Audited financial statements",
    "Capital and solvency information",
    "Technical reserve information",
    "Underwriting policies",
    "Risk appetite statement",
    "Delegated underwriting authority",
    "Insurance product documentation",
    "Reinsurance arrangements",
    "Claims management policies",
    "Claims reserving methodology",
    "Historical claims performance",
    "Actuarial reports where applicable",
    "Investment and liquidity policies",
    "Governance and internal control documentation",
    "Relevant regulatory reporting evidence",
  ],
  22: [
    "Reinsurance authorisation",
    "Permitted reinsurance classes",
    "Audited financial statements",
    "Capital and solvency information",
    "Financial strength assessments where available",
    "Reinsurance underwriting policies",
    "Treaty management procedures",
    "Facultative underwriting procedures",
    "Retrocession arrangements",
    "Risk accumulation controls",
    "Claims recovery procedures",
    "Geographic authority",
    "Counterparty risk policies",
    "Historical claims payment experience",
    "Delegated authority framework",
  ],
  23: [
    "Insurance broking licence",
    "Corporate registration",
    "Professional qualifications",
    "Approved insurance activities",
    "Professional indemnity insurance",
    "Client mandate procedures",
    "Insurer relationship arrangements",
    "Placement procedures",
    "Remuneration and commission disclosure policies",
    "Premium handling authorisation where applicable",
    "Client money controls where applicable",
    "Complaints procedures",
    "Conflict of interest policies",
    "Relevant commercial insurance experience",
    "Financial information required by applicable rules",
  ],
  24: [
    "Agency registration or licence",
    "Insurer appointment documentation",
    "Approved products",
    "Territorial authority",
    "Delegated distribution authority",
    "Professional qualifications",
    "Training records",
    "Applicable professional indemnity protection",
    "Client communication procedures",
    "Premium collection authority where applicable",
    "Remuneration arrangements",
    "Complaints procedures",
  ],
  25: [
    "Applicable regulatory authorisation",
    "Binding authority agreements",
    "Insurer appointment",
    "Approved insurance classes",
    "Delegated underwriting limits",
    "Territorial scope",
    "Pricing authority",
    "Claims authority where applicable",
    "Reporting obligations",
    "Professional indemnity insurance",
    "Audit arrangements",
    "Risk management policies",
    "Termination provisions",
    "Authority expiry dates",
  ],
  26: [
    "Legal constitution",
    "Regulatory recognition or authorisation",
    "Participating insurer register",
    "Lead insurer appointment",
    "Participation agreements",
    "Underwriting authority",
    "Capacity allocation",
    "Risk-sharing arrangements",
    "Claims responsibility framework",
    "Financial reporting arrangements",
    "Governance procedures",
    "Reinsurance arrangements",
    "Relevant contractual liability provisions",
  ],
  27: [
    "Corporate registration",
    "Loss adjusting licence or professional authorisation",
    "Professional qualifications",
    "Relevant technical experience",
    "Professional indemnity insurance",
    "Investigation methodologies",
    "Loss valuation procedures",
    "Claims reporting templates",
    "Conflict of interest procedures",
    "Evidence handling procedures",
    "Data confidentiality policies",
    "Relevant mining, cargo or industrial loss experience",
  ],
  28: [
    "Corporate registration",
    "Professional authorisations where required",
    "Technical qualifications",
    "Engineering or safety competencies",
    "Risk inspection methodologies",
    "Survey reporting procedures",
    "Equipment calibration evidence where relevant",
    "Professional indemnity insurance",
    "Sector experience",
    "Inspection quality assurance",
    "Independence policies",
    "Health and safety procedures",
  ],
  29: [
    "Professional actuarial qualifications",
    "Professional body membership",
    "Practising authorisation where required",
    "Relevant insurance experience",
    "Technical methodologies",
    "Model governance procedures",
    "Professional indemnity insurance",
    "Peer review arrangements",
    "Confidentiality policies",
    "Relevant actuarial work experience",
    "Continuing professional development",
  ],
  30: [
    "Corporate registration",
    "Applicable professional authorisation",
    "Insurer appointment",
    "Claims administration agreement",
    "Delegated claims authority",
    "Claims processing procedures",
    "Data security arrangements",
    "Complaints handling procedures",
    "Professional indemnity insurance",
    "Financial controls",
    "Claims reporting procedures",
    "Audit arrangements",
    "Payment authority where applicable",
  ],
  31: [
    "Identity verification",
    "Professional qualifications",
    "Professional registration",
    "Practising licence where applicable",
    "Relevant employment history",
    "Professional references",
    "Sector experience",
    "Continuing professional development",
    "Professional indemnity insurance where applicable",
    "Conflict of interest declaration",
    "Confidentiality undertaking",
    "Proposed professional activities",
  ],
};

/** Which evidence section applies to a classification (prototype docsFor). */
function evidenceSection(type: string): number {
  if (type.includes("broker")) return 23;
  if (type === "Managing general agent") return 25;
  if (type.includes("agent")) return 24;
  if (type.includes("pool") || type.includes("syndicate")) return 26;
  if (type.includes("adjusting")) return 27;
  if (type.includes("surveying")) return 28;
  if (type.includes("Actuarial")) return 29;
  if (type.includes("Claims administration")) return 30;
  if (type.includes("professional")) return 31;
  if (type.includes("Reinsurance")) return 22;
  return 21;
}

export type EvidenceStatus =
  "Received" | "Verified" | "Missing" | "Incomplete" | "Expired" | "Discrepancy" | "Not applicable";
export const EVIDENCE_STATUSES: EvidenceStatus[] = [
  "Received",
  "Verified",
  "Missing",
  "Incomplete",
  "Expired",
  "Discrepancy",
  "Not applicable",
];

export interface Evidence {
  name: string;
  ref: string;
  status: EvidenceStatus;
  version: number;
  expiry: string;
  note: string;
}

export function evidenceFor(type: string): Evidence[] {
  const names = [
    ...new Set([
      ...(EVIDENCE_BY_SECTION[20] ?? []),
      ...(EVIDENCE_BY_SECTION[evidenceSection(type)] ?? []),
    ]),
  ];
  return names.map((name, i) => ({
    name,
    ref: `EV-${String(i + 1).padStart(3, "0")}`,
    status: "Received",
    version: 1,
    expiry: "2027-12-31",
    note: "Sample evidence. No external verification has run.",
  }));
}

/** Intermediaries and professionals get seven categories, everyone else all twelve. */
export function categoriesFor(type: string): Category[] {
  return /broker|agent|professional|adjusting|surveying|Actuarial|Claims administration/.test(type)
    ? [
        "Regulatory",
        "Corporate",
        "Professional competency",
        "Legal",
        "Governance",
        "Financial crime",
        "Operational resilience",
      ]
    : [...CATEGORIES];
}

export type Finding =
  "Pending" | "Pass" | "Conditional" | "Restricted" | "Fail" | "Additional information required";
export const FINDINGS: Finding[] = [
  "Pending",
  "Pass",
  "Conditional",
  "Restricted",
  "Fail",
  "Additional information required",
];

export interface Assessment {
  name: Category;
  status: Finding;
  score: number;
  note: string;
  reviewer: string;
}

export type Outcome =
  "Approved" | "Conditionally approved" | "Restricted" | "Rejected" | "Suspended";
export const OUTCOMES: Outcome[] = [
  "Approved",
  "Conditionally approved",
  "Restricted",
  "Rejected",
  "Suspended",
];
export const POSITIVE: Outcome[] = ["Approved", "Conditionally approved", "Restricted"];

export interface Decision {
  outcome: Outcome;
  scope: string[];
  reason: string;
  conditions: string;
  date: string;
  reviewer: string;
}

export interface InfoRequest {
  text: string;
  status: "Open" | "Resolved";
  resolution?: string;
}

export interface DeskCase {
  id: string;
  scenario: string;
  name: string;
  type: string;
  scope: string[];
  status: string;
  country: string;
  submitted: string;
  docs: Evidence[];
  assess: Assessment[];
  requests: InfoRequest[];
  history: Decision[];
  assigned: boolean;
  conflict: boolean;
  conflictReason?: string;
  decision: Decision | null;
}

export interface Alert {
  id: string;
  caseId: string;
  type: string;
  title: string;
  risk: "Low" | "Medium" | "High" | "Critical";
  status: "Open" | "Corrective action required" | "Reassessment required" | "Resolved";
  action: string;
}
export const ALERT_TYPES = [
  "Regulatory monitoring",
  "Financial monitoring",
  "Reinsurance monitoring",
  "Professional monitoring",
  "Claims capability monitoring",
];
export const ALERT_STATUSES: Alert["status"][] = [
  "Open",
  "Corrective action required",
  "Reassessment required",
  "Resolved",
];

export interface Appeal {
  id: string;
  caseId: string;
  reason: string;
  status: "Pending" | "Upheld" | "Remanded for reassessment";
  finding: string;
}

export interface AuditEntry {
  time: string;
  actor: string;
  action: string;
  ref: string;
  detail: string;
}

export interface DeskDb {
  role: DeskRole;
  cases: DeskCase[];
  alerts: Alert[];
  appeals: Appeal[];
  audit: AuditEntry[];
}

/** Roles that may raise requests, declare conflicts and resolve requests. */
export const canEdit = (role: DeskRole) =>
  role !== "Internal Auditor" && role !== "System Administrator";

export const canVerifyEvidence = (role: DeskRole) =>
  role === "Insurance Regulatory Compliance Officer" || role === "Corporate Verification Officer";

/**
 * True when every mandatory record is resolved and an independent approver may
 * decide: evidence verified, findings recorded, no conflicts, no open requests.
 */
export function readyForDecision(c: DeskCase): boolean {
  return (
    c.assess.every(
      (a) => ["Pass", "Restricted", "Conditional"].includes(a.status) && !!a.reviewer,
    ) &&
    c.docs.every((d) => d.status === "Verified" || d.status === "Not applicable") &&
    !c.conflict &&
    !c.requests.some((r) => r.status === "Open")
  );
}

/** Why a decision is refused, or null when it may be issued (prototype decision-save). */
export function decisionRefusal(
  role: DeskRole,
  c: DeskCase,
  outcome: Outcome,
  scope: string[],
  reason: string,
  conditions: string,
): string | null {
  if (role !== "Senior Compliance Approver")
    return "Only a Senior Compliance Approver can issue a decision.";
  if (!reason.trim()) return "Give the reason for the decision.";
  const positive = POSITIVE.includes(outcome);
  if (positive && !readyForDecision(c))
    return "Mandatory evidence, findings, conflicts or information requests are still open.";
  if (positive && !scope.length) return "Select at least one approved activity.";
  if (outcome === "Approved" && c.assess.some((a) => a.status !== "Pass"))
    return "Full approval needs every assessment at Pass. Use conditional or restricted approval.";
  if ((outcome === "Restricted" || outcome === "Conditionally approved") && !conditions.trim())
    return "Write the conditions or restrictions.";
  return null;
}

/** The Insurance Eligibility Record shared with the Insurance Hub. */
export function eligibilityRecord(c: DeskCase) {
  const d = c.decision!;
  return {
    record_id: `IER-INS-${c.id.slice(-4)}`,
    institution_id: `BLD-INS-${c.id.slice(-4)}`,
    application_ref: c.id,
    institution: c.name,
    classification: c.type,
    jurisdiction: c.country,
    status: d.outcome,
    approved_scope: d.scope,
    restrictions: c.scope.filter((s) => !d.scope.includes(s)),
    conditions: d.conditions,
    decision_time: d.date,
    approver: d.reviewer,
    rule_version: "NG-DRAFT-1",
    new_business_allowed: POSITIVE.includes(d.outcome) && d.scope.length > 0,
    existing_policy_servicing: "Preserved",
    practice_data: true,
  };
}

const SCENARIOS: [string, string, string, string[], string][] = [
  [
    "A",
    "Atlas Shield Insurance",
    "General insurance company",
    ["Marine cargo", "Goods in transit", "Warehouse stock", "Industrial property"],
    "Submitted",
  ],
  [
    "B",
    "Meridian Risk Insurance",
    "Specialist insurance company",
    ["Marine cargo", "Trade credit"],
    "Assessment in progress",
  ],
  [
    "C",
    "Frontier Industrial Assurance",
    "Mining and industrial insurance company",
    ["Industrial property"],
    "Assessment in progress",
  ],
  [
    "D",
    "Harbour Bridge Brokers",
    "Insurance broker",
    ["Insurance placement"],
    "Final decision pending",
  ],
  [
    "E",
    "Nexus Marine Adjusters",
    "Independent insurance professional",
    ["Loss adjusting"],
    "Final decision pending",
  ],
  [
    "F",
    "Summit Mutual Assurance",
    "General insurance company",
    ["Marine cargo", "Warehouse stock"],
    "Approved",
  ],
  ["G", "Crownline Marine Insurance", "Marine insurance company", ["Marine cargo"], "Restricted"],
  ["H", "Anchorfield Insurance", "General insurance company", ["Goods in transit"], "Approved"],
  [
    "I",
    "Cobalt Coast Insurance",
    "Specialist insurance company",
    ["Marine cargo", "Trade credit"],
    "Legal review",
  ],
  ["J", "Bluehaven Risk Brokers", "Insurance broker", ["Insurance placement"], "Rejected"],
];

export function makeCase(
  [scenario, name, type, scope, status]: [string, string, string, string[], string],
  i: number,
): DeskCase {
  const docs = evidenceFor(type);
  const assess: Assessment[] = categoriesFor(type).map((n) => ({
    name: n,
    status: "Pending",
    score: 0,
    note: "",
    reviewer: "",
  }));
  if (i > 0) {
    docs.forEach((d) => (d.status = "Verified"));
    if (i >= 3 && i !== 8)
      assess.forEach((a) =>
        Object.assign(a, {
          status: "Pass",
          score: 85,
          note: "Sample evidence reviewed.",
          reviewer: CATEGORY_ROLE[a.name],
        }),
      );
    const find = (n: Category) => assess.find((a) => a.name === n)!;
    if (i === 1) {
      find("Underwriting").status = "Restricted";
      find("Underwriting").note = "Trade credit competency not demonstrated.";
    }
    if (i === 2) {
      find("Reinsurance").status = "Conditional";
      find("Reinsurance").note = "More capacity evidence needed.";
    }
    if (i === 8) {
      docs[0]!.status = "Discrepancy";
      find("Regulatory").status = "Fail";
      find("Regulatory").note = "Proposed class authority conflicts with the evidence.";
    }
  }
  const decided = ["Approved", "Restricted", "Rejected"].includes(status);
  return {
    id: `BIC-APP-2026-${String(i + 1).padStart(4, "0")}`,
    scenario,
    name,
    type,
    scope,
    status,
    country: "Nigeria",
    submitted: `2026-12-${String(10 + i).padStart(2, "0")}`,
    docs,
    assess,
    requests: [],
    history: [],
    assigned: i > 0,
    conflict: false,
    decision: decided
      ? {
          outcome: status as Outcome,
          scope: status === "Approved" ? scope : status === "Restricted" ? scope.slice(0, 1) : [],
          reason: "Sample initial decision.",
          conditions: status === "Restricted" ? "New business limited to the listed class." : "",
          date: "2026-12-20",
          reviewer: "Senior Compliance Approver",
        }
      : null,
  };
}

export function seedDesk(): DeskDb {
  return {
    role: "Head of Insurance Compliance",
    cases: SCENARIOS.map(makeCase),
    alerts: [
      {
        id: "MON-001",
        caseId: "BIC-APP-2026-0006",
        type: "Financial monitoring",
        title: "Material financial deterioration",
        risk: "High",
        status: "Open",
        action: "Request an independent financial reassessment.",
      },
      {
        id: "MON-002",
        caseId: "BIC-APP-2026-0007",
        type: "Regulatory monitoring",
        title: "Regulatory licence expired",
        risk: "Critical",
        status: "Open",
        action: "Verify the renewal independently; restrict new business meanwhile.",
      },
      {
        id: "MON-003",
        caseId: "BIC-APP-2026-0008",
        type: "Claims capability monitoring",
        title: "Claims governance deficiency",
        risk: "High",
        status: "Open",
        action: "Require corrective action and specialist review.",
      },
      {
        id: "MON-004",
        caseId: "BIC-APP-2026-0003",
        type: "Reinsurance monitoring",
        title: "More reinsurance capacity needed",
        risk: "Medium",
        status: "Open",
        action: "Request capacity evidence.",
      },
    ],
    appeals: [
      {
        id: "APL-001",
        caseId: "BIC-APP-2026-0010",
        reason: "The applicant disputes the placement restriction.",
        status: "Pending",
        finding: "",
      },
    ],
    audit: [
      {
        time: new Date().toISOString(),
        actor: "Practice data",
        action: "Sample applications loaded",
        ref: "SAMPLE",
        detail: "No external integration or verification.",
      },
    ],
  };
}

/** Application queue filters (prototype workspaceSections.Applications). */
export const APPLICATION_TABS = [
  "All applications",
  "New submissions",
  "Intake review",
  "Incomplete applications",
  "Assigned applications",
  "Information requests",
  "Pending decisions",
  "Completed applications",
] as const;

export function inApplicationTab(c: DeskCase, tab: string): boolean {
  switch (tab) {
    case "New submissions":
      return c.status === "Submitted";
    case "Intake review":
      return !c.assigned;
    case "Incomplete applications":
      return c.status === "Incomplete";
    case "Assigned applications":
      return c.assigned && !c.decision;
    case "Information requests":
      return c.requests.some((r) => r.status === "Open");
    case "Pending decisions":
      return readyForDecision(c) && !c.decision;
    case "Completed applications":
      return !!c.decision;
    default:
      return true;
  }
}
