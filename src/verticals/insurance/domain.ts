// Insurance Hub rules, ported from the Insurance Hub v5 prototype
// (dist/domain.js, dist/identity.js). These are the rules the API must enforce
// once it exists (insurance back end list for Leke, items 66 to 79). Until
// then the practice store (store.ts) runs them in the browser.

export const PRODUCTS = [
  "Marine cargo",
  "Goods in transit",
  "Property & stock",
  "Industrial all risks",
  "Trade credit",
  "Equipment breakdown",
  "Mining liability",
  "Political risk",
] as const;

/** Every class an institution may ask for in its application. A request, not an approval. */
export const CLASS_OPTIONS = [
  ...PRODUCTS,
  "Inland cargo",
  "Motor insurance",
  "Carrier liability",
  "Warehouse stock insurance",
  "Commercial property",
  "Industrial property",
  "Mining equipment",
  "Machinery breakdown",
  "Fire and allied perils",
  "Business interruption",
  "Public liability",
  "Professional indemnity",
  "Employer liability",
  "Product liability",
  "Environmental liability",
  "Export credit",
];

export const SECTOR_LIST = [
  "Mining",
  "Quality and Control",
  "Logistics",
  "Warehousing",
  "Processing",
  "Export",
  "Finance",
  "Manufacturing",
];

export const ROLES = [
  "Institutional Administrator",
  "Executive Management",
  "Insurance Relationship Manager",
  "Insurance Broker",
  "Insurance Agent",
  "Underwriter",
  "Senior Underwriter",
  "Actuarial Analyst",
  "Risk Surveyor",
  "Policy Administrator",
  "Claims Officer",
  "Loss Adjuster",
  "Claims Approver",
  "Reinsurance Manager",
  "Insurance Finance Officer",
  "Institutional Compliance Officer",
  "Portfolio Risk Manager",
  "Legal Officer",
  "Internal Auditor",
] as const;
export type InsuranceRole = (typeof ROLES)[number];

export const CLASSIFICATIONS = [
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
];

export const PROFESSIONS = [
  "Loss adjuster",
  "Risk surveyor",
  "Actuary",
  "Insurance risk engineer",
  "Insurance legal adviser",
  "Insurance claims specialist",
  "Insurance technical consultant",
  "Insurance valuation specialist",
  "Other authorised insurance professional",
];

export type Family =
  "insurer" | "reinsurer" | "broker" | "agent" | "mga" | "pool" | "professional" | "claims";

export function family(classification: string): Family {
  if (classification === "Reinsurance company") return "reinsurer";
  if (classification === "Insurance broker") return "broker";
  if (classification === "Insurance agent") return "agent";
  if (classification === "Managing general agent") return "mga";
  if (/pool|syndicate/i.test(classification)) return "pool";
  if (/Loss adjusting|Risk surveying|Actuarial service/.test(classification)) return "professional";
  if (classification === "Claims administration company") return "claims";
  return "insurer";
}

const BASE_ROLES: InsuranceRole[] = [
  "Institutional Administrator",
  "Executive Management",
  "Institutional Compliance Officer",
  "Internal Auditor",
  "Legal Officer",
];

/** The roles an institution of this classification may give its people. */
export function permittedRoles(classification: string): InsuranceRole[] {
  const byFamily: Record<Family, InsuranceRole[]> = {
    insurer: [...ROLES],
    pool: [...ROLES],
    reinsurer: [
      ...BASE_ROLES,
      "Reinsurance Manager",
      "Actuarial Analyst",
      "Portfolio Risk Manager",
      "Insurance Finance Officer",
    ],
    broker: [
      ...BASE_ROLES,
      "Insurance Broker",
      "Insurance Relationship Manager",
      "Insurance Finance Officer",
    ],
    agent: [...BASE_ROLES, "Insurance Agent", "Insurance Relationship Manager"],
    mga: [
      ...BASE_ROLES,
      "Underwriter",
      "Senior Underwriter",
      "Claims Officer",
      "Policy Administrator",
    ],
    professional: [
      ...BASE_ROLES,
      classification === "Loss adjusting company"
        ? "Loss Adjuster"
        : classification === "Risk surveying company"
          ? "Risk Surveyor"
          : "Actuarial Analyst",
    ],
    claims: [...BASE_ROLES, "Claims Officer", "Loss Adjuster", "Insurance Finance Officer"],
  };
  return [...new Set(byFamily[family(classification)])];
}

