// Professional access for manufacturing compliance personnel, ported from the
// Manufacturing Compliance Hub v3 prototype (dist/access.js, "Professional
// Access version 2"). Pure rules and seed data. The prototype's own sign in,
// passwords, email codes and MFA are not ported: Beldium's real sign in and
// two step verification replace them. What stays is who may review, approve,
// restrict and assign professionals, and what each professional may see.

import {
  APPROVER,
  AUDITOR,
  COMPETENCY_OFFICER,
  FACILITY_INSPECTOR,
  HEAD,
  INTAKE,
  MONITORING_OFFICER,
  APPEALS_OFFICER,
  ROLES,
  ROLE_AREAS,
  SECTIONS,
  type RegisterKey,
  type Rec,
  type Role,
} from "./domain";

export const STAGES = [
  "Personal identity",
  "Institutional affiliation and appointment",
  "Professional role and assessment classification",
  "Academic qualifications",
  "Professional registrations and licences",
  "Manufacturing industry experience",
  "Industrial inspection and assessment experience",
  "Engineering and technical competency",
  "Manufacturing process and material competency",
  "Specialist assessment methodology",
  "Jurisdictional competency",
  "Supporting documentation",
  "Independence and conflict-of-interest declarations",
  "Confidentiality and professional conduct",
  "Delegated assessment authority",
  "Review and final submission",
] as const;
/** The index of the last stage, the review and submission. */
export const REVIEW_STAGE = STAGES.length - 1;

export const CLASSIFICATIONS = [
  "Beldium compliance personnel",
  "Independent industrial assessor",
  "External assessment institution",
  "Authorised auditor",
] as const;
export type Classification = (typeof CLASSIFICATIONS)[number];

export const AUTHORITIES = [
  "Assessment recommendation only",
  "Intake and documentation",
  "Facility inspection",
  "Equipment assessment",
  "Technical competency assessment",
  "Capacity assessment",
  "Quality assessment",
  "Monitoring and corrective actions",
  "Read-only audit",
  "Independent eligibility approval",
] as const;

export type FieldKind = "text" | "textarea" | "date" | "number" | "select" | "check" | "readonly";
export type StageField = {
  label: string;
  key: string;
  kind: FieldKind;
  options?: readonly string[];
};
const f = (
  label: string,
  key: string,
  kind: FieldKind = "text",
  options?: readonly string[],
): StageField => (options ? { label, key, kind, options } : { label, key, kind });

