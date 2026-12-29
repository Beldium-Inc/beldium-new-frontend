import * as React from "react";

import {
  applicableRequirements,
  allMethods,
  emptyApplication,
  emptyEvidence,
  now,
  rid,
  type OperatorAccount,
  type OperatorApplication,
  type PracticeDb,
  type ReviewerProfile,
} from "./data";

// Practice records for the processing screens the back end does not serve yet.
// They live in this browser's localStorage, on this site only: a registration
// made on processing.beldium.com is not visible to a reviewer on
// compliance.beldium.com until the API holds it. Every page that reads this
// store shows the PracticeBanner. No passwords or files are stored.

export const STORE_KEY = "beldium-processing-practice-v1";
const CHANGE_EVENT = "beldium-processing-practice-change";

/** The signed-in processing company's own practice registration. */
export const SELF_ID = "self";

/** The sample processing company that gives the review desk something to work on. */
export const SAMPLE_ID = "sample-ilesa";

const ALL_SCOPE = [
  "Corporate registration",
  "Processing authorizations",
  "Facility documentation",
  "Equipment and technical capability",
  "Environmental controls",
  "Occupational health and safety",
  "Quality and process controls",
  "Material traceability",
] as ReviewerProfile["scope"];

function sampleReviewer(
  p: Pick<ReviewerProfile, "email" | "name" | "role" | "scope">,
): ReviewerProfile {
  return {
    phone: "+234 803 000 0000",
    title: p.role,
    employer: "Beldium Inc.",
    sector: "Processing — National",
    supervisor: "Director, Compliance",
    personnelRef: `BPC-PER-${p.email.slice(0, 3).toUpperCase()}`,
    ...p,
  };
}

/** The sample company: Ilesa Mineral Processing Ltd, submitted for review. */
function sampleApplication(account: OperatorAccount): OperatorApplication {
  const app = emptyApplication(account);
  app.orgRef = "BPC-ORG-ILS01";
  app.organization = {
    company: account.company,
    cac: "RC 1482093",
    tin: "21948377-0001",
    address: "KM 4 Ilesa–Ife Road",
    state: "Osun",
    lga: "Ilesa East",
    email: "info@ilesaminerals.demo",
    phone: "+234 802 555 0192",
    year: "2014",
    type: "Private limited company",
    description: "Crushing, screening and gravity concentration of tin and columbite ores.",
  };
  app.representative = {
    name: "Kunle Adebayo",
    title: "Managing Director",
    email: account.email,
    phone: account.phone,
    relationship: "Director",
    signatory: "yes",
  };
  app.officers = [
    { role: "Plant Manager", name: "Bisi Olaniyan", email: "bisi@ilesaminerals.demo" },
    { role: "HSE Officer", name: "Emeka Nwosu", email: "emeka@ilesaminerals.demo" },
  ];
  app.services = {
    primary: "Crushing",
    secondary: ["Screening", "Gravity separation"],
    minerals: ["Tin (cassiterite)", "Columbite / Tantalite"],
    feedstock: "Run-of-mine ore",
    inputForm: "Lump ore ≤ 400 mm",
    outputForm: "Concentrate",
    states: "Osun, Ekiti",
    customers: "Artisanal cooperatives, mine owners",
    model: "Toll processing",
    duration: "3–5 days",
    capacity: "1,200 t / month (declared)",
  };
  app.facilities = [
    {
      ref: "BPC-FAC-ILS-A",
      name: "Ilesa Plant A",
      address: "KM 4 Ilesa–Ife Road",
      state: "Osun",
      lga: "Ilesa East",
      tenure: "Owned",
      type: "Crushing & concentration plant",
      status: "Operational",
      minerals: ["Tin (cassiterite)", "Columbite / Tantalite"],
      methods: ["Crushing", "Screening", "Gravity separation"],
      capacity: "900",
      unit: "tonnes / month",
      hours: "07:00–19:00, Mon–Sat",
      manager: "Bisi Olaniyan",
      contact: "+234 802 555 0193",
    },
    {
      ref: "BPC-FAC-ILS-B",
      name: "Ijebu-Jesa Screening Yard",
      address: "Ijebu-Jesa Industrial Layout",
      state: "Osun",
      lga: "Oriade",
      tenure: "Leased",
      type: "Screening yard",
      status: "Commissioning",
      minerals: ["Tin (cassiterite)"],
      methods: ["Screening"],
      capacity: "300",
      unit: "tonnes / month",
      hours: "08:00–17:00",
      manager: "Bisi Olaniyan",
      contact: "+234 802 555 0194",
    },
  ];
  app.equipment = [
    {
      id: "EQ-1",
      facility: "BPC-FAC-ILS-A",
      category: "Crushers",
      name: "Primary jaw crusher",
      manufacturer: "Metso",
      model: "C80",
      throughput: "40",
      unit: "t/h",
      condition: "Good",
      maintenance: "In-house, monthly",
      inspected: true,
      calibrated: false,
      available: "Available",
    },
    {
      id: "EQ-2",
      facility: "BPC-FAC-ILS-A",
      category: "Concentrators",
      name: "Shaking table x3",
      manufacturer: "Local fabrication",
      model: "ST-6S",
      throughput: "2",
      unit: "t/h",
      condition: "Fair",
      maintenance: "Contractor, quarterly",
      inspected: false,
      calibrated: false,
      available: "Available",
    },
    {
      id: "EQ-3",
      facility: "BPC-FAC-ILS-A",
      category: "Weighing systems",
      name: "Weighbridge",
      manufacturer: "Avery",
      model: "WB-60",
      throughput: "60",
      unit: "t",
      condition: "Good",
      maintenance: "Contractor",
      inspected: true,
      calibrated: true,
      available: "Available",
    },
  ];
  applicableRequirements(allMethods(app)).forEach((r, i) => {
    app.compliance[r.id] = "Applicable";
    app.evidence[r.id] = {
      ...emptyEvidence(),
      reference: `${r.id.toUpperCase()}/2026/0${10 + ((i * 7) % 90)}`,
      authority: r.authority ?? "",
      issue: "2026-03-14",
      expiry: r.id === "eia" ? "2026-12-31" : "",
      facility: r.perFacility ? "BPC-FAC-ILS-A" : "",
      filename: `${r.id}-ilesa.pdf`,
      complete: r.id !== "calib",
    };
  });
  app.declarations = { accuracy: true, authority: true, notApproval: true };
  app.status = "Submitted";
  app.reference = "BPC-APP-2026-0418";
  app.submittedAt = "2026-10-20T10:22:00Z";
  app.step = 7;
  return app;
}

