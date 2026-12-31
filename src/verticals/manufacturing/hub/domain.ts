// Manufacturing Hub rules, ported from the Manufacturing Hub v3 prototype
// (dist/app.js and dist/auth.js). Pure data and functions, so the back end
// can match them rule for rule (back end list for Leke, items 109 onward).
// The prototype's own sign in, passwords, email and MFA codes are not ported:
// manufacturers sign in with their real Beldium account.

// ---------------------------------------------------------------------------
// Workspace sections and their tabs (app.js nav)

export const HUB_SECTIONS = {
  Marketplace: [
    "Manufacturing opportunities",
    "New opportunities",
    "Draft bids",
    "Submitted bids",
    "Selected bids",
    "Commercial commitments",
    "Material procurement",
    "Procurement RFQs",
    "Consolidated quotations",
    "Procurement transactions",
    "Delivery schedules",
  ],
  Production: [
    "Manufacturing facilities",
    "Production lines",
    "Equipment",
    "Manufacturing capabilities",
    "Production planning",
    "Bills of materials",
    "Material requirements",
    "Production schedules",
    "Manufacturing orders",
    "Production batches",
    "Manufacturing execution",
    "Quality management",
    "Maintenance",
    "Production exceptions",
    "Completed production",
  ],
  Inventory: [
    "Incoming materials",
    "Material receiving",
    "Quarantine",
    "Raw materials",
    "Reserved materials",
    "Work in progress",
    "Intermediate products",
    "Finished products",
    "By-products",
    "Scrap and waste",
    "Inventory movements",
    "Inventory reconciliation",
    "Outbound deliveries",
    "Product passports",
  ],
  Intelligence: [
    "Production intelligence",
    "Capacity intelligence",
    "Material consumption",
    "Industrial demand",
    "Manufacturing yields",
    "Quality performance",
    "Equipment performance",
    "Manufacturing costs",
    "Commercial performance",
    "Environmental performance",
    "Industrial value addition",
    "Market intelligence",
  ],
  Settings: [
    "Institutional profile",
    "Manufacturing facilities",
    "Personnel",
    "Roles and permissions",
    "Delegated authority",
    "Manufacturing classifications",
    "Material master data",
    "Product master data",
    "Quality specifications",
    "Compliance records",
    "Finance integration",
    "Insurance integration",
    "Notifications",
    "Security",
    "Audit records",
  ],
} as const;
export type HubSection = keyof typeof HUB_SECTIONS;

/** Which screen a tab opens. Tabs not listed show the generic register. */
export function screenFor(section: HubSection, tab: string): HubScreen {
  if (
    section === "Marketplace" &&
    /Material procurement|Procurement RFQs|Consolidated quotations|Procurement transactions|Commercial commitments/.test(
      tab,
    )
  )
    return "procurement";
  if (section === "Marketplace" && /opportunit|bids/i.test(tab)) return "bids";
  if (
    section === "Production" &&
    /Production planning|Bills of materials|Material requirements|Production schedules|Manufacturing orders|Production batches|Manufacturing execution|Completed production/.test(
      tab,
    )
  )
    return "execution";
  if (tab === "Quality management") return "quality";
  if (/Incoming materials|Material receiving|Quarantine/.test(tab)) return "receiving";
  if (/Product passports|Outbound deliveries|Finished products/.test(tab)) return "passport";
  if (/Finance integration|Insurance integration/.test(tab)) return "integration";
  if (section === "Intelligence") return "intelligence";
  if (/facilities|Production lines|Equipment|capabilities|Maintenance/i.test(tab))
    return "facilities";
  if (tab === "Audit records") return "audit";
  return "register";
}
export type HubScreen =
  | "procurement"
  | "bids"
  | "execution"
  | "quality"
  | "receiving"
  | "passport"
  | "integration"
  | "intelligence"
  | "facilities"
  | "audit"
  | "register";

// ---------------------------------------------------------------------------
// Roles, participation and classification (auth.js)