/** The fields of stages 1 to 15 (access.js stageFields). Stage 16 is the review. */
export const STAGE_FIELDS: StageField[][] = [
  [
    f("Legal name", "legalName"),
    f("Nationality", "nationality"),
    f("Country of residence", "residence"),
    f("Professional contact", "contact"),
    f("Identity document reference", "identityEvidence"),
  ],
  [
    f("Institutional affiliation", "institution"),
    f("Appointment classification", "appointmentType", "select", [
      "Permanent employment",
      "Temporary appointment",
      "Contracted specialist",
      "Independent assessor",
      "External institutional nominee",
      "Authorised auditor",
    ]),
    f("Designation / department", "designation"),
    f("Appointment date", "appointmentDate", "date"),
    f("Appointment evidence reference", "appointmentEvidence"),
    f("Appointment scope", "appointmentScope", "textarea"),
  ],
  [
    f("Proposed professional role", "role", "readonly"),
    f("Assessment classification", "classification", "readonly"),
    f("Requested assessment category", "category"),
    f("Technical discipline", "discipline"),
  ],
  [
    f("Academic qualification", "qualification"),
    f("Discipline", "academicDiscipline"),
    f("Awarding institution", "awardingInstitution"),
    f("Qualification date", "qualificationDate", "date"),
    f("Certificate reference", "qualificationEvidence"),
  ],
  [
    f("Professional registration or licence", "registration"),
    f("Registration body", "registrationBody"),
    f("Registration jurisdiction", "registrationJurisdiction"),
    f("Expiry date", "registrationExpiry", "date"),
    f("Continuing professional development", "cpd", "textarea"),
    f("Registration evidence reference", "registrationEvidence"),
  ],
  [
    f("Years of manufacturing experience", "years", "number"),
    f("Employment history", "employment", "textarea"),
    f("Manufacturing classifications", "manufacturingClass"),
    f("Facility / equipment / production line experience", "industrialExperience", "textarea"),
    f("Project reference", "projectRef"),
  ],
  [
    f("Years of assessment experience", "assessmentYears", "number"),
    f("Inspection or assessment categories", "inspectionCategory"),
    f(
      "Relevant facility, equipment or production line assessments",
      "inspectionExperience",
      "textarea",
    ),
    f("Sample assessment report reference", "reportRef"),
  ],
  [
    f("Engineering discipline", "engineeringDiscipline"),
    f("Technical competency scope", "technicalScope", "textarea"),
    f("Equipment and utility competency", "equipmentCompetency"),
    f("Production line / technical limitations", "technicalLimitations", "textarea"),
    f("Technical competency evidence", "technicalEvidence"),
  ],
  [
    f("Manufacturing process competency", "process"),
    f("Material classification competency", "material"),
    f("Product specification competency", "product"),
    f("Process / material limitations", "processLimits", "textarea"),
    f("Evidence reference", "processEvidence"),
  ],
  [
    f("Specialist assessment methodology", "methodology", "textarea"),
    f("Inspection and evidence verification approach", "verificationMethod", "textarea"),
    f("Applicable standards and risk method", "standards"),
    f("Methodology evidence reference", "methodEvidence"),
  ],
  [
    f("Requested jurisdiction", "jurisdiction"),
    f("Regulatory familiarity", "regulatoryFamiliarity", "textarea"),
    f("Cross-border limitations", "crossBorder"),
    f("Jurisdiction evidence reference", "jurisdictionEvidence"),
  ],
  [
    f("CV reference", "cv"),
    f("Qualifications / licence evidence reference", "qualificationDoc"),
    f("Role-specific supporting evidence", "specialistDoc"),
    f("Appointment / identity evidence reference", "appointmentDoc"),
  ],
  [
    f("Conflict-of-interest declaration", "conflict", "select", [
      "No conflict declared",
      "Potential conflict declared",
    ]),
    f(
      "Applicant relationships or conflicts (write None if not applicable)",
      "relationships",
      "textarea",
    ),
    f("I declare that I am independent of the institutions I may assess", "independence", "check"),
  ],
  [
    f("I will keep confidential and proprietary evidence confidential", "confidentiality", "check"),
    f("I will follow Beldium's professional conduct rules", "conduct", "check"),
    f("Confidentiality notes", "conductNotes", "textarea"),
  ],
  [
    f("Proposed delegated assessment authority", "authority", "select", AUTHORITIES),
    f("Requested scope and limitations", "authorityScope", "textarea"),
    f("Supervision requirement", "supervision", "select", [
      "Independent",
      "Supervised assessment requested",
    ]),
  ],
];

/** The eight checks a reviewer confirms before recommending a professional. */
export const REVIEW_GATES = [
  "Identity",
  "Appointment",
  "Qualifications and licences",
  "Industrial and inspection experience",
  "Technical, process and material competency",
  "Jurisdiction",
  "Independence and confidentiality",
  "Delegated authority",
] as const;

export const RECOMMENDATIONS = [
  "Recommend approval",
  "Recommend conditional approval",
  "Additional evidence required",
  "Declined",
] as const;

export const PROTECTIVE_ACTIONS = [
  "Expired",
  "Suspended",
  "Revoked",
  "Additional evidence required",
] as const;

export const PRELIMINARY_OUTCOMES = [
  "Approved for onboarding",
  "Additional information required",
  "Deferred",
  "Declined",
] as const;

export type AccountStatus =
  | "Draft"
  | "Pending assessment"
  | "Awaiting independent approval"
  | "Approved"
  | "Conditionally approved"
  | "Additional evidence required"
  | "Entitlement required"
  | "Declined"
  | "Expired"
  | "Suspended"
  | "Revoked";

export type StageData = Record<string, string>;

export type Account = {
  id: string;
  name: string;
  email: string;
  role: Role;
  classification: Classification;
  institution: string;
  institutionId?: string;
  externalAdmin?: boolean;
  status: AccountStatus;
  /** Index of the stage being worked on, 0 to 15. */
  stage: number;
  /** Saved stages by index. A stage is complete once it is here. */
  data: Record<number, StageData>;
  entitlement: boolean;
  jurisdiction: string;
  process: string;
  material: string;
  /** Record ids this professional is assigned to. Empty means role scope. */
  assignment: string[];
  version: number;
  validUntil?: string;
  supervisor?: string;
  reviewer?: string;
  recommendation?: string;
  reviewFindings?: string;
  request?: string;
  invitation?: string;
  /** True for the signed-in person's own application, held in this browser. */
  mine?: boolean;
};