export const STAGES = [
  "Opportunity",
  "Underwriting",
  "Survey completed",
  "Assessed",
  "Quoted",
  "Accepted",
  "Premium reconciled",
  "Bound",
  "Issued",
] as const;
export type Stage = (typeof STAGES)[number];

export const CLAIM_STAGES = [
  "Incident",
  "Registered",
  "Investigation",
  "Adjusted",
  "Coverage assessed",
  "Approved",
  "Settled",
  "Recovery reviewed",
  "Closed",
] as const;
export type ClaimStage = (typeof CLAIM_STAGES)[number];

export type Action =
  | "underwrite"
  | "survey"
  | "assess"
  | "quote"
  | "accept"
  | "premium"
  | "bind"
  | "issue"
  | "claim"
  | "adjust"
  | "approve"
  | "settle"
  | "legal"
  | "reinsurance"
  | "admin"
  | "endorse";

export const ACTION_ROLES: Record<Action, InsuranceRole[]> = {
  underwrite: ["Underwriter", "Senior Underwriter"],
  survey: ["Risk Surveyor"],
  assess: ["Underwriter", "Senior Underwriter"],
  quote: ["Underwriter", "Senior Underwriter"],
  accept: ["Insurance Relationship Manager", "Insurance Broker"],
  premium: ["Insurance Finance Officer"],
  bind: ["Senior Underwriter"],
  issue: ["Policy Administrator"],
  claim: ["Claims Officer"],
  adjust: ["Loss Adjuster"],
  approve: ["Claims Approver"],
  settle: ["Insurance Finance Officer"],
  legal: ["Legal Officer"],
  reinsurance: ["Reinsurance Manager"],
  admin: ["Institutional Administrator", "Institutional Compliance Officer"],
  endorse: ["Policy Administrator", "Senior Underwriter"],
};

export const ORIGINATING_ROLES: InsuranceRole[] = [
  "Institutional Administrator",
  "Insurance Relationship Manager",
  "Insurance Broker",
  "Insurance Agent",
  "Underwriter",
  "Senior Underwriter",
];

export function can(role: InsuranceRole, action: Action): boolean {
  if (role === "Internal Auditor") return false;
  return ACTION_ROLES[action].includes(role);
}

export type Eligibility = "Eligible" | "Conditionally approved" | "Restricted" | "Suspended";

export interface Profile {
  name: string;
  classification: string;
  jurisdiction: string;
  eligibility: Eligibility;
  /** Insurance classes the compliance desk approved. Empty means every class. */
  scope: string[];
  role: InsuranceRole;
  /** The working role's delegated limit in USD (underwriting, or claims for approvers). */
  authority: number;
}

export interface Opportunity {
  id: string;
  name: string;
  sector: string;
  transaction: string;
  product: string;
  value: number;
  rate: number;
  stage: Stage;
  route: string;
  quantity: number;
  source: string;
  retention: number;
  version: number;
  budget?: number;
  contribution?: number;
  financing?: number;
  estimate?: number;
  reinsurance?: boolean;
  request?: string;
}

export interface Policy {
  id: string;
  name: string;
  product: string;
  transaction: string;
  value: number;
  premium: number;
  status: "Active" | "Expired";
  expiry: string;
  route: string;
  deductible: number;
  version: number;
  coverage: "Effective" | "Deficiency" | "Expired";
  source: string;
}

export interface Claim {
  id: string;
  name: string;
  policy: string;
  stage: ClaimStage;
  loss: number;
  deductible: number;
  limit: number;
  source: string;
  description: string;
  dispute: boolean;
  disputeReason?: string;
}

export interface Product {
  id: string;
  name: string;
  jurisdiction: string;
  rate: number;
  status: "Configured";
}