export const HUB_ROLES = [
  "Institutional Administrator",
  "Managing Director",
  "Executive Director",
  "Manufacturing Director",
  "Chief Operating Officer",
  "Internal Auditor",
  "Plant Manager",
  "Facility Manager",
  "Production Manager",
  "Production Supervisor",
  "Maintenance Manager",
  "Manufacturing Engineer",
  "Process Engineer",
  "Chemical Engineer",
  "Industrial Engineer",
  "Materials Engineer",
  "Metallurgical Engineer",
  "Mechanical Engineer",
  "Electrical Engineer",
  "Maintenance Engineer",
  "Production Planning Manager",
  "Production Planning Officer",
  "Materials Planning Officer",
  "Production Scheduling Officer",
  "Quality Assurance Manager",
  "Quality Control Officer",
  "Laboratory Coordinator",
  "Inspection Officer",
  "Authorised Product Release Officer",
  "Procurement Manager",
  "Procurement Officer",
  "Commercial Manager",
  "Contract Manufacturing Manager",
  "Institutional Relationship Manager",
  "Authorised Commercial Signatory",
  "Inventory Manager",
  "Materials Controller",
  "Warehouse Coordinator",
  "Logistics Coordinator",
  "Dispatch Officer",
  "Environmental Officer",
  "Health and Safety Officer",
  "Sustainability Officer",
  "Industrial Safety Manager",
  "Finance Director",
  "Finance Manager",
  "Cost Accountant",
  "Treasury Officer",
  "Financial Controller",
  "System Administrator",
] as const;
export type HubRole = (typeof HUB_ROLES)[number];

export const PARTICIPATION_MODELS = [
  "Manufacturing service provider",
  "Institutional mineral buyer",
  "Dual participation",
] as const;
export type ParticipationModel = (typeof PARTICIPATION_MODELS)[number];

export const CLASSIFICATIONS = [
  "Lithium chemical manufacturing",
  "Battery component manufacturing",
  "Battery cell manufacturing",
  "Metallurgical manufacturing",
  "Industrial materials manufacturing",
  "Other manufacturing",
] as const;

export const COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Zambia",
  "United Kingdom",
  "United States",
  "China",
  "Other",
] as const;

export const RELATIONSHIPS = [
  "Founder or business owner",
  "Director",
  "Authorised institutional representative",
  "Institutional employee",
  "Technical professional",
  "Independent contracted professional",
  "Invited institutional personnel",
] as const;

/** Roles that may authorise a quality release of finished product. */
export const RELEASE_ROLES: readonly HubRole[] = [
  "Quality Assurance Manager",
  "Authorised Product Release Officer",
];

/** Independent decisions the hub reads from other services. */
export type Decisions = {
  /** Manufacturing Eligibility Record, from manufacturing compliance. */
  eligibility:
    | "Verified"
    | "Conditionally approved"
    | "Restricted"
    | "Pending independent assessment"
    | "Suspended"
    | "Not assessed";
  /** Buyer eligibility, from marketplace compliance. */
  buyer: "Verified" | "Restricted";
  /** Purchasing capacity and finance decision, from the Finance Hub. */
  finance: "Approved" | "Restricted";
  /** Coverage record, from the Insurance Hub. */
  insurance: "Covered" | "Restricted";
};

/** The signed-in professional's approved context (auth.js context and allowed). */
export type HubProfile = {
  role: HubRole;
  model: ParticipationModel;
  facility: string;
};

export function participation(model: ParticipationModel) {
  return {
    service: model !== "Institutional mineral buyer",
    buyer: model !== "Manufacturing service provider",
  };
}

/** True when the tab may be opened (auth.js allowed). */
export function tabAllowed(
  profile: HubProfile,
  decisions: Decisions,
  section: HubSection,
  tab: string,
): boolean {
  const { service, buyer } = participation(profile.model);
  const capacity = buyer && decisions.finance === "Approved";
  if (section === "Marketplace") {
    if (
      /Material procurement|Procurement RFQs|Consolidated quotations|Procurement transactions|Delivery schedules/.test(
        tab,
      )
    )
      return buyer && capacity;
    return service || (buyer && tab === "Commercial commitments");
  }
  if (section === "Production" || section === "Inventory") return service;
  if (section === "Intelligence") return true;
  return (
    profile.role === "Institutional Administrator" ||
    /Internal Auditor|Finance|System/.test(profile.role) ||
    [
      "Notifications",
      "Security",
      "Personnel",
      "Roles and permissions",
      "Delegated authority",
      "Compliance records",
    ].includes(tab)
  );
}

export function allowedTabs(
  profile: HubProfile,
  decisions: Decisions,
  section: HubSection,
): string[] {
  return HUB_SECTIONS[section].filter((t) => tabAllowed(profile, decisions, section, t));
}

// ---------------------------------------------------------------------------
// Operations state (app.js initial)