export type Invitation = {
  id: string;
  token: string;
  name: string;
  email: string;
  role: Role;
  institution: string;
  classification: Classification;
  jurisdiction: string;
  scope: string;
  authority: string;
  expiry: string;
  status: "Issued" | "Accepted" | "Revoked";
  issuer: string;
};

export type AccessRequest = {
  id: string;
  name: string;
  email: string;
  institution: string;
  classification: Classification;
  role: Role;
  discipline: string;
  industry: string;
  inspection: string;
  jurisdiction: string;
  evidence: string;
  reason: string;
  status: string;
  decisionReason?: string;
  invitation?: string;
};

export type ExternalInstitution = {
  id: string;
  name: string;
  email: string;
  jurisdiction: string;
  registration?: string;
  accreditation: string;
  expiry?: string;
  scope: string;
  technicalScope?: string;
  independence?: string;
  status: "Pending assessment" | "Awaiting independent approval" | "Approved" | "Declined";
  reviewer?: string;
  eligibilityId?: string;
};

/** Professional Eligibility and Authority Record, issued on approval. */
export type Pear = {
  id: string;
  person: string;
  name: string;
  scope: string;
  authority: string;
  jurisdiction: string;
  status: string;
  validUntil: string;
  approver: string;
  version: number;
  reason: string;
};

export type Assignment = {
  id: string;
  person: string;
  facility: string;
  category: string;
  jurisdiction: string;
  process: string;
  material: string;
  status: "Accepted" | "Reassignment required";
};

export type AccessHistory = {
  id: string;
  action: string;
  target: string;
  actor: string;
  reason: string;
  time: string;
};

export type AccessDb = {
  accounts: Account[];
  invitations: Invitation[];
  requests: AccessRequest[];
  institutions: ExternalInstitution[];
  records: Pear[];
  assignments: Assignment[];
  history: AccessHistory[];
  /** The practice person the signed-in user is working as. */
  actingAs: string;
};

// ---------------------------------------------------------------------------
// Rules

/** True when the professional may open the workspace (access.js validAccess). */
export function validAccess(a: Account | undefined, today = new Date()): a is Account {
  return (
    !!a &&
    a.entitlement &&
    (a.status === "Approved" || a.status === "Conditionally approved") &&
    (!a.validUntil || new Date(a.validUntil) >= today)
  );
}

/** May administer professional access: head, competency officer, approver. */
export function accessAdmin(a: Account | undefined): boolean {
  return (
    validAccess(a) && !a.externalAdmin && [HEAD, COMPETENCY_OFFICER, APPROVER].includes(a.role)
  );
}

export function isHead(a: Account | undefined): boolean {
  return accessAdmin(a) && a!.role === HEAD;
}

export type Nav = Partial<
  Record<
    | "Overview"
    | "Applications"
    | "Assessments"
    | "Institutions"
    | "Monitoring"
    | "Settings"
    | "Access",
    readonly string[]
  >
>;

const PERSONAL_SETTINGS = [
  "Personal profile",
  "Professional qualifications",
  "Institutional appointments",
  "Professional eligibility",
  "Supporting evidence",
  "Delegated authority",
  "Assigned assessments",
  "Notifications",
  "Security",
] as const;

/** The sections and tabs a professional may open (access.js allowedNav). */
export function allowedNav(a: Account | undefined): Nav {
  if (!validAccess(a) || a.externalAdmin) return {};
  if (a.role === HEAD)
    return { Overview: ["Compliance overview"], ...SECTIONS, Access: ["Professional access"] };
  if (a.role === AUDITOR)
    return {
      Overview: ["Read-only audit"],
      Settings: [
        "Audit records",
        "Personal profile",
        "Professional eligibility",
        "Notifications",
        "Security",
      ],
    };
  const m: Nav = { Overview: ["Assigned responsibilities"], Settings: PERSONAL_SETTINGS };
  if (accessAdmin(a)) m.Access = ["Professional access"];
  const areas = ROLE_AREAS[a.role];
  if (areas?.length) m.Assessments = areas;
  if (a.role === INTAKE) m.Applications = SECTIONS.Applications;
  if (a.role === FACILITY_INSPECTOR) m.Institutions = ["Manufacturing facility register"];
  if (a.role === ROLES[6] || a.role === ROLES[10])
    m.Institutions = ["Equipment register", "Production line register"];
  if (a.role === MONITORING_OFFICER || a.role === APPEALS_OFFICER)
    m.Monitoring = SECTIONS.Monitoring;
  return m;
}

