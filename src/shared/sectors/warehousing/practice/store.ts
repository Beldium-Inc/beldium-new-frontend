import * as React from "react";

import {
  CATEGORIES,
  FACILITY_CATEGORIES,
  INVITATIONS,
  OFFICER_FIELDS,
  ORGANIZATION_CATEGORIES,
  assertReview,
  emptyApplication,
  missingFields,
  now,
  rid,
  submissionGaps,
  validateDecision,
  type Application,
  type Decision,
  type Evidence,
  type PracticeDb,
  type Reviewer,
  type Values,
} from "./data";

// Practice records for the warehousing screens the back end does not serve yet:
// the eight-step operator application, invited reviewer profiles, the
// verification engine, information requests with evidence versions, scoped
// decisions and facility personnel. They live in this browser's localStorage,
// on this site only: an application made on warehousing.beldium.com is not
// visible to a reviewer on compliance.beldium.com until the API holds it. Every
// page that reads this store shows the PracticeBanner. No passwords or files
// are stored.

export const STORE_KEY = "beldium-warehousing-practice-v1";
const CHANGE_EVENT = "beldium-warehousing-practice-change";

/** The signed-in warehouse operator's own practice application. */
export const SELF = "self";

/** The sample operator that gives the review desk something to work on. */
export const SAMPLE = "sample-sahel";

function sampleEvidence(app: Application): Evidence[] {
  const lines: Evidence[] = [];
  const scopes = [
    { id: "", categories: ORGANIZATION_CATEGORIES },
    ...app.facilities.map((f) => ({ id: f.id, categories: FACILITY_CATEGORIES })),
  ];
  let n = 0;
  for (const scope of scopes) {
    for (const category of scope.categories) {
      n += 1;
      lines.push({
        id: `BWC-EV-SAH${String(n).padStart(2, "0")}`,
        facilityId: scope.id,
        category,
        type: category,
        reference: `SAH/${category.slice(0, 3).toUpperCase()}/2026/${100 + n}`,
        authority: "Issuing authority to be confirmed by manual review",
        issued: "2026-03-14",
        expires: "",
        applicability: "Applicable",
        filename: `sahel-evidence-${n}.pdf`,
        completion: "Ready",
        version: 1,
        timestamp: "2026-11-28T09:40:00Z",
      });
    }
  }
  return lines;
}

/** Sahel Minerals Storage Ltd, submitted for independent review. */
function sampleApplication(): Application {
  const app = emptyApplication(SAMPLE, "BWC-ORG-SAHEL");
  app.id = "BWC-APP-SAHEL";
  app.values = {
    company: "Sahel Minerals Storage Ltd",
    cac: "RC 1730442",
    tin: "24819033-0001",
    address: "Plot 7 Creek Road, Apapa",
    state: "Lagos",
    lga: "Apapa",
    businessEmail: "info@sahelminerals.demo",
    businessPhone: "+234 800 000 0000",
    established: "2016",
    organizationType: "Commercial Warehouse Company",
    description: "Bulk and bagged mineral storage for licensed exporters and aggregators.",
    representative: "Ibrahim Bello",
    jobTitle: "Warehouse Administrator",
    representativeEmail: "i.bello@sahelminerals.demo",
    representativePhone: "+234 800 000 0000",
    relationship: "Director",
    authorization: "yes",
    primaryService: "Bulk mineral storage",
    minerals: "Barite, Tin ore, Lithium ore",
    storageTypes: "Covered bulk and bagged storage",
    customers: "Licensed mineral businesses, exporters",
    geography: "Lagos, Kano",
    duration: "30–90 days",
    ownership: "Mixed",
    schedule: "Monday–Saturday, 08:00–18:00",
    zones: "Bays A1–A6, Yard B",
    segregation: "Separate labelled bays per mineral and owner",
    loading: "Two loading aprons, forklifts",
    weighbridge: "On-site",
    equipment: "Forklifts, calibrated platform scales",
    security: "24-hour guards and CCTV",
    access: "Visitor register and controlled gates",
    fire: "Extinguishers, hydrants and evacuation drills",
    environment: "Dust suppression and contained drainage",
    maintenance: "Monthly equipment inspections",
    inventory: "Batch identification and daily reconciliation",
    corporateDeclaration: "CAC certificate reference supplied for manual examination",
    occupation: "Apapa owned; Kano depot leased",
    authorizations: "Applicability to be assessed for declared locations and services",
    hse: "Documented HSE plan and fire response procedures",
    environmentDeclaration: "Dust and drainage controls declared",
    securityDeclaration: "Guarding, access registers and 30-day CCTV retention",
    insurance: "Goods-in-custody cover declared; insurer not yet confirmed",
    custody: "Segregated stock and controlled release procedures",
    accuracy: "yes",
    authority: "yes",
    notApproval: "yes",
  };
  app.facilities = [
    {
      id: "sample-apapa",
      values: {
        name: "Apapa Mineral Terminal",
        address: "Plot 7 Creek Road, Apapa",
        state: "Lagos",
        lga: "Apapa",
        type: "Covered warehouse",
        occupation: "Owned",
        capacity: "12000",
        unit: "Tonnes",
        covered: "6400",
        open: "2000",
        minerals: "Barite, Tin ore, Lithium ore",
        status: "Operational",
        contact: "Ibrahim Bello, +234 800 000 0000",
      },
    },
    {
      id: "sample-kano",
      values: {
        name: "Kano Inland Depot",
        address: "Sharada Industrial Estate, Kano",
        state: "Kano",
        lga: "Kano Municipal",
        type: "Open mineral yard",
        occupation: "Leased",
        capacity: "4000",
        unit: "Tonnes",
        covered: "0",
        open: "5200",
        minerals: "Tin ore",
        status: "Operational",
        contact: "Musa Garba, +234 800 000 0003",
      },
    },
  ];
  app.evidence = sampleEvidence(app);
  app.status = "Submitted";
  app.submittedAt = "2026-11-28T09:40:00Z";
  app.step = 7;
  return app;
}