export type Facility = {
  id: string;
  name: string;
  location: string;
  status: string;
  /** Verified monthly input capacity, tonnes. */
  capacity: number;
};

export type Bid = { id: string; name: string; qty: number; price: number; status: string };
export type HubRecord = {
  id: string;
  section: string;
  tab: string;
  name: string;
  details: string;
  status: string;
};
export type HubEvent = {
  id: string;
  action: string;
  ref: string;
  before: string;
  after: string;
  role: string;
  time: string;
};

export type Ops = {
  facilities: Facility[];
  bids: Bid[];
  records: HubRecord[];
  /** Industrial demand, tonnes of spodumene concentrate at 6% Li2O, dry. */
  demand: number;
  rfq: "Draft" | "Submitted";
  commitment: "Not accepted" | "Accepted";
  received: number;
  allocated: number;
  consumed: number;
  grade: number;
  recovery: number;
  output: number;
  released: number;
  quality: "Not tested" | "Passed" | "Failed / quarantine";
  variance: number;
  dispatched: number;
  delivered: boolean;
  settled: boolean;
  stage: "Not started" | "Planned" | "Released" | "In production" | "Completed";
  planned: boolean;
  hold: boolean;
  reservation: number;
  expenses: number;
};

export type HubDb = {
  org: string;
  profile: HubProfile;
  decisions: Decisions;
  ops: Ops;
  audit: HubEvent[];
};

export function seedHub(): HubDb {
  return {
    org: "Aster Industrial Materials Ltd",
    profile: {
      role: "Institutional Administrator",
      model: "Dual participation",
      facility: "Aster Chemical Works",
    },
    decisions: {
      eligibility: "Verified",
      buyer: "Verified",
      finance: "Approved",
      insurance: "Covered",
    },
    ops: {
      facilities: [
        {
          id: "BMF-001",
          name: "Aster Chemical Works",
          location: "Ogun, Nigeria",
          status: "Operational",
          capacity: 1800,
        },
        {
          id: "BMF-002",
          name: "Aster Advanced Materials",
          location: "Kaduna, Nigeria",
          status: "Operational",
          capacity: 1200,
        },
      ],
      bids: [],
      records: [],
      demand: 1000,
      rfq: "Draft",
      commitment: "Not accepted",
      received: 0,
      allocated: 0,
      consumed: 0,
      grade: 6,
      recovery: 85,
      output: 0,
      released: 0,
      quality: "Not tested",
      variance: 0,
      dispatched: 0,
      delivered: false,
      settled: false,
      stage: "Not started",
      planned: false,
      hold: false,
      reservation: 0,
      expenses: 0,
    },
    audit: [],
  };
}

// ---------------------------------------------------------------------------
// Rules

/** Verified monthly input capacity of operational facilities, less reservations. */
export function availableCapacity(ops: Ops): number {
  return (
    ops.facilities.reduce((a, f) => a + (f.status === "Operational" ? f.capacity : 0), 0) -
    ops.reservation
  );
}

export function totalCapacity(ops: Ops): number {
  return ops.facilities.reduce((a, f) => a + f.capacity, 0);
}

/** Eligible to manufacture: verified eligibility record and an operational first facility. */
export function eligible(db: HubDb): boolean {
  // A conditional record does not open operations in the prototype either:
  // only a verified record does.
  return db.decisions.eligibility === "Verified" && db.ops.facilities[0]?.status === "Operational";
}

/** Ready to run production: eligible, with finance approved and insurance cover. */
export function readiness(db: HubDb): boolean {
  return (
    eligible(db) && db.decisions.finance === "Approved" && db.decisions.insurance === "Covered"
  );
}

/** Theoretical lithium carbonate equivalent: dry input × Li2O fraction × 2.473. */
export function lce(input: number, gradePercent: number): number {
  return ((input * gradePercent) / 100) * 2.473;
}

export function recoveredLce(input: number, gradePercent: number, recoveryPercent: number): number {
  return (lce(input, gradePercent) * recoveryPercent) / 100;
}

export const STEPS = [
  "rfq",
  "commit",
  "receive",
  "plan",
  "allocate",
  "releaseOrder",
  "start",
  "complete",
  "hold",
  "qualityResult",
  "qualityRelease",
  "dispatch",
  "delivery",
  "settle",
] as const;
export type Step = (typeof STEPS)[number];

