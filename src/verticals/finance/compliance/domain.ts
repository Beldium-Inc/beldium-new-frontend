import {
  CATALOG_CLASSES,
  requirements,
  type Requirement,
  type ReviewKind,
} from "@/shared/sectors/finance/evidence";

// The Finance Compliance desk's rules, ported from the Finance Compliance Hub
// v8 prototype (dist/domain.js and dist/onboarding-v4.js). Back end list items
// C1 to C12 ask for the same rules on the server.

export const ROLES = [
  "Head of Finance Compliance",
  "Compliance Intake Officer",
  "Regulatory Compliance Officer",
  "Financial Due Diligence Analyst",
  "Legal Counsel",
  "Financial Crime Compliance Specialist",
  "Institutional Risk Analyst",
  "Professional Competency Assessor",
  "Environmental and Social Risk Specialist",
  "Document Verification Officer",
  "Senior Compliance Approver",
  "Compliance Monitoring Officer",
  "Compliance Auditor",
  "Authorised External Specialist",
] as const;
export type ReviewerRole = (typeof ROLES)[number];

export const CATS = [
  "Legal and regulatory",
  "Financial capacity and financing experience",
  "Governance and professional competency",
  "Financial crime compliance",
  "Risk and operational capability",
  "Environmental and social risk",
  "Evidence and final decision",
] as const;

/** Which roles (by index in ROLES) own each assessment category. */
export const OWNERS = [[2, 4], [3], [7, 4], [5], [6], [8], [9]];

const idx = (r: ReviewerRole) => ROLES.indexOf(r);

export type Permission =
  "intake" | "decision" | "monitor" | "settings" | "request" | "replace" | "finance";

const CAN: Record<Permission, number[]> = {
  intake: [0, 1],
  decision: [0, 10],
  monitor: [0, 10, 11],
  settings: [0],
  request: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13],
  replace: [0, 1],
  finance: [3],
};

export const can = (r: ReviewerRole, a: Permission) => CAN[a].includes(idx(r));

const REVIEWERS: Record<ReviewKind, number[]> = {
  "Regulatory verification": [2, 4],
  "Governance and financial capacity": [3, 4, 7],
  "Financial crime compliance": [5],
  "Risk and assurance": [6, 8],
  "Document verification": [9],
};

/** May this role review this piece of evidence? */
export const reviews = (r: ReviewerRole, e: { review: ReviewKind }) =>
  (REVIEWERS[e.review] ?? [9]).includes(idx(r));

export const CASE_STATUSES = [
  "Submitted",
  "Under preliminary review",
  "Under detailed assessment",
  "Additional information required",
  "Conditionally approved",
  "Fully verified",
  "Restricted",
  "Suspended",
  "Rejected",
  "Withdrawn",
] as const;

export const DECISIONS = [
  "Fully verified",
  "Conditionally approved",
  "Restricted",
  "Suspended",
  "Rejected",
  "Additional information required",
  "Deferred",
  "Withdrawn",
] as const;

export const RISKS = [
  "Low",
  "Moderate",
  "Elevated",
  "High",
  "Unacceptable",
  "Assessment incomplete",
] as const;

export const EVIDENCE_OUTCOMES = [
  "Under review",
  "Verified",
  "Rejected",
  "Expired",
  "Replacement required",
  "Not applicable",
] as const;

export const MONITOR_EVENTS = [
  "Licence expiry",
  "Financial capacity deterioration",
  "Governance change",
  "Mandate amendment",
  "Periodic reassessment",
  "Material discrepancy",
  "Operational failure",
  "Unresolved condition",
] as const;

export const WEIGHT_NAMES = [
  "Financial capacity",
  "Regulatory and legal standing",
  "Financing experience",
  "Risk management",
  "Governance and professional competency",
  "Operational capability",
  "Environmental and social controls",
];

export const REGULATORS: [string, string][] = [
  ["Central Bank of Nigeria", "Nigeria"],
  ["SEC Nigeria", "Nigeria"],
  ["NAICOM", "Nigeria"],
  ["Financial Conduct Authority", "United Kingdom"],
  ["Prudential Regulation Authority", "United Kingdom"],
  ["Securities and Exchange Commission", "USA"],
  ["Financial Sector Conduct Authority", "South Africa"],
  ["Bank of Ghana", "Ghana"],
  ["Central Bank of Kenya", "Kenya"],
];

