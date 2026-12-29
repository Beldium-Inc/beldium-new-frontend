// The Finance Hub's rules, ported from the v6 prototype (dist/domain.js and
// dist/identity.js). The back end list (items F1 to F20) asks for the same
// rules on the server; function names match the prototype so both can be
// checked against each other. All money is USD, all records are practice data.

export const SECTORS = [
  "Mining production",
  "Quality & Control",
  "Logistics",
  "Warehousing",
  "Processing",
  "Export",
  "Insurance",
  "Other & contingency",
] as const;

export const ASSESSMENTS = [
  "Commercial",
  "Financial",
  "Technical",
  "Operational",
  "Legal",
  "Environmental & social",
  "Buyer",
  "Miner",
  "Collateral",
  "Insurance",
  "Repayment",
] as const;
export type AssessmentName = (typeof ASSESSMENTS)[number];

export const STAGES = [
  "Origination",
  "Assessment",
  "Financing",
  "Execution",
  "Settlement",
] as const;
export type StageName = (typeof STAGES)[number];

export const stageOf = (n: number): StageName => STAGES[n] ?? "Origination";

export const INSTRUMENTS = [
  "Trade finance",
  "Purchase order financing",
  "Working capital financing",
  "Inventory financing",
  "Receivables financing",
  "Equipment financing",
  "Supply chain financing",
  "Project financing",
  "Structured commodity finance",
  "Guarantees",
  "Eligible investment instruments",
] as const;

export const STATUS_FILTERS = [
  "Open opportunity",
  "Evidence pending",
  "Under assessment",
  "Approved",
  "Active facility",
  "Active facilities",
  "Exception",
  "Awaiting repayment",
  "Completed",
  "Declined",
] as const;

// ---- Roles (identity.js) -------------------------------------------------

export const INSTITUTION_ROLES = [
  "Institutional administrator",
  "Executive representative",
  "Relationship manager",
  "Credit analyst",
  "Risk officer",
  "Legal officer",
  "Institutional compliance officer",
  "Committee member",
  "Committee chairperson",
  "Facility manager",
  "Treasury officer",
  "Disbursement officer",
  "Portfolio manager",
  "Settlement and reconciliation officer",
  "Internal auditor",
  "Read-only observer",
] as const;
export type InstitutionRole = (typeof INSTITUTION_ROLES)[number];

export const INSTITUTION_TYPES = [
  "Commercial bank",
  "Merchant bank",
  "Development finance institution",
  "Multilateral development bank",
  "Regional development bank",
  "Export credit agency",
  "Trade finance institution",
  "Investment bank",
  "Asset management company",
  "Private equity fund",
  "Private credit fund",
  "Venture capital fund",
  "Infrastructure fund",
  "Commodity financing institution",
  "Non-bank financial institution",
  "Microfinance institution",
  "Cooperative financial institution",
  "Sovereign wealth fund",
  "Family office",
  "Guarantee institution",
  "Eligible institutional investor",
  "Other legally eligible financing organisation",
  "Insurance company",
  "Escrow provider",
] as const;