export interface HubEvent {
  id: string;
  time: string;
  kind: string;
  record: string;
  actor: string;
  detail: string;
}

export interface HubDb {
  profile: Profile;
  opps: Opportunity[];
  policies: Policy[];
  claims: Claim[];
  products: Product[];
  events: HubEvent[];
  notifications: string[];
  notificationsRead: number;
}

export const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n || 0);

/** Illustrative premium only: sum insured times the indicative rate. Real pricing is question N6. */
export const premiumFor = (o: Pick<Opportunity, "value" | "rate">) =>
  Math.round((o.value * o.rate) / 100);

/** Covered loss capped at the policy limit, less the deductible, never below zero. */
export const claimAmount = (c: Pick<Claim, "limit" | "loss" | "deductible">) =>
  Math.max(0, Math.min(c.limit, c.loss) - c.deductible);

export const isEligible = (p: Profile) => p.eligibility !== "Suspended";

export const inScope = (p: Profile, product: string) =>
  p.scope.length === 0 || p.scope.includes(product);

/** The next move on an opportunity: button label and the action it needs. */
export const OPP_FLOW: Partial<Record<Stage, { label: string; action: Action; to: Stage }>> = {
  Opportunity: { label: "Assign underwriting case", action: "underwrite", to: "Underwriting" },
  Underwriting: { label: "Complete risk survey", action: "survey", to: "Survey completed" },
  "Survey completed": { label: "Complete assessment", action: "assess", to: "Assessed" },
  Assessed: { label: "Approve quotation", action: "quote", to: "Quoted" },
  Quoted: { label: "Record client acceptance", action: "accept", to: "Accepted" },
  Accepted: { label: "Reconcile premium", action: "premium", to: "Premium reconciled" },
  "Premium reconciled": { label: "Bind cover", action: "bind", to: "Bound" },
  Bound: { label: "Issue policy", action: "issue", to: "Issued" },
};

export const CLAIM_FLOW: Partial<Record<ClaimStage, { label: string; action: Action }>> = {
  Incident: { label: "Register claim", action: "claim" },
  Registered: { label: "Start investigation", action: "claim" },
  Investigation: { label: "Complete loss adjustment", action: "adjust" },
  Adjusted: { label: "Assess contractual coverage", action: "claim" },
  "Coverage assessed": { label: "Approve claim", action: "approve" },
  Approved: { label: "Reconcile settlement", action: "settle" },
  Settled: { label: "Review recovery", action: "claim" },
  "Recovery reviewed": { label: "Close claim", action: "claim" },
};

/**
 * Why a move on an opportunity is refused, or null when it may go ahead.
 * Mirrors advanceOpp in the prototype.
 */
export function oppRefusal(p: Profile, o: Opportunity, action: Action): string | null {
  if (!can(p.role, action)) return "Your working role does not have authority for this step.";
  if (!inScope(p, o.product)) return "This insurance class is outside your approved eligibility.";
  if (!isEligible(p))
    return "Your eligibility restricts new insurance activity. Existing policies stay valid.";
  if (["underwrite", "quote", "bind"].includes(action) && !(p.authority > 0))
    return "No delegated underwriting authority has been granted to this role.";
  if (action === "bind" && o.value > p.authority && !o.reinsurance)
    return "Retention exceeded. Confirm reinsurance before binding.";
  const flow = OPP_FLOW[o.stage];
  if (!flow || flow.action !== action) return "The earlier workflow steps are not complete.";
  return null;
}

export function claimRefusal(p: Profile, c: Claim, action: Action): string | null {
  if (!can(p.role, action)) return "Your working role does not have authority for this step.";
  if (action === "approve" && claimAmount(c) > p.authority)
    return "The claim is above your delegated claims authority.";
  const next = CLAIM_STAGES[CLAIM_STAGES.indexOf(c.stage) + 1];
  if (c.dispute && (next === "Approved" || next === "Settled")) return "Resolve the dispute first.";
  return null;
}