/** True when the professional may see this register row (access.js scoped). */
export function inScope(
  a: Account | undefined,
  key: RegisterKey,
  x: Rec,
  assessments: readonly Rec[],
): boolean {
  if (!validAccess(a)) return false;
  if (a.role === HEAD && !a.externalAdmin) return true;
  if (a.role === AUDITOR) return key === "audit";
  if (a.classification === "Independent industrial assessor" || a.assignment.length)
    return a.assignment.includes(x.id);
  const areas = ROLE_AREAS[a.role] ?? [];
  const idx = ROLES.indexOf(a.role);
  if (key === "assessments") return areas.includes(x.name) || idx === 20 || idx === 21;
  if (key === "evidence")
    return assessments.some((y) => y.evidence === x.id && areas.includes(y.name));
  if (key === "applications") return idx === 1 || idx === 21;
  if (key === "facilities") return idx === 5;
  if (key === "equipment" || key === "lines") return [6, 10, 11].includes(idx);
  if (key === "monitoring" || key === "corrective" || key === "appeals")
    return idx === 22 || idx === 23;
  if (key === "decisions") return idx === 21;
  return false;
}

/** Why a reviewer's recommendation is refused, or null (access.js recommendProfessional). */
export function recommendRefusal(
  actor: Account | undefined,
  x: Account,
  outcome: string,
  gates: readonly string[],
): string | null {
  if (!accessAdmin(actor) || ![HEAD, COMPETENCY_OFFICER].includes(actor!.role))
    return "Independent review authority required.";
  if (x.id === actor!.id) return "You cannot review your own application.";
  if (x.status !== "Pending assessment")
    return "Only an application pending assessment can be reviewed.";
  if (outcome.startsWith("Recommend")) {
    if (STAGES.slice(0, REVIEW_STAGE).some((_, i) => !x.data[i]))
      return "Complete the professional dossier before recommendation.";
    if (REVIEW_GATES.some((g) => !gates.includes(g)))
      return "All mandatory independent verification gates are required.";
    if (x.data[12]?.["conflict"] === "Potential conflict declared")
      return "Conflict requires independent reassignment or resolution before recommendation.";
  }
  return null;
}

/** Why an approver's decision is refused, or null (access.js approveProfessional). */
export function approveRefusal(
  actor: Account | undefined,
  x: Account,
  input: { outcome: string; authority: string; validUntil: string; supervisor: string },
  accounts: readonly Account[],
  today = new Date(),
): string | null {
  if (
    !validAccess(actor) ||
    actor.role !== APPROVER ||
    x.id === actor.id ||
    x.reviewer === actor.id ||
    x.status !== "Awaiting independent approval"
  )
    return "Independent delegated approval required; self-approval prohibited.";
  if (
    input.outcome === "Conditionally approved" &&
    !accounts.some((y) => y.id === input.supervisor && validAccess(y, today) && y.id !== x.id)
  )
    return "An approved independent supervisor is required.";
  if (
    (input.outcome === "Approved" || input.outcome === "Conditionally approved") &&
    !(new Date(input.validUntil) > today)
  )
    return "Eligibility validity must be in the future.";
  if (input.authority.toLowerCase().includes("eligibility approval") && x.role !== APPROVER)
    return "Final approval authority cannot be granted to a technical assessor.";
  return null;
}

export function approveOptions(x: Account): string[] {
  return x.recommendation === "Recommend conditional approval"
    ? ["Conditionally approved", "Declined", "Additional evidence required"]
    : ["Approved", "Conditionally approved", "Declined", "Additional evidence required"];
}