export const ROLE_PRIORITIES: Record<InstitutionRole, string[]> = {
  "Institutional administrator": [
    "Personnel and membership",
    "Pending invitations",
    "Compliance requirements",
    "Mandate amendments",
  ],
  "Executive representative": [
    "Committed capital",
    "Available financing capital",
    "Capital deployment",
    "Portfolio exposure",
  ],
  "Relationship manager": [
    "Eligible Marketplace opportunities",
    "Assigned transactions",
    "Information requests",
    "Application progress",
  ],
  "Credit analyst": [
    "Applications under assessment",
    "Due diligence outstanding",
    "Pending recommendations",
    "Assessment deadlines",
  ],
  "Risk officer": [
    "High-risk transactions",
    "Collateral shortfalls",
    "Insurance deficiencies",
    "Operational exceptions",
  ],
  "Legal officer": [
    "Commercial commitments",
    "Legal borrower identification",
    "Security documentation",
    "Legal conditions precedent",
  ],
  "Institutional compliance officer": [
    "Verification status",
    "Open compliance conditions",
    "Document renewals",
    "Information requests",
  ],
  "Committee member": [
    "Awaiting decision",
    "Credit recommendations",
    "Conflicts of interest",
    "Delegated authority",
  ],
  "Committee chairperson": [
    "Committee agenda",
    "Quorum and votes",
    "Conflicts of interest",
    "Escalated requests",
  ],
  "Facility manager": [
    "Awaiting activation",
    "Active facilities",
    "Conditions precedent",
    "Upcoming milestones",
  ],
  "Treasury officer": [
    "Available capital",
    "Capital commitments",
    "Upcoming disbursements",
    "Expected receipts",
  ],
  "Disbursement officer": [
    "Pending payment requests",
    "Approved sector budgets",
    "Remaining facility balances",
    "Payment exceptions",
  ],
  "Portfolio manager": [
    "Active facilities",
    "Outstanding principal",
    "Capital utilisation",
    "Portfolio watchlist",
  ],
  "Settlement and reconciliation officer": [
    "Expected buyer receipts",
    "Outstanding principal",
    "Reconciliation discrepancies",
    "Closure queue",
  ],
  "Internal auditor": [
    "Transaction history",
    "Decision history",
    "Document versions",
    "Audit events",
  ],
  "Read-only observer": [
    "Authorised transactions",
    "Portfolio summary",
    "Compliance status",
    "Recent activity",
  ],
};

/** Actions each role may take (identity.js operationalPermission). */
const ALLOWED: Record<InstitutionRole, string[]> = {
  "Institutional administrator": ["org", "team", "product", "institutionEvidence", "replaceDoc"],
  "Executive representative": ["authorityReview"],
  "Relationship manager": [
    "interest",
    "decline",
    "startAssessment",
    "assign",
    "request",
    "requestReview",
    "offer",
    "accept",
    "flag",
  ],
  "Credit analyst": ["assess", "offer", "request", "flag", "requestReview"],
  "Risk officer": ["assess", "revalue", "flag", "request"],
  "Legal officer": ["assess", "flag", "request"],
  "Institutional compliance officer": ["institutionEvidence", "replaceDoc", "request", "flag"],
  "Committee member": ["decision"],
  "Committee chairperson": ["decision", "authorityReview"],
  "Facility manager": ["prepare", "activate", "revalue", "request", "flag"],
  "Treasury officer": ["reserve"],
  "Disbursement officer": ["disburse", "pay"],
  "Portfolio manager": ["flag", "request", "revalue"],
  "Settlement and reconciliation officer": ["buyerPay", "repay", "reconcile", "closeTx"],
  "Internal auditor": [],
  "Read-only observer": [],
};

export function may(role: InstitutionRole, action: string) {
  return ALLOWED[role].includes(action);
}

// ---- Records ---------------------------------------------------------------

export type Evidence = {
  id: string;
  name: string;
  source: string;
  issuer: string;
  version: number;
  issue: string;
  expiry: string;
  status: string;
  detail: string;
  classification?: string;
  history: Omit<Evidence, "history">[];
};

export type Cost = {
  id: string;
  sector: string;
  provider: string;
  description: string;
  quantity: number;
  unitCost: number;
  currency: string;
  rate: number;
  quote: string;
  status: string;
  milestone: string;
};

export type Miner = {
  id: string;
  name: string;
  site: string;
  licence: string;
  capacity: number;
  inventory: number;
  allocated: number;
};

export type Assessment = {
  status: string;
  finding: string;
  risk: string;
  reviewer?: string;
  reviewerId?: string;
  evidence?: string;
  at?: string;
};