function supervisor(): Reviewer {
  return {
    email: "a.okon@beldium-partners.demo",
    name: "Amaka Okon",
    phone: "+234 800 000 0001",
    role: "Compliance Supervisor",
    scope: CATEGORIES,
    supervisor: "Beldium Compliance Director",
    seniorRequired: false,
    personnelRef: "BWC-OFFICER-0001",
    step: 5,
    values: {},
    onboarded: true,
  };
}

function seed(): PracticeDb {
  return {
    version: 1,
    applications: [sampleApplication()],
    reviewers: [supervisor()],
    activeReviewer: supervisor().email,
    verifications: [],
    requests: [],
    decisions: [],
    audit: [
      {
        id: "AUD-SEED",
        actor: "Ibrahim Bello",
        action: "Application submitted; declarations are not verification",
        entity: "BWC-APP-SAHEL",
        timestamp: "2026-11-28T09:40:00Z",
      },
    ],
    personnel: [
      {
        id: "BWC-PER-SEED",
        owner: SAMPLE,
        facilityId: "sample-apapa",
        name: "Ngozi Eze",
        role: "Inventory Officer",
        email: "n.eze@sahelminerals.demo",
      },
    ],
  };
}

export function readDb(): PracticeDb {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as PracticeDb;
      if (saved.version === 1 && Array.isArray(saved.applications)) return saved;
    }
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

function audit(db: PracticeDb, actor: string, action: string, entity: string) {
  db.audit.push({ id: rid("AUD"), actor, action, entity, timestamp: now() });
}