/** Delegated limits per role in the sample institution (prototype initialIdentity). */
export function authorityFor(role: InsuranceRole): number {
  if (role === "Underwriter" || role === "Senior Underwriter") return 600000;
  if (role === "Claims Approver") return 100000;
  return 0;
}

export function seedHub(): HubDb {
  const role: InsuranceRole = "Senior Underwriter";
  return {
    profile: {
      name: "Atlas Mineral Assurance (sample)",
      classification: "General insurance company",
      jurisdiction: "Nigeria",
      eligibility: "Eligible",
      scope: [],
      role,
      authority: authorityFor(role),
    },
    opps: [
      {
        id: "INS-REQ-001",
        name: "Lithium ore export transaction",
        sector: "Logistics / Export",
        transaction: "BLD-TXN-001",
        product: "Marine cargo",
        value: 500000,
        rate: 1.4,
        stage: "Opportunity",
        route: "Kaduna to Lagos to destination port",
        quantity: 1000,
        source: "Logistics Hub",
        budget: 300000,
        contribution: 100000,
        financing: 200000,
        estimate: 10000,
        retention: 600000,
        version: 1,
      },
      {
        id: "INS-REQ-002",
        name: "Annual logistics cargo cover",
        sector: "Logistics",
        transaction: "BLD-TXN-002",
        product: "Goods in transit",
        value: 180000,
        rate: 1.2,
        stage: "Opportunity",
        route: "Nigeria domestic routes",
        quantity: 450,
        source: "Logistics Hub",
        retention: 600000,
        version: 1,
      },
      {
        id: "INS-REQ-003",
        name: "Warehouse collateral protection",
        sector: "Warehousing / Finance",
        transaction: "BLD-TXN-003",
        product: "Property & stock",
        value: 250000,
        rate: 1.1,
        stage: "Opportunity",
        route: "Lagos warehouse",
        quantity: 600,
        source: "Warehousing Hub",
        retention: 600000,
        version: 1,
      },
      {
        id: "INS-REQ-004",
        name: "Processing plant industrial risk",
        sector: "Processing",
        transaction: "BLD-TXN-004",
        product: "Industrial all risks",
        value: 1200000,
        rate: 1.5,
        stage: "Opportunity",
        route: "Nasarawa processing facility",
        quantity: 0,
        source: "Processing Hub",
        retention: 600000,
        version: 1,
      },
      {
        id: "INS-REQ-005",
        name: "Deferred buyer receivable",
        sector: "Marketplace / Finance",
        transaction: "BLD-TXN-005",
        product: "Trade credit",
        value: 200000,
        rate: 2,
        stage: "Opportunity",
        route: "Cross-border sale",
        quantity: 700,
        source: "Finance Hub",
        retention: 600000,
        version: 1,
      },
    ],
    policies: [
      {
        id: "POL-DEMO-001",
        name: "Cargo fleet annual cover",
        product: "Goods in transit",
        transaction: "BLD-TXN-006",
        value: 300000,
        premium: 3600,
        status: "Active",
        expiry: "2027-12-31",
        route: "Nigeria domestic routes",
        deductible: 5000,
        version: 1,
        coverage: "Effective",
        source: "Logistics Hub",
      },
    ],
    claims: [
      {
        id: "CLM-DEMO-001",
        name: "Cargo damage during haulage",
        policy: "POL-DEMO-001",
        stage: "Incident",
        loss: 40000,
        deductible: 5000,
        limit: 300000,
        source: "Logistics Hub",
        description:
          "Sample cargo incident. The loss is subject to evidence and coverage assessment.",
        dispute: false,
      },
    ],
    products: PRODUCTS.map((name, i) => ({
      id: `PRD-${i + 1}`,
      name,
      jurisdiction: "Nigeria",
      rate: 1.5,
      status: "Configured" as const,
    })),
    events: [],
    notifications: [],
    notificationsRead: 0,
  };
}

// ---------------------------------------------------------------------------
// Institutional application (prototype onboarding.js and identity.js)

export type FieldType = "text" | "email" | "date" | "url" | "textarea" | "select" | "multi";
export interface AppField {
  key: string;
  label: string;
  type?: FieldType;
  options?: string[];
  required?: boolean;
}