export type Offer = {
  version: number;
  amount: number;
  tenor: number;
  rate: number;
  fee: number;
  security: string;
  covenants: string;
  conditions: string;
  validity: string;
  status: string;
  creator?: string;
};

export type Vote = { userId: string; vote: string; result: string; reason: string; at: string };

export type Disbursement = {
  id: string;
  sector: string;
  amount: number;
  beneficiary: string;
  status: string;
  evidence: string;
  maker?: string;
  checker?: string;
};

export type TxRequest = {
  id: string;
  subject: string;
  deadline?: string;
  detail?: string;
  originator?: string;
  recipient?: string;
  status: string;
  response: string;
};

export type AuditEntry = { event: string; at: string; actor: string; ref: string };

export type Tx = {
  id: string;
  mineral: string;
  country: string;
  buyer: string;
  qty: number;
  value: number;
  cost: number;
  buyerContribution: number;
  otherFunding: number;
  amount: number;
  currency: string;
  origin: string;
  borrower: string;
  obligor: string;
  destination: string;
  grade: string;
  commitment: string;
  commitmentRef: string;
  paymentTerms: string;
  fundDate: string;
  days: number;
  stage: number;
  status: string;
  risk: string;
  exception: string;
  product: string;
  costs: Cost[];
  evidence: Evidence[];
  miners: Miner[];
  application: {
    id: string;
    analyst: string;
    manager: string;
    deadline: string;
    status: string;
  } | null;
  assessments: Record<AssessmentName, Assessment>;
  offers: Offer[];
  votes: Vote[];
  decision: {
    result: string;
    reviewer: string;
    reason: string;
    at: string;
    reviewerId?: string;
  } | null;
  accepted: boolean;
  offerAcceptance?: string;
  conditionsReviewed?: boolean;
  facility: { id: string; amount: number; status: string; maturity: string } | null;
  fundingReserved?: number;
  collateral: {
    asset: string;
    value: number;
    owner: string;
    security: string;
    encumbrance: string;
    valuationDate: string;
  };
  insurance: {
    provider: string;
    policy: string;
    coverage: number;
    status: string;
    expiry: string;
    beneficiary: string;
    exclusions: string;
    deductible: number;
  };
  escrow: { provider: string; reference: string; status: string; conditions: string };
  disbursements: Disbursement[];
  events: {
    sector: string;
    event: string;
    operator: string;
    at: string;
    evidence: string;
    status: string;
  }[];
  repayments: { principal: number; charges: number; ref: string; date: string }[];
  settlement: {
    buyerPaid: number;
    allocated: number;
    closed: boolean;
    disputes: boolean;
    basis?: string;
  };
  requests: TxRequest[];
  audit: AuditEntry[];
};

export type Product = {
  name: string;
  min: number;
  max: number;
  tenor: number;
  rate: number;
  fee: number;
  minerals: string;
  countries: string;
  collateral: string;
  insurance: string;
  commitment: string;
  authority: number;
};

export type Person = { id: string; name: string; role: InstitutionRole; limit: number };

export type Institution = {
  name: string;
  type: string;
  country: string;
  registration: string;
  capital: number;
  status: string;
  email: string;
  condition: string;
  docs: Evidence[];
};

export type HubState = {
  version: 1;
  institution: Institution;
  /** The practice person whose role is in use. */
  actorId: string;
  people: Person[];
  tx: Tx[];
  products: Product[];
  amendments: {
    id: string;
    kind: string;
    detail: string;
    by: string;
    status: string;
    at: string;
    subjectId?: string;
    limit?: number;
  }[];
  audit: AuditEntry[];
};

// ---- Seed (domain.js seed and makeTx) --------------------------------------

const PROVIDERS = [
  "Kwara Mineral Cooperative",
  "Independent assay laboratory",
  "Sahel Haulage Ltd",
  "Central Minerals Depot",
  "West African Processing Ltd",
  "Atlantic Export Services",
  "Continental Risk Assurance",
  "Transaction contingency",
];