export const JOURNEY = [
  "RFQ submitted",
  "Commitment accepted",
  "Material received",
  "Production allocated",
  "Batch completed",
  "Quality released",
  "Delivered",
  "Settled",
] as const;

export function journeyDone(ops: Ops): boolean[] {
  return [
    ops.rfq === "Submitted",
    ops.commitment === "Accepted",
    ops.received > 0,
    ops.allocated > 0,
    ops.output > 0,
    ops.released > 0,
    ops.dispatched > 0,
    ops.settled,
  ];
}

/** Why a workflow step is refused, or null (app.js action). */
export function stepRefusal(db: HubDb, step: Step, extra: { output?: number } = {}): string | null {
  const o = db.ops;
  const role = db.profile.role;
  switch (step) {
    case "rfq":
      if (!(eligible(db) && db.decisions.buyer === "Verified"))
        return "Blocked: verified eligibility and purchasing capacity required.";
      if (o.rfq === "Submitted") return "The RFQ is already submitted.";
      return null;
    case "commit":
      if (!(
        o.rfq === "Submitted" &&
        eligible(db) &&
        db.decisions.buyer === "Verified" &&
        db.decisions.finance === "Approved"
      ))
        return "Blocked: submitted RFQ, eligibility and financial readiness required.";
      if (o.commitment === "Accepted") return "The quotation is already accepted.";
      if (o.demand > availableCapacity(db.ops) + o.reservation)
        return "Blocked: verified capacity exceeded.";
      return null;
    case "receive":
      if (!(o.commitment === "Accepted" && o.variance === 0))
        return "Blocked: accepted commitment and resolved discrepancy required.";
      if (o.received) return "Shipment already received.";
      return null;
    case "plan":
      if (!(eligible(db) && o.commitment === "Accepted"))
        return "Blocked: eligibility and accepted commitment required.";
      if (o.planned) return "Production plan already exists.";
      return null;
    case "allocate":
      if (!(o.planned && o.received >= o.demand && !o.allocated))
        return "Blocked: plan, sufficient accepted lot and no prior allocation required.";
      return null;
    case "releaseOrder":
      if (!(readiness(db) && o.allocated === o.demand && o.variance === 0 && o.stage === "Planned"))
        return "Blocked: planned order, allocation, independent readiness and reconciliation required.";
      return null;
    case "start":
      if (!(o.stage === "Released" && readiness(db)))
        return "Blocked: released order and readiness required.";
      return null;
    case "complete":
      if (!(o.stage === "In production" && !o.hold && o.variance === 0))
        return "Blocked: active batch, no hold and reconciled input required.";
      if (extra.output === undefined || !(extra.output > 0))
        return "Enter the actual output in tonnes.";
      if (extra.output !== undefined && extra.output > o.consumed)
        return "Output exceeds illustrative input; record and resolve a discrepancy.";
      return null;
    case "hold":
      if (o.stage !== "In production") return "Only active batches may be placed on hold.";
      return null;
    case "qualityResult":
      if (!(o.output > 0 && !o.released)) return "Blocked: completed, unreleased output required.";
      return null;
    case "qualityRelease":
      if (!(
        RELEASE_ROLES.includes(role) &&
        o.quality === "Passed" &&
        o.variance === 0 &&
        o.output > 0 &&
        eligible(db)
      ))
        return "Blocked: verified quality approval, eligibility and reconciliation required.";
      if (o.released) return "Output already released.";
      return null;
    case "dispatch":
      if (!(o.released > 0 && o.variance === 0 && readiness(db) && !o.dispatched))
        return "Blocked: quality release and readiness required, or already dispatched.";
      return null;
    case "delivery":
      if (!(o.dispatched > 0)) return "Dispatch required.";
      return null;
    case "settle":
      if (!(o.delivered && role !== "Quality Assurance Manager" && o.variance === 0))
        return "Blocked: delivery acceptance and commercial authority required.";
      if (o.settled) return "Already settled.";
      return null;
  }
}

/** Why a manufacturing service bid is refused, or null. */
export function bidRefusal(db: HubDb, qty: number): string | null {
  if (!(qty > 0)) return "Enter the requested capacity in tonnes.";
  if (!eligible(db) || qty > availableCapacity(db.ops))
    return "Bid exceeds verified capacity or eligibility is restricted.";
  return null;
}

// ---------------------------------------------------------------------------
// Onboarding (auth.js istages and pstages)