const f = (label: string, extra: Partial<AppField> = {}): AppField => ({
  key: label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, ""),
  label,
  required: true,
  ...extra,
});

export const CAPACITY_FIELDS: Record<Family, string[]> = {
  insurer: [
    "Gross underwriting capacity",
    "Net retention",
    "Capital information",
    "Solvency information",
    "Financial reporting period",
    "Technical reserves",
    "Liquidity information",
    "Per-risk limits",
    "Aggregate exposure limits",
    "Reinsurance arrangements",
  ],
  reinsurer: [
    "Gross capacity",
    "Retention",
    "Financial strength",
    "Retrocession arrangements",
    "Treaty capability",
    "Facultative capability",
    "Counterparty requirements",
    "Risk accumulation controls",
  ],
  broker: [
    "Professional indemnity arrangements",
    "Client money arrangements",
    "Premium handling authority",
    "Insurer relationships",
    "Placement capability",
    "Commission disclosure policy",
  ],
  agent: [
    "Appointing insurer",
    "Appointment reference",
    "Distribution territory",
    "Distribution authority",
    "Premium collection authority",
    "Appointment effective date",
    "Appointment expiry date",
  ],
  mga: [
    "Appointing insurer",
    "Binding authority agreement",
    "Maximum underwriting limits",
    "Territorial scope",
    "Pricing authority",
    "Claims authority",
    "Authority expiry",
    "Termination conditions",
  ],
  pool: [
    "Lead insurer",
    "Participating insurers",
    "Capacity allocations",
    "Risk-sharing arrangements",
    "Claims responsibility",
    "Financial reporting arrangements",
  ],
  professional: [
    "Professional indemnity arrangements",
    "Geographic service coverage",
    "Qualified personnel",
    "Equipment availability",
    "Professional references",
  ],
  claims: [
    "Insurer appointments",
    "Claims administration agreement",
    "Claims authority limits",
    "Payment authority",
    "Data security arrangements",
    "Financial controls",
    "Professional indemnity arrangements",
  ],
};

export const TECHNICAL_FIELDS: Record<Family, string[]> = {
  insurer: [
    "Risk appetite",
    "Underwriting methodologies",
    "Claims management capability",
    "Actuarial arrangements",
    "Sector experience",
  ],
  reinsurer: [
    "Proportional arrangements",
    "Non-proportional arrangements",
    "Treaty underwriting methodology",
    "Facultative methodology",
    "Claims recovery procedures",
  ],
  broker: [
    "Professional qualifications",
    "Client mandate procedures",
    "Insurance class experience",
    "Complaints management",
    "Delegated binding authority",
  ],
  agent: [
    "Professional qualifications",
    "Training records",
    "Approved products",
    "Underwriting restriction",
  ],
  mga: [
    "Regulatory authorisation",
    "Reporting obligations",
    "Professional indemnity arrangements",
    "Approved insurance classes",
  ],
  pool: [
    "Legal constitution",
    "Regulatory recognition",
    "Participation agreements",
    "Underwriting authority",
    "Governance structure",
  ],
  professional: [
    "Technical qualifications",
    "Technical specialisations",
    "Practising authority",
    "Inspection, investigation or actuarial methodology",
    "Report quality assurance",
    "Sector experience",
    "Conflict management",
  ],
  claims: [
    "Claims processing procedures",
    "Delegated claims functions",
    "Insurance classes serviced",
    "Geographic coverage",
    "Complaints procedures",
  ],
};

export type Pathway = "institution" | "professional";

export interface AppStep {
  key: string;
  title: string;
  /** Fields for this step, given the answers so far. Empty for special steps. */
  fields: (values: Record<string, string>) => AppField[];
  special?: "documents" | "personnel" | "declarations" | "submit";
}

const plain = (labels: string[], required = 3) =>
  labels.map((label, i) => f(label, { required: i < required }));