const PASSPORT_SECTIONS = [
  "Commercial",
  "Mining & supply",
  "Quality",
  "Logistics",
  "Warehousing",
  "Processing",
  "Export",
  "Insurance",
  "Financial",
  "Compliance & audit",
];

const PASSPORT_DETAIL = [
  "Purchase agreement and buyer verification",
  "Mining licence and allocated capacity",
  "Independent laboratory assay report",
  "Transport quotation and operator registration",
  "Custody and warehouse receipt",
  "Processing capacity and technical quotation",
  "Export permit readiness and clearance plan",
  "Policy schedule and beneficiary details",
  "Consolidated expenditure and repayment source",
  "Operational review and audit evidence",
];

function makeCosts(id: string, total: number): Cost[] {
  const base = [150000, 10000, 45000, 15000, 35000, 25000, 10000, 10000];
  const desc = [
    "Production and mobilisation",
    "Sampling and independent assay",
    "Mine to consolidation depot",
    "Storage and custody",
    "Beneficiation and screening",
    "Inspection and export clearance",
    "Cargo and inventory cover",
    "Contingency reserve",
  ];
  const milestones = [
    "Mobilisation",
    "Assay acceptance",
    "Pickup",
    "Warehouse receipt",
    "Processing completion",
    "Export clearance",
    "Coverage bound",
    "Contingency approval",
  ];
  return base.map((v, i) => ({
    id: `${id}-C${i}`,
    sector: SECTORS[i] ?? "Other & contingency",
    provider: PROVIDERS[i] ?? "",
    description: desc[i] ?? "",
    quantity: 1,
    unitCost: Math.round((v * total) / 300000),
    currency: "USD",
    rate: 1,
    quote: `${id}-Q${i + 1}`,
    status: "Approved",
    milestone: milestones[i] ?? "",
  }));
}

function blankAssessments(done: boolean): Record<AssessmentName, Assessment> {
  return Object.fromEntries(
    ASSESSMENTS.map((a) => [
      a,
      {
        status: done ? "Complete" : "Pending",
        finding: done ? "Reviewed against sample supporting evidence." : "",
        risk: "Moderate",
      },
    ]),
  ) as Record<AssessmentName, Assessment>;
}