export type StageField = {
  label: string;
  key: string;
  kind: "text" | "date" | "number" | "select";
  options?: readonly string[];
};
const t = (label: string, key: string): StageField => ({ label, key, kind: "text" });
const d = (label: string, key: string): StageField => ({ label, key, kind: "date" });
const n = (label: string, key: string): StageField => ({ label, key, kind: "number" });
const s = (label: string, key: string, options: readonly string[]): StageField => ({
  label,
  key,
  kind: "select",
  options,
});

/** "documents" and "declarations" stages have no fields of their own. */
export type Stage = {
  name: string;
  fields: StageField[];
  kind?: "documents" | "declarations" | "review";
};

export const INSTITUTION_STAGES: Stage[] = [
  {
    name: "Authorised representative",
    fields: [
      t("Representative legal name", "representative"),
      t("Appointment / authorisation reference", "authority"),
      t("Governance role", "role"),
    ],
  },
  {
    name: "Institutional classification",
    fields: [
      s("Manufacturing classification", "classification", CLASSIFICATIONS),
      t("Primary manufacturing activities", "activity"),
    ],
  },
  {
    name: "Corporate identity",
    fields: [
      t("Legal institutional name", "legal"),
      t("Corporate registration number", "registration"),
      s("Incorporation country", "jurisdiction", COUNTRIES),
      t("Headquarters address", "address"),
    ],
  },
  {
    name: "Ownership and governance",
    fields: [
      t("Ownership and beneficial ownership reference", "ownership"),
      t("Directors and governance structure", "governance"),
    ],
  },
  {
    name: "Participation model",
    fields: [
      s("Requested participation", "model", PARTICIPATION_MODELS),
      t("Commercial activities and scope", "scope"),
    ],
  },
  {
    name: "Regulatory and legal standing",
    fields: [
      t("Applicable regulatory approval and licence references", "licence"),
      t("Issuing authority", "issuer"),
      d("Expiry date", "expiry"),
    ],
  },
  {
    name: "Manufacturing facilities",
    fields: [
      t("Facility name", "facility"),
      t("Facility location", "location"),
      s("Operating status", "status", [
        "Planned",
        "Commissioning",
        "Operational",
        "Under maintenance",
      ]),
      t("Facility evidence reference", "evidence"),
    ],
  },
  {
    name: "Equipment and production lines",
    fields: [
      t("Facility name / code", "facility"),
      t("Equipment register reference", "equipment"),
      t("Production line and specifications", "line"),
    ],
  },
  {
    name: "Technical manufacturing capabilities",
    fields: [
      t("Facility / line reference", "line"),
      t("Approved or proposed process", "process"),
      t("Technical capability evidence", "competency"),
    ],
  },
  {
    name: "Input materials and finished products",
    fields: [
      t("Input materials and specifications", "materials"),
      t("Finished products and specifications", "products"),
    ],
  },
  {
    name: "Production capacity and performance",
    fields: [
      t("Facility / line reference", "line"),
      n("Declared monthly input capacity (tonnes)", "capacity"),
      t("Performance evidence reference", "evidence"),
    ],
  },
  {
    name: "Quality management infrastructure",
    fields: [
      t("Quality management system", "qms"),
      t("Laboratory and release controls", "lab"),
      t("Quality evidence reference", "evidence"),
    ],
  },
  {
    name: "Environmental and occupational safety",
    fields: [
      t("Environmental permits / evidence", "environment"),
      t("Safety plan and incident controls", "safety"),
    ],
  },
  {
    name: "Industrial demand and procurement requirements",
    fields: [
      t("Industrial demand and material volumes", "demand"),
      t("Procurement requirements", "procurement"),
    ],
  },
  {
    name: "Financial and insurance readiness",
    fields: [
      t("Financial capacity evidence reference", "finance"),
      t("Insurance evidence reference", "insurance"),
    ],
  },
  {
    name: "Professional personnel and technical competency",
    fields: [
      t("Key personnel and appointments", "personnel"),
      t("Competency evidence references", "competencies"),
    ],
  },
  { name: "Supporting documentation", fields: [], kind: "documents" },
  { name: "Declarations, review and submission", fields: [], kind: "review" },
];