export type CaseEvidence = Requirement & {
  requirementId: string;
  name: string;
  version: number;
  status: string;
  issuer: string;
  expiry: string;
  fileName: string;
  comments?: string;
  reviewer?: string;
  history: { version: number; status: string; fileName: string }[];
};

export type Item = {
  id: string;
  reason: string;
  evidenceId: string;
  deadline: string;
  status: string;
  response?: string;
  issuedBy?: string;
};

export type EligibilityRecord = {
  id: string;
  version: number;
  status: string;
  scope: string;
  single: number;
  aggregate: number;
  risk?: string;
  effective: string;
  review: string;
  decisionMaker: string;
  reason: string;
  conditions?: string;
};

export type Case = {
  id: string;
  applicationId: string;
  institutionId: string;
  name: string;
  classification: string;
  kind: "Institution" | "Professional";
  jurisdiction: string;
  mandate: string;
  status: string;
  risk: string;
  assigned: string;
  submitted: string;
  deadline: string;
  finance: {
    assets: number;
    liabilities: number;
    liquidity: number;
    committed: number;
    obligations: number;
    currency: string;
    period: string;
  };
  evidence: CaseEvidence[];
  assessments: { name: string; status: string; reviewer: string; finding: string; score: number }[];
  conditions: Item[];
  requests: Item[];
  records: EligibilityRecord[];
  monitor: { type: string; note: string; date: string; status: string }[];
  audit: { at: string; actor: string; role: string; action: string; detail: string }[];
  conflict: string[];
};

export const verified = (e: CaseEvidence) =>
  e.status === "Verified" || (e.status === "Not applicable" && !!e.comments);

export const coverage = (c: Case) =>
  Math.round((100 * c.evidence.filter(verified).length) / Math.max(1, c.evidence.length));

/** Supported deployable capital, in millions: min(liquidity, committed) less obligations. */
export const capacity = (c: Case) =>
  Math.max(0, Math.min(+c.finance.liquidity, +c.finance.committed) - +c.finance.obligations);

/** domain.js gate(): may this role issue this decision now? */
export function gate(
  c: Case,
  r: ReviewerRole,
  status: string,
  single: number,
  aggregate: number,
  reason: string,
) {
  if (!can(r, "decision")) return "Independent approval authority required.";
  if (!reason.trim()) return "Decision rationale required.";
  if (["Fully verified", "Conditionally approved"].includes(status)) {
    if (c.conflict.includes(r) || c.assessments.some((a) => a.reviewer === r))
      return "A conflict or the maker and checker rule blocks this approval.";
    if (c.assessments.some((a) => a.status !== "Complete"))
      return "Complete all required assessments first.";
    if (
      c.evidence.some(
        (e) =>
          e.required &&
          !verified(e) &&
          (status === "Fully verified" || e.review === "Regulatory verification"),
      )
    )
      return "Mandatory evidence or regulatory authorisation is still unresolved.";
    if (status === "Fully verified" && c.conditions.some((x) => x.status !== "Resolved"))
      return "Open conditions block full verification.";
    if (
      !Number.isFinite(single) ||
      !Number.isFinite(aggregate) ||
      single < 0 ||
      aggregate < single ||
      aggregate > capacity(c)
    )
      return "Exposure is above supported deployable capital, or single exposure is above aggregate.";
  }
  return "";
}

type Mode = "new" | "demo" | "verified";