export function makeTx(
  id: string,
  mineral: string,
  country: string,
  buyer: string,
  qty: number,
  value: number,
  cost: number,
  buyerContribution: number,
  stage: number,
  status: string,
  risk: string,
  origin = "Buyer-originated",
  exception = "",
): Tx {
  const evidence: Evidence[] = PASSPORT_SECTIONS.map((name, i) => ({
    id: `${id}-E${i}`,
    name: `${name} evidence`,
    source: `${name} Hub`,
    issuer: i === 2 ? "Independent assay laboratory" : "Sample sector operator",
    version: 1,
    issue: "2026-12-15",
    expiry: "2027-06-30",
    status:
      exception &&
      ((exception.includes("quality") && i === 2) || (exception.includes("insurance") && i === 7))
        ? "Missing / expired"
        : "Verified",
    history: [],
    classification: "Institution confidential",
    detail: PASSPORT_DETAIL[i] ?? "",
  }));
  const amount = cost - buyerContribution;
  const borrower =
    country === "Nigeria" ? "Sahel Mineral Trading Ltd" : "Continental Minerals Trading Ltd";
  return {
    id,
    mineral,
    country,
    buyer,
    qty,
    value,
    cost,
    buyerContribution,
    otherFunding: 0,
    amount,
    currency: "USD",
    origin,
    borrower,
    obligor: borrower,
    destination: "Rotterdam, Netherlands",
    grade: mineral === "Lithium" ? "5.5% Li₂O concentrate" : "Commercial grade concentrate",
    commitment: status === "Evidence pending" ? "RFQ only" : "Binding purchase agreement",
    commitmentRef: `${id}-PO`,
    paymentTerms: "30 days after buyer acceptance",
    fundDate: "2027-01-15",
    days: 90,
    stage,
    status,
    risk,
    exception,
    product: "Trade finance",
    costs: makeCosts(id, cost),
    evidence,
    miners: [
      {
        id: `${id}-M1`,
        name: "Northern Mineral Cooperative",
        site: `${country} • Site A`,
        licence: "SAMPLE-ML-1001",
        capacity: qty * 1.1,
        inventory: qty * 0.7,
        allocated: qty * 0.6,
      },
      {
        id: `${id}-M2`,
        name: "Highland Mineral Resources",
        site: `${country} • Site B`,
        licence: "SAMPLE-ML-1002",
        capacity: qty * 0.8,
        inventory: qty * 0.5,
        allocated: qty * 0.4,
      },
    ],
    application:
      stage > 0
        ? {
            id: `${id}-APP`,
            analyst: "Amina Yusuf",
            manager: "Daniel Okafor",
            deadline: "2027-01-10",
            status: "Under assessment",
          }
        : null,
    assessments: blankAssessments(stage >= 2),
    offers:
      stage >= 2
        ? [
            {
              version: 1,
              amount,
              tenor: 90,
              rate: 12,
              fee: amount * 0.01,
              security: "Inventory and receivables",
              covenants: "Maintain agreed collateral coverage",
              conditions: "Binding purchase agreement; verified evidence; insurance and escrow",
              validity: "2027-01-31",
              status: "Accepted",
            },
          ]
        : [],
    votes: [],
    decision:
      stage >= 3
        ? {
            result: "Approved",
            reviewer: "Credit committee",
            reason: "Within mandate",
            at: "2026-12-18",
          }
        : null,
    accepted: stage >= 3,
    facility:
      stage >= 3 ? { id: `${id}-FAC`, amount, status: "Active", maturity: "2027-03-15" } : null,
    fundingReserved: stage >= 3 ? amount : 0,
    collateral: {
      asset: "Allocated inventory and receivables",
      value: amount * 1.45,
      owner: "Legal borrower",
      security: stage >= 3 ? "Recorded" : "Pending",
      encumbrance: "None declared",
      valuationDate: "2026-12-20",
    },
    insurance: {
      provider: "Continental Risk Assurance (sample)",
      policy: `${id}-POL`,
      coverage: amount * 1.2,
      status: exception.includes("insurance") ? "Expired" : "Verified",
      expiry: exception.includes("insurance") ? "2026-12-01" : "2027-06-30",
      beneficiary: "Financing institution",
      exclusions: "Standard policy exclusions",
      deductible: 5000,
    },
    escrow: {
      provider: "Licensed settlement provider (sample)",
      reference: `${id}-ESC`,
      status: stage >= 3 ? "Ready" : "Pending",
      conditions: "Buyer acceptance and contractual waterfall",
    },
    disbursements:
      stage >= 3
        ? [
            {
              id: `${id}-D1`,
              sector: "Mining production",
              amount: Math.round(amount * 0.4),
              beneficiary: PROVIDERS[0] ?? "",
              status: "Paid",
              evidence: `${id}-E1`,
            },
          ]
        : [],
    events:
      stage >= 3
        ? [
            {
              sector: "Mining",
              event: "Mobilisation confirmed",
              operator: PROVIDERS[0] ?? "",
              at: "2026-12-19T09:00:00Z",
              evidence: `${id}-E1`,
              status: "Confirmed",
            },
          ]
        : [],
    repayments: [],
    settlement: { buyerPaid: 0, allocated: 0, closed: false, disputes: false },
    requests: [],
    audit: [],
  };
}