/** Wipe the practice records back to the sample set. */
export function resetPractice() {
  writeDb(seed());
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

function getApp(db: PracticeDb, id: string): Application {
  const app = db.applications.find((a) => a.id === id);
  if (!app) throw new Error("Application not found.");
  return app;
}

export function activeReviewer(db: PracticeDb): Reviewer | null {
  return db.reviewers.find((r) => r.email === db.activeReviewer) ?? null;
}

// ---------------------------------------------------------------------------
// Operator actions
// ---------------------------------------------------------------------------

/** Save the operator's draft application (creating it on first save). */
export function saveOwnApplication(app: Application) {
  mutate((db) => {
    db.applications = db.applications.filter((a) => a.owner !== SELF);
    db.applications.push(app);
  });
}

export function submitOwnApplication(app: Application, actor: string): string {
  const gaps = submissionGaps(app);
  if (gaps.length) throw new Error(gaps[0]);
  mutate((db) => {
    const existing = db.applications.find((a) => a.owner === SELF);
    if (existing && existing.status !== "Draft")
      throw new Error("Respond or request reassessment through your existing application.");
    const submitted: Application = {
      ...app,
      evidence: app.evidence.map((e) => ({ ...e, timestamp: now() })),
      status: "Submitted",
      submittedAt: now(),
    };
    db.applications = db.applications.filter((a) => a.owner !== SELF);
    db.applications.push(submitted);
    audit(db, actor, "Application submitted; declarations are not verification", submitted.id);
  });
  return app.id;
}

export function respondToRequest(
  requestId: string,
  response: string,
  reference: string,
  actor: string,
) {
  mutate((db) => {
    const req = db.requests.find((r) => r.id === requestId);
    if (!req || req.response) throw new Error("No open request found.");
    const app = getApp(db, req.applicationId);
    if (app.owner !== SELF) throw new Error("This request belongs to another organization.");
    if (response.trim().length < 12 || !reference.trim())
      throw new Error("Provide a response and revised evidence reference.");
    const previous = app.evidence
      .filter((e) => e.facilityId === req.facilityId && e.category === req.category)
      .at(-1);
    const revised: Evidence = {
      id: rid("BWC-EV"),
      category: req.category,
      facilityId: req.facilityId,
      type: previous?.type ?? req.category,
      reference,
      authority: previous?.authority ?? "Applicant",
      issued: previous?.issued ?? "",
      expires: previous?.expires ?? "",
      applicability: previous?.applicability ?? "Applicable",
      filename: previous?.filename ?? "revised-reference.pdf",
      completion: "Ready",
      version: (previous?.version ?? 0) + 1,
      ...(previous ? { previousId: previous.id } : {}),
      timestamp: now(),
    };
    req.response = response;
    req.respondedAt = now();
    req.evidenceId = revised.id;
    app.status = "Resubmitted";
    app.evidence.push(revised);
    audit(
      db,
      actor,
      `Evidence response resubmitted as version ${revised.version}; earlier findings retained`,
      app.id,
    );
  });
}

export function requestReassessment(appId: string, actor: string) {
  mutate((db) => {
    const app = getApp(db, appId);
    if (app.owner !== SELF) throw new Error("Organization access required.");
    app.status = "Resubmitted";
    audit(db, actor, "Requested reassessment; previous decisions retained", appId);
  });
}

export function addPersonnel(
  input: { name: string; email: string; role: string; facilityId: string },
  actor: string,
) {
  mutate((db) => {
    const app = db.applications.find((a) => a.owner === SELF);
    if (!app?.facilities.some((f) => f.id === input.facilityId))
      throw new Error("Select your own facility.");
    if (!input.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
      throw new Error("Enter a full name and a valid work email.");
    db.personnel.push({ ...input, id: rid("BWC-PER"), owner: SELF });
    audit(db, actor, `Warehouse personnel assigned: ${input.role}`, app.orgRef);
  });
}

// ---------------------------------------------------------------------------
// Reviewer actions
// ---------------------------------------------------------------------------

export function activateInvitation(code: string, email: string, values: Values): Reviewer {
  const invitation = INVITATIONS.find(
    (i) => i.code === code.trim().toUpperCase() && i.email === email.trim().toLowerCase(),
  );
  if (!invitation)
    throw new Error("Invitation code and assigned email do not match an issued invitation.");
  const db = readDb();
  if (db.reviewers.some((r) => r.email === invitation.email))
    throw new Error("This invitation has already been activated. Choose the profile instead.");
  if (!values["phone"]?.trim() || values["acknowledgment"] !== "yes")
    throw new Error("Phone and activation acknowledgment are required.");
  const reviewer: Reviewer = {
    email: invitation.email,
    name: invitation.name,
    phone: values["phone"],
    role: invitation.role,
    scope: [...invitation.scope],
    supervisor: invitation.supervisor,
    seniorRequired: invitation.seniorRequired,
    personnelRef: rid("BWC-OFFICER"),
    step: 0,
    values: {
      ...values,
      name: invitation.name,
      email: invitation.email,
    },
    onboarded: false,
  };
  reviewer.values["personnel"] = reviewer.personnelRef;
  mutate((d) => {
    d.reviewers.push(reviewer);
    d.activeReviewer = reviewer.email;
    audit(d, reviewer.name, "Invited compliance reviewer profile activated", invitation.code);
  });
  return reviewer;
}

const OFFICER_ACKNOWLEDGEMENTS = [
  "roleAcknowledged",
  "scopeAcknowledged",
  "evidenceBased",
  "sourceVerification",
  "conflictManagement",
  "confidentiality",
  "documentHandling",
  "authorityLimits",
  "auditTrail",
  "escalation",
  "activate",
];

export function saveReviewerOnboarding(
  email: string,
  step: number,
  values: Values,
  complete = false,
) {
  if (complete && OFFICER_ACKNOWLEDGEMENTS.some((k) => values[k] !== "yes"))
    throw new Error("Complete all assigned-role and protocol acknowledgments.");
  if (complete && OFFICER_FIELDS.some((fields) => missingFields(fields, values).length))
    throw new Error("Complete all professional identity and competence declarations.");
  mutate((db) => {
    const reviewer = db.reviewers.find((r) => r.email === email);
    if (!reviewer) throw new Error("Reviewer profile not found.");
    reviewer.step = step;
    reviewer.values = values;
    if (complete) {
      reviewer.onboarded = true;
      audit(db, reviewer.name, "Compliance onboarding completed within assigned scope", email);
    }
  });
}

export function setActiveReviewer(email: string) {
  mutate((db) => {
    if (db.reviewers.some((r) => r.email === email)) db.activeReviewer = email;
  });
}

export function recordVerification(input: {
  applicationId: string;
  facilityId: string;
  evidenceId: string;
  source: string;
  method: string;
  findings: string;
  result: string;
  nextReview: string;
}) {
  mutate((db) => {
    const reviewer = activeReviewer(db);
    const app = getApp(db, input.applicationId);
    const evidence = app.evidence.find(
      (e) => e.id === input.evidenceId && e.facilityId === input.facilityId,
    );
    if (!evidence) throw new Error("Select current evidence first.");
    assertReview(reviewer, evidence.category);
    if (app.evidence.some((e) => e.previousId === evidence.id))
      throw new Error("Examine the current revised evidence version, not a superseded reference.");
    if (!input.source.trim() || !input.method.trim() || input.findings.trim().length < 12)
      throw new Error("Record source, method and substantive findings.");
    const scope = input.facilityId ? `Facility ${input.facilityId}` : "Organization only";
    db.verifications.push({
      ...input,
      id: rid("BWC-VER"),
      requirement: evidence.category,
      evidenceReference: evidence.reference,
      officer: reviewer?.name ?? "Reviewer",
      timestamp: now(),
      scope,
    });
    app.status = "Under Review";
    audit(
      db,
      reviewer?.name ?? "Reviewer",
      `Recorded ${input.result}: ${evidence.category} (${input.method})`,
      app.id,
    );
  });
}

export function raiseRequest(
  applicationId: string,
  facilityId: string,
  category: string,
  question: string,
) {
  mutate((db) => {
    const reviewer = activeReviewer(db);
    const app = getApp(db, applicationId);
    assertReview(reviewer, category);
    if (facilityId && !app.facilities.some((f) => f.id === facilityId))
      throw new Error("Unknown facility scope.");
    if (question.trim().length < 12) throw new Error("Describe the evidence required.");
    db.requests.push({
      id: rid("BWC-REQ"),
      applicationId,
      facilityId,
      category,
      question,
      officer: reviewer?.name ?? "Reviewer",
      timestamp: now(),
    });
    app.status = "Information Requested";
    audit(db, reviewer?.name ?? "Reviewer", `Requested information: ${category}`, applicationId);
  });
}

export function recordDecision(input: {
  applicationId: string;
  facilityId: string;
  decision: Decision;
  findings: string;
  conditions: string;
  restriction: string;
  nextReview: string;
}): boolean {
  let recommendation = false;
  mutate((db) => {
    const reviewer = activeReviewer(db);
    const app = getApp(db, input.applicationId);
    if (
      db.requests.some(
        (r) => r.applicationId === app.id && r.facilityId === input.facilityId && !r.response,
      )
    )
      throw new Error("Resolve outstanding information requests before a decision.");
    const authority = validateDecision({
      reviewer,
      app,
      facilityId: input.facilityId,
      verifications: db.verifications,
      decision: input.decision,
      findings: input.findings,
      conditions: input.conditions,
      restriction: input.restriction,
    });
    recommendation = authority.recommendation;
    const scope = input.facilityId ? `Facility ${input.facilityId}` : "Organization only";
    db.decisions.push({
      ...input,
      ...authority,
      id: rid("BWC-DEC"),
      officer: reviewer?.name ?? "Reviewer",
      timestamp: now(),
      scope,
    });
    app.status = authority.recommendation ? "Verification Completed" : "Decision Recorded";
    const who = reviewer?.name ?? "Reviewer";
    audit(db, who, "Verification completed with recorded supporting findings", app.id);
    audit(
      db,
      who,
      `${authority.recommendation ? "Senior recommendation" : "Decision recorded"}: ${input.decision} — ${input.facilityId || "organization only"}`,
      app.id,
    );
  });
  return recommendation;
}