export const INSTITUTION_STEPS: AppStep[] = [
  {
    key: "representative",
    title: "Authorised representative",
    fields: () =>
      plain([
        "Full legal name",
        "Job title",
        "Department",
        "Corporate email",
        "Telephone",
        "Country of residence",
        "Relationship to institution",
        "Representative authority",
        "Appointment reference",
        "Board resolution reference",
      ]),
  },
  {
    key: "classification",
    title: "Institutional classification",
    fields: () => [
      f("Institutional classification", {
        key: "classification",
        type: "select",
        options: CLASSIFICATIONS,
      }),
    ],
  },
  {
    key: "corporate",
    title: "Corporate identity",
    fields: () => [
      f("Registered legal name", { key: "legalName" }),
      f("Trading name", { key: "tradingName", required: false }),
      f("Corporate registration number", { key: "registration" }),
      f("Incorporation date", { key: "incorporationDate", type: "date" }),
      f("Country of incorporation", { key: "incorporationCountry" }),
      f("Registered office address", { key: "address" }),
      f("Corporate website", { key: "website", type: "url", required: false }),
      f("Corporate email", { key: "corporateEmail", type: "email" }),
      f("Tax registration reference", { key: "tax", required: false }),
      f("Parent company or group", { key: "parent", required: false }),
      f("Operational addresses and institutional profile", {
        key: "profile",
        type: "textarea",
        required: false,
      }),
    ],
  },
  {
    key: "regulatory",
    title: "Regulatory authorisation",
    fields: (v) => [
      f("Regulatory authority", { key: "regulator" }),
      f("Licence category", { key: "licenceCategory" }),
      f("Licence number", { key: "licence" }),
      f("Licence holder", { key: "licenceHolder", required: !v["legalName"] }),
      f("Effective date", { key: "licenceEffective", type: "date" }),
      f("Expiry date", { key: "licenceExpiry", type: "date", required: false }),
      f("Approved activities, classes and jurisdictions", { key: "regScope", type: "textarea" }),
      f("Restrictions and conditions", {
        key: "regRestrictions",
        type: "textarea",
        required: false,
      }),
      f("Other authorisations or regulatory correspondence", {
        key: "extraLicences",
        type: "textarea",
        required: false,
      }),
    ],
  },
  {
    key: "scope",
    title: "Activities and territorial scope",
    fields: () => [
      f("Proposed insurance classes (a request, not an approval)", {
        key: "products",
        type: "multi",
        options: CLASS_OPTIONS,
      }),
      f("Beldium sectors served", { key: "sectors", type: "multi", options: SECTOR_LIST }),
      f("Proposed operating territories", { key: "territories" }),
      f("Cross-border insurance activities", {
        key: "crossBorder",
        type: "select",
        options: ["Yes", "No"],
      }),
      f("Local placement, foreign authorisations and territorial restrictions", {
        key: "territorialNotes",
        type: "textarea",
        required: false,
      }),
      f("Mineral categories, asset categories and transaction sizes", {
        key: "sectorNotes",
        type: "textarea",
        required: false,
      }),
    ],
  },
  {
    key: "capacity",
    title: "Financial and operational capacity",
    fields: (v) => plain(CAPACITY_FIELDS[family(v["classification"] ?? "")]),
  },
  {
    key: "technical",
    title: "Technical competency",
    fields: (v) => plain(TECHNICAL_FIELDS[family(v["classification"] ?? "")]),
  },
  {
    key: "governance",
    title: "Governance and compliance",
    fields: () =>
      plain([
        "Shareholders and beneficial owners",
        "Directors and executive management",
        "Board structure",
        "Risk management function",
        "Compliance function",
        "Internal audit function",
        "Authorised signatories",
        "Delegated decision-making structures",
        "Conflict of interest policy",
      ]),
  },
  { key: "documents", title: "Supporting documentation", fields: () => [], special: "documents" },
  { key: "personnel", title: "Institutional personnel", fields: () => [], special: "personnel" },
  {
    key: "declarations",
    title: "Review and declarations",
    fields: () => [],
    special: "declarations",
  },
  { key: "submit", title: "Application submission", fields: () => [], special: "submit" },
];