/** Sample people, one or more per role, so maker and checker rules can be tried. */
export const PRACTICE_PEOPLE: Person[] = [
  { id: "p-admin", name: "Ngozi Eze", role: "Institutional administrator", limit: 0 },
  { id: "p-exec", name: "Tunde Bakare", role: "Executive representative", limit: 0 },
  { id: "p-rm", name: "Daniel Okafor", role: "Relationship manager", limit: 0 },
  { id: "p-analyst", name: "Amina Yusuf", role: "Credit analyst", limit: 0 },
  { id: "p-risk", name: "Kofi Mensah", role: "Risk officer", limit: 0 },
  { id: "p-legal", name: "Zainab Bello", role: "Legal officer", limit: 0 },
  { id: "p-ico", name: "Chidi Nwankwo", role: "Institutional compliance officer", limit: 0 },
  { id: "p-cm1", name: "Samuel Mensah", role: "Committee member", limit: 750000 },
  { id: "p-cm2", name: "Grace Adeyemi", role: "Committee member", limit: 750000 },
  { id: "p-chair", name: "Ifeoma Obi", role: "Committee chairperson", limit: 750000 },
  { id: "p-facility", name: "Ada Nwosu", role: "Facility manager", limit: 0 },
  { id: "p-treasury", name: "Musa Garba", role: "Treasury officer", limit: 0 },
  { id: "p-disb1", name: "Efe Okoro", role: "Disbursement officer", limit: 500000 },
  { id: "p-disb2", name: "Halima Sani", role: "Disbursement officer", limit: 500000 },
  { id: "p-portfolio", name: "Yaw Boateng", role: "Portfolio manager", limit: 0 },
  { id: "p-settle", name: "Bisi Ajayi", role: "Settlement and reconciliation officer", limit: 0 },
  { id: "p-audit", name: "Femi Ade", role: "Internal auditor", limit: 0 },
  { id: "p-observer", name: "Lola Hassan", role: "Read-only observer", limit: 0 },
];

export function seed(): HubState {
  return {
    version: 1,
    institution: {
      name: "Meridian Capital Partners",
      type: "Trade finance institution",
      country: "Nigeria",
      registration: "SAMPLE-FI-0021",
      capital: 2500000,
      status: "Verified",
      email: "operations@meridian.example",
      condition: "",
      docs: [
        {
          id: "INST-E1",
          name: "Institutional licence",
          source: "Institution",
          issuer: "Sample regulator",
          version: 1,
          issue: "2026-01-01",
          expiry: "2027-01-31",
          status: "Verified",
          detail: "Sample institutional eligibility document.",
          history: [],
        },
      ],
    },
    actorId: "p-analyst",
    people: PRACTICE_PEOPLE,
    tx: [
      makeTx(
        "BLD-2026-1042",
        "Lithium",
        "Nigeria",
        "Nordic Battery Materials",
        1000,
        500000,
        300000,
        100000,
        0,
        "Open opportunity",
        "Moderate",
      ),
      makeTx(
        "BLD-2026-1048",
        "Lithium",
        "Zambia",
        "Atlas Energy Materials",
        1500,
        780000,
        520000,
        180000,
        1,
        "Under assessment",
        "Moderate",
        "Beldium-originated",
      ),
      makeTx(
        "BLD-2026-1051",
        "Tin",
        "Nigeria",
        "Meridian Metals",
        400,
        320000,
        210000,
        60000,
        0,
        "Evidence pending",
        "High",
        "Buyer-originated",
        "Missing quality evidence",
      ),
      makeTx(
        "BLD-2026-1036",
        "Lithium",
        "Nigeria",
        "Helios Industrial Minerals",
        2200,
        1080000,
        650000,
        250000,
        3,
        "Active facility",
        "Low",
      ),
      makeTx(
        "BLD-2026-1029",
        "Tantalum",
        "Rwanda",
        "Aurora Metals Group",
        180,
        420000,
        290000,
        90000,
        3,
        "Exception",
        "High",
        "Beldium-originated",
        "Expired insurance / delayed logistics",
      ),
      makeTx(
        "BLD-2026-1018",
        "Lithium",
        "Ghana",
        "Pacific Battery Supply",
        800,
        410000,
        250000,
        100000,
        4,
        "Awaiting repayment",
        "Moderate",
      ),
    ],
    products: [
      {
        name: "Trade finance",
        min: 50000,
        max: 500000,
        tenor: 120,
        rate: 12,
        fee: 1,
        minerals: "All",
        countries: "All",
        collateral: "Required",
        insurance: "Required",
        commitment: "Binding",
        authority: 500000,
      },
      {
        name: "Inventory financing",
        min: 100000,
        max: 750000,
        tenor: 180,
        rate: 14,
        fee: 1,
        minerals: "Lithium, Tin",
        countries: "All",
        collateral: "Required",
        insurance: "Required",
        commitment: "Binding",
        authority: 750000,
      },
    ],
    amendments: [],
    audit: [],
  };
}