/** Why a scoped facility assignment is refused, or null (access.js createAssignment). */
export function assignmentRefusal(
  actor: Account | undefined,
  x: Account | undefined,
  input: {
    facility: string;
    jurisdiction: string;
    process: string;
    material: string;
    conflict: string;
  },
  db: AccessDb,
): string | null {
  if (!isHead(actor)) return "Assignment authority required.";
  if (
    !x ||
    !validAccess(x) ||
    x.jurisdiction !== input.jurisdiction ||
    x.process !== input.process ||
    x.material !== input.material ||
    input.conflict !== "No conflict" ||
    x.data[12]?.["conflict"] === "Potential conflict declared"
  )
    return "Assignment blocked: eligibility, jurisdiction, process, material or independence mismatch.";
  if (
    x.status === "Conditionally approved" &&
    !db.accounts.some((y) => y.id === x.supervisor && validAccess(y))
  )
    return "Approved supervisor required.";
  if (
    db.assignments.some(
      (y) => y.person === x.id && y.facility === input.facility && y.status === "Accepted",
    )
  )
    return "Assignment already exists.";
  return null;
}

/** Why an invitation cannot be issued, or null (access.js makeInvitation). */
export function invitationRefusal(
  db: AccessDb,
  input: { email: string; expiry: string },
  today = new Date(),
): string | null {
  const email = input.email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Enter a valid email address.";
  if (db.accounts.some((a) => a.email.toLowerCase() === email))
    return "This person already has a Beldium identity. Ask them to request entitlement instead.";
  if (db.invitations.some((i) => i.email.toLowerCase() === email && i.status === "Issued"))
    return "An active invitation already exists for this email.";
  if (!(new Date(input.expiry) >= today)) return "Choose an expiry date in the future.";
  return null;
}

/** True when the profile's 15 stages are all saved. */
export function dossierComplete(a: Account): boolean {
  return STAGES.slice(0, REVIEW_STAGE).every((_, i) => !!a.data[i]);
}

/** Values a stage field starts with, taken from earlier stages or the profile. */
export function stageDefault(a: Account, key: string): string {
  for (const d of Object.values(a.data)) if (d[key]) return d[key]!;
  const profile: Record<string, string> = {
    legalName: a.name,
    institution: a.institution,
    role: a.role,
    classification: a.classification,
    jurisdiction: a.jurisdiction,
    process: a.process,
    material: a.material,
  };
  return profile[key] ?? "";
}

// ---------------------------------------------------------------------------
// Seed

function person(
  id: string,
  name: string,
  email: string,
  role: number,
  status: AccountStatus = "Approved",
  extras: Partial<Account> = {},
): Account {
  return {
    id,
    name,
    email,
    role: ROLES[role]!,
    classification: CLASSIFICATIONS[0],
    institution: "Beldium Manufacturing Compliance",
    status,
    stage: status === "Draft" ? 0 : REVIEW_STAGE,
    data: {},
    entitlement: status === "Approved" || status === "Conditionally approved",
    jurisdiction: "Nigeria",
    process: "Lithium chemical manufacturing",
    material: "Verified lithium concentrate",
    assignment: [],
    version: 1,
    ...extras,
  };
}

/** Fills the stages a seeded applicant has already saved, with sample values. */
function fillStages(a: Account, upTo: number): Account {
  const data: Record<number, StageData> = {};
  for (let i = 0; i < upTo; i++) {
    const d: StageData = {};
    for (const field of STAGE_FIELDS[i]!) {
      d[field.key] =
        field.kind === "select"
          ? field.options![0]!
          : field.kind === "check"
            ? "yes"
            : field.kind === "date"
              ? "2027-12-31"
              : field.kind === "number"
                ? "5"
                : stageDefault({ ...a, data: {} }, field.key) ||
                  `Sample ${field.label.toLowerCase()}`;
    }
    data[i] = d;
  }
  return { ...a, data };
}