const SAMPLE_ACCOUNT: OperatorAccount = {
  id: SAMPLE_ID,
  first: "Kunle",
  last: "Adebayo",
  email: "kunle@ilesaminerals.demo",
  phone: "+234 802 555 0192",
  company: "Ilesa Mineral Processing Ltd",
  categories: ["Mineral Crushing Operator", "Mineral Concentration Plant Operator"],
  createdAt: "2026-09-02T09:10:00Z",
};

function seed(): PracticeDb {
  return {
    operators: [SAMPLE_ACCOUNT],
    applications: { [SAMPLE_ID]: sampleApplication(SAMPLE_ACCOUNT) },
    reviewers: [
      sampleReviewer({
        email: "halima.bello@beldium.demo",
        name: "Halima Bello",
        role: "Compliance Supervisor",
        scope: ALL_SCOPE,
      }),
      sampleReviewer({
        email: "tunde.ajayi@beldium.demo",
        name: "Tunde Ajayi",
        role: "Processing Compliance Reviewer",
        scope: [
          "Corporate registration",
          "Processing authorizations",
          "Facility documentation",
          "Equipment and technical capability",
          "Quality and process controls",
          "Material traceability",
        ],
      }),
    ],
    activeReviewer: "halima.bello@beldium.demo",
    verifications: [],
    requests: [],
    audit: [
      {
        id: "AU-SEED",
        at: "2026-10-20T10:22:00Z",
        actor: "Kunle Adebayo",
        role: "Processing Operator",
        action: "Application submitted",
        target: "BPC-APP-2026-0418",
        detail: "Ilesa Mineral Processing Ltd submitted for independent review.",
      },
    ],
    personnel: {
      [SAMPLE_ID]: [
        {
          id: "P-1",
          name: "Bisi Olaniyan",
          email: "bisi@ilesaminerals.demo",
          role: "Plant Manager",
          facilities: ["BPC-FAC-ILS-A", "BPC-FAC-ILS-B"],
          status: "Active",
        },
      ],
    },
    intake: {},
    batches: {},
    outputs: {},
  };
}

export function readDb(): PracticeDb {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as PracticeDb;
  } catch {
    // Unreadable storage falls through to a fresh seed.
  }
  const db = seed();
  writeDb(db);
  return db;
}

function writeDb(db: PracticeDb) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Storage unavailable (private mode): the change lasts until reload.
  }
}

/** Apply a change to the practice records and tell every open screen. */
export function mutate(fn: (db: PracticeDb) => void): PracticeDb {
  const db = readDb();
  fn(db);
  writeDb(db);
  return db;
}

export function audit(
  db: PracticeDb,
  actor: string,
  role: string,
  action: string,
  target: string,
  detail: string,
) {
  db.audit.unshift({ id: rid("AU"), at: now(), actor, role, action, target, detail });
}

/** Wipe the practice records back to the sample set. */
export function resetPractice() {
  writeDb(seed());
}

/**
 * Copy the sample company into the signed-in company's own practice record,
 * with one facility already decided, so the operations screens can be tried
 * without a reviewer on the same site.
 */
export function loadSampleIntoSelf(actor: string) {
  mutate((db) => {
    const account: OperatorAccount = {
      ...SAMPLE_ACCOUNT,
      id: SELF_ID,
      createdAt: now(),
    };
    db.operators = db.operators.filter((o) => o.id !== SELF_ID);
    db.operators.push(account);
    const app = sampleApplication(account);
    app.orgRef = "BPC-ORG-PRACTICE";
    app.reference = "BPC-APP-PRACTICE";
    app.decisions = [
      {
        id: rid("BPC-DEC"),
        scope: "Facility",
        subject: "BPC-FAC-ILS-A",
        decision: "Conditionally Eligible",
        recommended: "Conditionally Eligible",
        officer: "Halima Bello (sample)",
        authority: "Compliance Supervisor",
        at: now(),
        findings: "Sample decision so the operations screens can be tried.",
        conditions: "Provide a current weighing system calibration certificate.",
        nextReview: "",
        evidence: [],
        final: true,
      },
    ];
    db.applications[SELF_ID] = app;
    db.personnel[SELF_ID] = db.personnel[SAMPLE_ID] ?? [];
    audit(
      db,
      actor,
      "Processing Operator",
      "Sample organisation loaded",
      app.reference,
      "Practice sample with Ilesa Plant A conditionally eligible.",
    );
  });
}

/** Hydration safe: null on the server and on the first render. */
export function usePracticeDb(): PracticeDb | null {
  const [db, setDb] = React.useState<PracticeDb | null>(null);
  React.useEffect(() => {
    const sync = () => setDb(readDb());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return db;
}