export const PROFESSIONAL_STEPS: AppStep[] = [
  {
    key: "profession",
    title: "Professional classification",
    fields: () => [
      f("Professional classification", { key: "profession", type: "select", options: PROFESSIONS }),
    ],
  },
  {
    key: "identity",
    title: "Professional identity and qualifications",
    fields: () =>
      plain([
        "Full legal name",
        "Professional qualification",
        "Professional registration",
        "Practising authority",
        "Professional memberships",
        "Country of residence",
        "Professional indemnity arrangements",
      ]),
  },
  {
    key: "experience",
    title: "Experience and services",
    fields: () =>
      plain([
        "Relevant insurance experience",
        "Sector specialisations",
        "Geographic service coverage",
        "Professional references",
        "Proposed services",
        "Conflict of interest disclosure",
      ]),
  },
  { key: "documents", title: "Supporting documentation", fields: () => [], special: "documents" },
  {
    key: "declarations",
    title: "Review and declarations",
    fields: () => [],
    special: "declarations",
  },
  { key: "submit", title: "Application submission", fields: () => [], special: "submit" },
];

export const DECLARATIONS = [
  "The information in this application is accurate.",
  "I am authorised to submit it for the institution.",
  "The evidence is authentic.",
  "We acknowledge our regulatory obligations.",
  "We have disclosed material information and conflicts of interest.",
  "We will report material changes.",
  "We acknowledge Beldium's participation terms.",
  "We acknowledge how our data is processed.",
];

const COMMON_DOCS = [
  "Corporate registration certificate",
  "Constitutional documents",
  "Regulatory licence",
  "Tax registration evidence",
  "Ownership documentation",
  "Beneficial ownership documentation",
  "Directors and management register",
  "Authorised representative appointment",
  "Corporate governance policy",
  "Risk management policy",
  "Financial crime compliance policy",
  "Data protection policy",
  "Business continuity plan",
  "Institutional experience evidence",
];

const FAMILY_DOCS: Record<Family, string[]> = {
  insurer: [
    "Insurance operating licence",
    "Approved insurance class authorisations",
    "Audited financial statements",
    "Capital adequacy reports",
    "Solvency reports",
    "Technical reserve reports",
    "Actuarial reports",
    "Underwriting policy",
    "Risk appetite statement",
    "Delegated underwriting authority framework",
    "Reinsurance treaty documentation",
    "Claims management policy",
    "Claims reserving methodology",
    "Historical claims performance reports",
    "Investment policy",
    "Liquidity management policy",
    "Regulatory reporting evidence",
  ],
  reinsurer: [
    "Reinsurance licence",
    "Approved reinsurance classes",
    "Audited financial statements",
    "Solvency information",
    "Financial strength reports",
    "Treaty underwriting policy",
    "Facultative underwriting policy",
    "Retrocession agreements",
    "Retention framework",
    "Risk accumulation policy",
    "Counterparty risk policy",
    "Claims recovery policy",
    "Delegated authority framework",
  ],
  broker: [
    "Insurance broking licence",
    "Professional qualification certificates",
    "Professional indemnity policy",
    "Client mandate procedures",
    "Insurer relationship agreements",
    "Placement policy",
    "Commission disclosure policy",
    "Client money policy",
    "Premium handling authorisation",
    "Complaints management policy",
    "Relevant professional experience",
  ],
  agent: [
    "Agency registration",
    "Insurer appointment letters",
    "Approved product schedules",
    "Delegated distribution authority",
    "Premium collection authorisation",
    "Professional training certificates",
    "Professional indemnity documentation",
  ],
  mga: [
    "Regulatory authorisations",
    "Insurer appointment agreements",
    "Binding authority agreements",
    "Delegated authority schedules",
    "Approved insurance classes",
    "Territorial authority",
    "Professional indemnity policy",
    "Audit procedures",
    "Reporting requirements",
    "Termination provisions",
  ],
  pool: [
    "Legal constitution",
    "Participation agreements",
    "Capacity allocation",
    "Risk sharing agreements",
    "Lead insurer appointment",
    "Reinsurance arrangements",
  ],
  professional: [
    "Professional licences",
    "Professional qualification certificates",
    "Professional membership evidence",
    "Professional indemnity policies",
    "Technical competency records",
    "Relevant experience evidence",
    "Professional references",
    "Technical methodologies",
    "Sample professional reports",
    "Quality assurance procedures",
    "Confidentiality policies",
    "Conflict of interest policies",
  ],
  claims: [
    "Regulatory authorisations",
    "Insurer appointment agreements",
    "Claims administration agreements",
    "Delegated authority schedules",
    "Professional indemnity policy",
    "Audit procedures",
    "Reporting requirements",
  ],
};