// ---- Calculations (domain.js) ----------------------------------------------

export function totals(t: Tx) {
  const deployed = t.disbursements
    .filter((d) => d.status === "Paid")
    .reduce((a, d) => a + d.amount, 0);
  const principal = t.repayments.reduce((a, r) => a + r.principal, 0);
  const charges = t.repayments.reduce((a, r) => a + r.charges, 0);
  const offer = t.offers.at(-1);
  const fee = offer
    ? Math.round(((offer.amount * offer.rate) / 100) * (offer.tenor / 365) + offer.fee)
    : 0;
  return {
    deployed,
    principal,
    charges,
    principalDue: Math.max(0, deployed - principal),
    chargesDue: Math.max(0, fee - charges),
    fee,
  };
}

export function metrics(s: HubState) {
  const active = s.tx.filter((t) => t.facility && !t.settlement.closed);
  const deployed = s.tx.reduce((a, t) => a + totals(t).deployed, 0);
  const principal = active.reduce((a, t) => a + totals(t).principalDue, 0);
  const commit = active.reduce((a, t) => a + (t.facility?.amount ?? 0), 0);
  return {
    deployed,
    principal,
    commit,
    available: s.institution.capital - commit,
    active: active.length,
    opportunities: s.tx.filter((t) => !t.application).length,
    assessment: s.tx.filter((t) => t.stage === 1).length,
    decisions: s.tx.filter((t) => t.stage === 2 && !t.decision).length,
    alerts: s.tx.filter((t) => t.risk === "High").length,
    coverage: principal
      ? Math.round((active.reduce((a, t) => a + t.collateral.value, 0) / principal) * 100)
      : 0,
    repayment: active
      .filter((t) => t.stage === 4)
      .reduce((a, t) => a + totals(t).principalDue + totals(t).chargesDue, 0),
  };
}

/** Why a transaction falls outside a product's mandate; empty when it matches. */
export function match(t: Tx, p: Product) {
  const reasons: string[] = [];
  if (t.amount < p.min || t.amount > p.max) reasons.push("Amount outside mandate");
  if (p.minerals !== "All" && !p.minerals.includes(t.mineral))
    reasons.push("Mineral outside mandate");
  if (p.countries !== "All" && !p.countries.includes(t.country))
    reasons.push("Jurisdiction outside mandate");
  if (t.days > p.tenor) reasons.push("Tenor exceeds mandate");
  return reasons;
}