/** Practice people working in each role, so the screens can show scope rules. */
export function seedAccess(): AccessDb {
  const accounts: Account[] = [
    person("P-001", "Alex Morgan", "head@beldium.example", 0),
    person("P-002", "Jordan Wells", "reviewer@beldium.example", 16),
    person("P-003", "Casey Stone", "approver@beldium.example", 21),
    person("P-004", "Riley Reed", "inspector@beldium.example", 5, "Approved", {
      classification: "Independent industrial assessor",
      institution: "Meridian Industrial Assurance Ltd",
      assignment: ["FAC-001", "MAS-FAC-001", "EVD-FAC-001"],
      institutionId: "EXT-001",
    }),
    person("P-005", "Dara Lane", "chemical@beldium.example", 8, "Approved", {
      assignment: ["MAS-007", "EVD-007", "CAP-001"],
    }),
    person("P-006", "Cameron Vale", "capacity@beldium.example", 11),
    person("P-007", "Morgan Lake", "auditor@beldium.example", 25, "Approved", {
      classification: "Authorised auditor",
    }),
    person("P-008", "Remy Brooks", "institution@beldium.example", 0, "Approved", {
      classification: "External assessment institution",
      institution: "Meridian Industrial Assurance Ltd",
      institutionId: "EXT-001",
      externalAdmin: true,
    }),
    person("P-009", "Avery Quinn", "existing@beldium.example", 12, "Entitlement required", {
      institution: "Beldium Quality and Control",
      entitlement: false,
      stage: 0,
    }),
    person("P-010", "Sam River", "junior@beldium.example", 5, "Conditionally approved", {
      classification: "Independent industrial assessor",
      assignment: ["FAC-001", "MAS-FAC-001", "EVD-FAC-001"],
      supervisor: "P-004",
    }),
    fillStages(
      person("P-011", "Taylor Grey", "pending@beldium.example", 5, "Pending assessment", {
        entitlement: false,
      }),
      REVIEW_STAGE,
    ),
    person("P-012", "Jamie West", "expired@beldium.example", 6, "Expired", { entitlement: false }),
    person("P-013", "Devin Sky", "suspended@beldium.example", 8, "Suspended", {
      entitlement: false,
    }),
    person("P-014", "Robin Bell", "revoked@beldium.example", 5, "Revoked", { entitlement: false }),
    fillStages(
      person("P-015", "Parker Ellis", "draft@beldium.example", 5, "Draft", {
        entitlement: false,
        stage: 3,
      }),
      3,
    ),
    fillStages(
      person("P-016", "Ellis Cole", "evidence@beldium.example", 5, "Additional evidence required", {
        entitlement: false,
        stage: 11,
        request: "Provide an inspection report reference.",
      }),
      REVIEW_STAGE,
    ),
  ];
  // Practice people for the roles the prototype seeds nobody in, so every
  // role can be tried from the "Working as" picker.
  const seeded = new Set(accounts.filter((a) => validAccess(a)).map((a) => a.role));
  ROLES.forEach((role, i) => {
    if (!seeded.has(role))
      accounts.push(
        person(
          `P-R${String(i).padStart(2, "0")}`,
          `Practice ${role}`,
          `role${i}@beldium.example`,
          i,
        ),
      );
  });

  return {
    accounts,
    invitations: [
      {
        id: "INV-001",
        token: "BEL-MFG-2027",
        name: "Jamie Hart",
        email: "invite@beldium.example",
        role: FACILITY_INSPECTOR,
        institution: "Beldium Manufacturing Compliance",
        classification: CLASSIFICATIONS[0],
        jurisdiction: "Nigeria",
        scope: "Facility inspection",
        authority: "Technical recommendation only",
        expiry: "2030-12-31",
        status: "Issued",
        issuer: "P-001",
      },
      {
        id: "INV-002",
        token: "BEL-ENG-2027",
        name: "Lee Rivers",
        email: "engineer@beldium.example",
        role: ROLES[8],
        institution: "Meridian Industrial Assurance Ltd",
        classification: "Independent industrial assessor",
        jurisdiction: "Nigeria",
        scope: "Lithium chemical manufacturing",
        authority: "Technical recommendation only",
        expiry: "2030-12-31",
        status: "Issued",
        issuer: "P-001",
      },
    ],
    requests: [],
    institutions: [
      {
        id: "EXT-001",
        name: "Meridian Industrial Assurance Ltd",
        email: "institution@beldium.example",
        jurisdiction: "Nigeria",
        scope: "Industrial facility inspection",
        accreditation: "Sample accreditation reference · facility inspection only",
        status: "Approved",
      },
    ],
    records: [],
    assignments: [
      {
        id: "ASN-001",
        person: "P-004",
        facility: "FAC-001",
        category: "Facility verification",
        jurisdiction: "Nigeria",
        process: "Lithium chemical manufacturing",
        material: "Verified lithium concentrate",
        status: "Accepted",
      },
    ],
    history: [],
    actingAs: "P-001",
  };
}