export const PROFESSIONAL_STAGES: Stage[] = [
  {
    name: "Personal identity",
    fields: [
      t("Legal name", "name"),
      t("Corporate contact", "contact"),
      t("Identity evidence reference", "identity"),
    ],
  },
  {
    name: "Institutional appointment",
    fields: [
      t("Appointment type", "appointment"),
      t("Department", "department"),
      t("Designation", "designation"),
      t("Employment relationship", "employment"),
      d("Appointment date", "date"),
    ],
  },
  {
    name: "Professional role",
    fields: [
      s("Requested professional role", "role", HUB_ROLES),
      t("Responsibilities", "responsibilities"),
    ],
  },
  {
    name: "Academic qualifications",
    fields: [
      t("Institution", "school"),
      t("Qualification and field of study", "qualification"),
      d("Graduation date", "date"),
    ],
  },
  {
    name: "Professional registrations",
    fields: [
      t("Professional body or not applicable", "body"),
      t("Membership / licence reference or N/A", "ref"),
      s("Registration status", "status", ["Current", "Not applicable", "Expired"]),
    ],
  },
  {
    name: "Manufacturing experience",
    fields: [
      n("Years of experience", "years"),
      t("Specialisations and previous responsibilities", "experience"),
    ],
  },
  {
    name: "Technical competency",
    fields: [
      t("Processes / equipment competency", "process"),
      t("Materials and product competency", "material"),
      t("Training / evidence reference", "evidence"),
    ],
  },
  {
    name: "Facility and production line assignment",
    fields: [
      s("Requested facility", "facility", ["Aster Chemical Works", "Aster Advanced Materials"]),
      s("Production line", "line", ["LINE-001", "LINE-002", "Not applicable"]),
    ],
  },
  {
    name: "Delegated authority",
    fields: [
      t("Proposed activities", "activities"),
      t("Authority limits, restrictions and supervision", "limits"),
    ],
  },
  { name: "Supporting documentation", fields: [], kind: "documents" },
  { name: "Confidentiality and professional declarations", fields: [], kind: "declarations" },
  { name: "Review and submission", fields: [], kind: "review" },
];

/** Evidence a stage 17 (institution) or stage 10 (professional) document list must cover (auth.js docs). */
export function requiredDocuments(kind: "institution" | "professional", role: string): string[] {
  if (kind === "institution")
    return [
      "Corporate registration",
      "Representative authority",
      "Facility evidence",
      "Regulatory evidence",
      "Quality evidence",
      "Finance / insurance evidence",
    ];
  if (/Quality/.test(role))
    return ["Appointment", "Identity", "Quality competency", "Release authority"];
  if (/Engineer|Production|Plant|Maintenance/.test(role))
    return ["Appointment", "Identity", "Technical qualification", "Competency evidence"];
  return ["Appointment", "Identity", "Delegated authority"];
}

export const APPLICATION_STATUSES = [
  "Draft",
  "Pending independent assessment",
  "Additional information required",
  "Approved",
  "Conditionally approved",
  "Suspended",
  "Deferred",
  "Declined",
  "Withdrawn",
] as const;

/**
 * What each compliance decision does to the institution's application and to its
 * eligibility here (back end list v1.2, item 114). Only Approved opens the hub.
 */
export const INSTITUTION_DECISIONS: Record<
  string,
  { application: (typeof APPLICATION_STATUSES)[number]; eligibility: Decisions["eligibility"] }
> = {
  Approved: { application: "Approved", eligibility: "Verified" },
  "Conditionally approved": {
    application: "Conditionally approved",
    eligibility: "Conditionally approved",
  },
  Restricted: { application: "Suspended", eligibility: "Restricted" },
  Deferred: { application: "Deferred", eligibility: "Restricted" },
  Declined: { application: "Declined", eligibility: "Restricted" },
  "Additional information required": {
    application: "Additional information required",
    eligibility: "Pending independent assessment",
  },
};

export const PROFESSIONAL_DECISIONS = [
  "Approved",
  "Conditionally approved",
  "Additional information required",
  "Suspended",
] as const;

export const ACCESS_PATHS = [
  [
    "new",
    "Register a new manufacturing institution",
    "Create an institutional identity and submit for independent assessment.",
  ],
  [
    "existing",
    "Access an existing Beldium institution",
    "Reuse your verified corporate identity and ask for a manufacturing sector extension.",
  ],
  [
    "join",
    "Join an existing manufacturing institution",
    "Ask for institutional membership and professional assessment.",
  ],
  [
    "invite",
    "Accept an institutional invitation",
    "Validate a nomination before professional onboarding.",
  ],
] as const;

export const fmt = (v: number, unit = "t") =>
  `${v.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${unit}`;