/** domain.js gate(): the transaction rules on top of the role check. */
export function gate(s: HubState, t: Tx, action: string, role: InstitutionRole): string {
  if (role === "Read-only observer") return "Read-only access";
  if (s.institution.status !== "Verified" && !["request", "assess"].includes(action))
    return "Institution is restricted pending independent compliance review";
  if (action === "approve") {
    if (!["Committee member", "Committee chairperson"].includes(role))
      return "Committee member role required";
    if (ASSESSMENTS.some((a) => t.assessments[a].status !== "Complete"))
      return "Complete all mandatory assessments first";
    if (!t.offers.length) return "Draft an offer first";
    if (
      (t.offers.at(-1)?.amount ?? 0) >
      (s.products.find((p) => p.name === t.product)?.authority || 0)
    )
      return "Delegated authority exceeded";
  }
  if (action === "activate") {
    if (role !== "Facility manager") return "Facility manager role required";
    if (
      !t.decision ||
      !["Approved", "Conditional approval"].includes(t.decision.result) ||
      !t.accepted
    )
      return "Approval and separate borrower acceptance required";
    if (t.commitment !== "Binding purchase agreement")
      return "Binding commercial commitment required";
    if (t.evidence.some((e) => e.status !== "Verified"))
      return "Mandatory sector evidence unresolved";
    if (
      t.insurance.status !== "Verified" ||
      t.escrow.status !== "Ready" ||
      t.collateral.security !== "Recorded"
    )
      return "Insurance, escrow and security must be ready";
    if ((t.offers.at(-1)?.amount ?? 0) > metrics(s).available)
      return "Insufficient deployable capital";
  }
  if (
    action === "disburse" &&
    (!["Facility manager", "Disbursement officer"].includes(role) ||
      !t.facility ||
      t.facility.status !== "Active" ||
      t.insurance.status !== "Verified" ||
      t.exception)
  )
    return "Active facility, valid insurance and no unresolved exception required; authorised facility or disbursement role only";
  return "";
}

export function authorityCheck(person: Person, amount: number) {
  return person.limit > 0 && amount <= person.limit;
}

export function paymentCheck(person: Person, d: Disbursement) {
  return d.status === "Requested" && d.maker !== person.id && authorityCheck(person, d.amount);
}

/** Records shown on a role's Overview (app.js roleOverview). */
export function priorityRecords(role: InstitutionRole, s: HubState) {
  return s.tx.filter((t) => {
    switch (role) {
      case "Relationship manager":
        return !t.application;
      case "Credit analyst":
      case "Legal officer":
        return !!t.application && t.stage <= 2;
      case "Risk officer":
        return t.risk === "High" || !!t.exception;
      case "Committee member":
      case "Committee chairperson":
        return t.offers.length > 0 && !t.decision;
      case "Facility manager":
        return !!t.decision || !!t.facility;
      case "Treasury officer":
      case "Disbursement officer":
      case "Portfolio manager":
        return !!t.facility;
      case "Settlement and reconciliation officer":
        return t.stage >= 4;
      case "Internal auditor":
      case "Read-only observer":
        return true;
      default:
        return false;
    }
  });
}

/** Turn an originating record into a fresh marketplace copy (app.js publicTransaction). */
export function originate(s: HubState): Tx {
  const id = `BLD-SAMPLE-${s.tx.length + 1}`;
  return makeTx(
    id,
    "Lithium",
    "Nigeria",
    "Sample Industrial Buyer",
    600,
    310000,
    190000,
    50000,
    0,
    "Open opportunity",
    "Moderate",
    "Beldium-originated",
  );
}

// ---- Institution application (identity.js steps, identity-ui.js wizard) ----

export const STEPS = [
  "Authorised representative",
  "Institutional identity",
  "Regulatory and legal information",
  "Governance and ownership",
  "Financial capacity",
  "Financing mandate",
  "Risk and compliance framework",
  "Supporting documentation",
  "Institutional personnel",
  "Review and submission",
] as const;

export const COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Zambia",
  "Kenya",
  "South Africa",
  "Rwanda",
  "United Kingdom",
  "Other",
];

export const EXPENDITURE_SECTORS = [
  "Mining production",
  "Mineral aggregation",
  "Quality and Control",
  "Logistics",
  "Warehousing",
  "Processing",
  "Export",
  "Equipment",
  "Receivables",
  "Inventory",
  "Commercial procurement",
  "Other eligible transaction expenditure",
];