const PROFESSIONAL_DOCS = [
  "Identity document",
  "Professional qualification certificates",
  "Professional membership certificate",
  "Practising licence",
  "Curriculum vitae",
  "Relevant experience evidence",
  "Professional references",
  "Professional indemnity policy",
  "Continuing professional development records",
  "Technical competency certificates",
  "Sample professional reports",
];

const MANDATORY_CORE =
  /operating licence|broking licence|Reinsurance licence|Agency registration|Professional licences|Audited financial statements|Binding authority agreements|Claims administration agreements/;

/** The documents an applicant must or may provide (prototype docRequirements). */
export function docRequirements(
  pathway: Pathway,
  values: Record<string, string>,
): { name: string; mandatory: boolean }[] {
  if (pathway === "professional")
    return PROFESSIONAL_DOCS.map((name, i) => ({ name, mandatory: i < 5 }));
  const names = [...COMMON_DOCS, ...FAMILY_DOCS[family(values["classification"] ?? "")]];
  if (values["crossBorder"] === "Yes") names.push("Foreign authorisation evidence");
  return [...new Set(names)].map((name, i) => ({
    name,
    mandatory: i < 4 || i === 7 || MANDATORY_CORE.test(name),
  }));
}

export const APPLICATION_STATUSES = [
  "Draft",
  "Submitted",
  "Intake review",
  "Incomplete",
  "Assessment in progress",
  "Additional information required",
  "Specialist review",
  "Final decision pending",
  "Conditionally approved",
  "Approved",
  "Restricted",
  "Rejected",
  "Withdrawn",
  "Suspended",
  "Reassessment required",
  "Renewal required",
] as const;

export interface Person {
  name: string;
  email: string;
  role: InsuranceRole;
}

export interface ApplicationDraft {
  pathway: Pathway;
  step: number;
  values: Record<string, string>;
  /** Document name to version count. Only names are kept, never files. */
  documents: Record<string, number>;
  personnel: Person[];
  declarations: boolean[];
  status: (typeof APPLICATION_STATUSES)[number];
  reference?: string;
  submittedAt?: string;
}

export function emptyDraft(pathway: Pathway): ApplicationDraft {
  return {
    pathway,
    step: 0,
    values: {},
    documents: {},
    personnel: [],
    declarations: DECLARATIONS.map(() => false),
    status: "Draft",
  };
}

export const stepsFor = (pathway: Pathway) =>
  pathway === "institution" ? INSTITUTION_STEPS : PROFESSIONAL_STEPS;

/** Required fields left empty in one step. */
export function missingInStep(step: AppStep, values: Record<string, string>): string[] {
  return step
    .fields(values)
    .filter((field) => field.required && !(values[field.key] ?? "").trim())
    .map((field) => field.label);
}

/** Everything that stops submission, as plain sentences. */
export function submissionGaps(d: ApplicationDraft): string[] {
  const gaps: string[] = [];
  for (const step of stepsFor(d.pathway)) {
    const missing = missingInStep(step, d.values);
    if (missing.length) gaps.push(`${step.title}: ${missing.join(", ")}`);
  }
  const docs = docRequirements(d.pathway, d.values)
    .filter((r) => r.mandatory && !d.documents[r.name])
    .map((r) => r.name);
  if (docs.length) gaps.push(`Mandatory documents missing: ${docs.join(", ")}`);
  if (!d.declarations.every(Boolean)) gaps.push("Every declaration must be confirmed.");
  return gaps;
}