export function makeCase(
  fields: {
    name: string;
    classification: string;
    kind?: "Institution" | "Professional";
    jurisdiction: string;
    applicationId: string;
    institutionId: string;
    mandate?: string;
    id: string;
  },
  mode: Mode = "new",
): Case {
  const kind = fields.kind ?? "Institution";
  const reqs = requirements(fields.classification, kind);
  return {
    id: fields.id,
    applicationId: fields.applicationId,
    institutionId: fields.institutionId,
    name: fields.name,
    classification: fields.classification,
    kind,
    jurisdiction: fields.jurisdiction,
    mandate: fields.mandate ?? "Inventory and purchase order finance",
    status: "Submitted",
    risk: "Assessment incomplete",
    assigned: "Unassigned",
    submitted: "2026-12-24",
    deadline: "2027-01-12",
    finance: {
      assets: 35,
      liabilities: 8,
      liquidity: 13,
      committed: 15,
      obligations: 4,
      currency: "USD",
      period: "Sample FY2026",
    },
    evidence: reqs.map((e, i) => ({
      ...e,
      requirementId: e.id,
      id: `${fields.id}-${e.id}`,
      name: e.label,
      version: 1,
      status:
        mode === "verified" ? "Verified" : mode === "demo" && i % 5 !== 0 ? "Submitted" : "Missing",
      issuer: "Sample issuer",
      expiry: "2027-12-31",
      fileName: `sample-${e.id}.pdf`,
      history: [],
    })),
    assessments: CATS.map((name, i) => ({
      name,
      status: mode === "verified" ? "Complete" : "Pending",
      reviewer: ROLES[OWNERS[i]?.[0] ?? 0] ?? ROLES[0],
      finding: mode === "verified" ? "Sample independent assessment." : "",
      score: mode === "verified" ? 75 : 0,
    })),
    conditions: [],
    requests: [],
    records: [],
    monitor: [],
    audit: [],
    conflict: [],
  };
}

export function seedCases(): Case[] {
  const ds: [string, string, string, string, string][] = [
    ["Aster Meridian Bank", "Commercial bank", "Nigeria", "Under detailed assessment", "Moderate"],
    [
      "Kestrel Ridge Credit Fund",
      "Private credit fund",
      "United Kingdom",
      "Under preliminary review",
      "Moderate",
    ],
    [
      "Sable Harbor Trade Finance",
      "Trade finance institution",
      "Ghana",
      "Conditionally approved",
      "Elevated",
    ],
    [
      "Blue Quarry Capital",
      "Commodity financing institution",
      "Nigeria",
      "Additional information required",
      "High",
    ],
    [
      "Nile Horizon Development Fund",
      "Development finance institution",
      "Kenya",
      "Fully verified",
      "Low",
    ],
    [
      "Morgan Vale Consulting",
      "Credit and risk consultant",
      "South Africa",
      "Submitted",
      "Assessment incomplete",
    ],
    [
      "Aurora Public Investment Fund",
      "Sovereign wealth fund",
      "Nigeria",
      "Submitted",
      "Assessment incomplete",
    ],
  ];
  return ds.map((d, i) => {
    const c = makeCase(
      {
        name: d[0],
        classification: d[1],
        jurisdiction: d[2],
        kind: i === 5 ? "Professional" : "Institution",
        id: `BCC-260${i + 1}`,
        applicationId: `BFH-APP-260${i + 1}`,
        institutionId: `BFH-INST-260${i + 1}`,
      },
      [2, 4].includes(i) ? "verified" : i === 6 ? "new" : "demo",
    );
    c.status = d[3];
    c.risk = d[4];
    if (i === 3)
      c.evidence
        .filter((e) => e.review === "Regulatory verification")
        .forEach((e) => (e.status = "Missing"));
    if (i === 2) {
      const e = c.evidence.find((x) => x.review === "Governance and financial capacity");
      if (e) {
        e.status = "Replacement required";
        c.conditions.push({
          id: "COND-001",
          reason: "Updated independent supporting capital evidence",
          deadline: "2027-01-12",
          status: "Open",
          evidenceId: e.id,
        });
      }
    }
    if ([2, 4].includes(i))
      c.records.push({
        id: `IER-${c.id}`,
        version: 1,
        status: c.status,
        single: 2,
        aggregate: 5,
        scope: "Inventory finance; approved jurisdiction only",
        effective: "2026-12-20",
        review: "2027-06-20",
        decisionMaker: ROLES[10],
        reason: "Sample record",
      });
    if (i === 4)
      c.monitor.push({
        type: "Financial capacity deterioration",
        note: "A sample drop in liquidity that needs independent reassessment.",
        status: "Open",
        date: "2026-12-23",
      });
    return c;
  });
}

/** Every classification the catalogue covers, as "Kind | Classification". */
export const INTAKE_CLASSES = (["Institution", "Professional"] as const).flatMap((k) =>
  CATALOG_CLASSES[k].map((c) => `${k} | ${c}`),
);
