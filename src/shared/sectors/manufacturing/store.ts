import * as React from "react";

import {
  CLASSIFICATIONS,
  REVIEW_STAGE,
  STAGES,
  approveRefusal,
  assignmentRefusal,
  inScope,
  invitationRefusal,
  isHead,
  recommendRefusal,
  seedAccess,
  validAccess,
  type AccessDb,
  type Account,
  type Classification,
  type StageData,
} from "./access";
import {
  APPROVER,
  DOSSIER,
  OUTCOMES,
  capacityRefusal,
  decisionRefusal,
  effectiveInput,
  isApproval,
  num,
  outcomeRefusal,
  readinessFaults,
  seedDesk,
  type Capacity,
  type DeskDb,
  type RegisterKey,
  type Role,
  type TxInput,
} from "./domain";

// Practice records for the manufacturing compliance screens. The manufacturing
// API does not exist yet (back end list for Leke, items 92 onward), so the
// desk and professional access records live in this browser's localStorage, on
// the compliance site only. Every page that reads them shows the
// PracticeBanner. No passwords, codes or files are stored, and nothing is sent.

const DESK_KEY = "beldium-manufacturing-desk-practice-v1";
const ACCESS_KEY = "beldium-manufacturing-access-practice-v1";

function createStore<T>(key: string, seed: () => T) {
  const event = `${key}-change`;
  let cache: T | null = null;
  const read = (): T => {
    if (cache) return cache;
    if (typeof window === "undefined") return (cache = seed());
    try {
      const raw = window.localStorage.getItem(key);
      cache = raw ? (JSON.parse(raw) as T) : seed();
    } catch {
      cache = seed();
    }
    return cache;
  };
  const write = (next: T) => {
    cache = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // storage full or disabled: the change still holds for this tab
    }
    window.dispatchEvent(new Event(event));
  };
  const subscribe = (cb: () => void) => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) {
        cache = null;
        cb();
      }
    };
    window.addEventListener(event, cb);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(event, cb);
      window.removeEventListener("storage", onStorage);
    };
  };
  const update = (fn: (draft: T) => void) => {
    const next = structuredClone(read());
    fn(next);
    write(next);
  };
  const reset = () => write(seed());
  function useStore(): T {
    return React.useSyncExternalStore(subscribe, read, read);
  }
  return { read, update, reset, useStore };
}

const desk = createStore<DeskDb>(DESK_KEY, seedDesk);
const access = createStore<AccessDb>(ACCESS_KEY, seedAccess);

export const useDesk = desk.useStore;
export const useAccess = access.useStore;

export function resetPractice() {
  desk.reset();
  access.reset();
}

/** Result of a practice action: ok, or the refusal the API will also give. */
export type Result = { ok: true; message: string } | { ok: false; error: string };
const ok = (message: string): Result => ({ ok: true, message });
const no = (error: string): Result => ({ ok: false, error });

const now = () => new Date().toISOString();
const rid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

/** The practice professional the signed-in person is working as. */
export function actingAccount(db: AccessDb = access.read()): Account | undefined {
  return db.accounts.find((a) => a.id === db.actingAs);
}

export function useActing(): Account | undefined {
  const db = useAccess();
  return actingAccount(db);
}

/** The signed-in person's own application, if they have started one here. */
export function myAccount(db: AccessDb = access.read()): Account | undefined {
  return db.accounts.find((a) => a.mine);
}

function actorLabel(): string {
  const a = actingAccount();
  return a
    ? `${a.name} · ${a.externalAdmin ? "External institution administrator" : a.role}`
    : "Unknown";
}

/** Adds an audit row and a pending integration event (app.js audit). */
function audit(
  db: DeskDb,
  action: string,
  id: string,
  previous: string,
  next: string,
  why: string,
) {
  db.audit.unshift({
    id: rid("AUD"),
    name: action,
    scope: id,
    status: "Recorded",
    detail: `${why} · ${previous} → ${next}`,
    actor: actorLabel(),
    date: now(),
  });
  db.events.unshift({
    id: rid("EVT"),
    name: action,
    scope: id,
    status: "Pending",
    detail: "Integration event · schema 1.0 · Manufacturing Compliance",
    version: 1,
  });
}

function accessLog(db: AccessDb, action: string, target: string, reason = "") {
  db.history.unshift({
    id: rid("PAU"),
    action,
    target,
    actor: db.actingAs,
    reason,
    time: now(),
  });
}

// ---------------------------------------------------------------------------
// Working as (practice only)

export function setActingAs(id: string) {
  access.update((db) => {
    db.actingAs = id;
  });
}

function actingRole(): Role | null {
  const a = actingAccount();
  return validAccess(a) && !a.externalAdmin ? a.role : null;
}

function refuseOutsideScope(key: RegisterKey, id: string): string | null {
  const a = actingAccount();
  const d = desk.read();
  const x = d[key].find((r) => r.id === id);
  if (!x || !inScope(a, key, x, d.assessments))
    return "This record is outside your authorised scope.";
  if (a?.status === "Conditionally approved")
    return "Supervised assessment: independent approval is required before recording an outcome.";
  return null;
}

// ---------------------------------------------------------------------------
// Desk actions

export function recordOutcome(
  key: RegisterKey,
  id: string,
  outcome: string,
  reason: string,
): Result {
  const role = actingRole();
  if (!role) return no("Your professional access is not active.");
  if (!OUTCOMES[key]?.includes(outcome)) return no("Choose an outcome.");
  if (!reason.trim()) return no("Record the findings, evidence reference and rationale.");
  const scope = refuseOutsideScope(key, id);
  if (scope) return no(scope);
  const x = desk.read()[key].find((r) => r.id === id)!;
  const refusal = outcomeRefusal(role, key, x, outcome);
  if (refusal) return no(refusal);
  desk.update((db) => {
    const r = db[key].find((y) => y.id === id)!;
    const previous = r.status;
    r.status = outcome;
    r.finding = reason.trim();
    r.version = (r.version ?? 1) + 1;
    audit(db, "Workflow outcome", id, previous, outcome, reason.trim());
  });
  return ok("Record updated");
}

export function receiveApplication(input: {
  name: string;
  location: string;
  type: string;
}): Result {
  const role = actingRole();
  if (!role || !["Head of Manufacturing Compliance", "Application Intake Officer"].includes(role))
    return no("Intake authority required.");
  const name = input.name.trim();
  if (!name || !input.location.trim() || !input.type.trim()) return no("Fill in every field.");
  // A declined or withdrawn institution can apply again (item 93).
  if (
    desk
      .read()
      .applications.some(
        (a) =>
          a.name.toLowerCase() === name.toLowerCase() &&
          !["Declined", "Withdrawn"].includes(a.status),
      )
  )
    return no("Potential duplicate institution; application blocked.");
  const id = rid("MCA");
  desk.update((db) => {
    db.applications.push({
      id,
      name,
      location: input.location.trim(),
      type: input.type.trim(),
      status: "Submitted",
      risk: "Not assessed",
      owner: "Unassigned",
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    });
    audit(
      db,
      "Application received",
      id,
      "None",
      "Submitted",
      "Practice Manufacturing Hub submission",
    );
  });
  return ok("Application received");
}

export function requestEvidence(appId: string, reason: string, due: string): Result {
  const role = actingRole();
  if (!role || !["Head of Manufacturing Compliance", "Application Intake Officer"].includes(role))
    return no("Intake authority required.");
  if (!reason.trim() || !due) return no("Give the evidence needed, the reason and a deadline.");
  desk.update((db) => {
    db.requests.push({
      id: rid("REQ"),
      name: "Additional evidence request",
      scope: appId,
      status: "Submitted",
      detail: reason.trim(),
      due,
    });
    const app = db.applications.find((a) => a.id === appId);
    if (app) app.status = "Additional information required";
    audit(
      db,
      "Evidence requested",
      appId,
      "Intake",
      "Additional information required",
      reason.trim(),
    );
  });
  return ok("Evidence request issued");
}

export function saveCapacity(next: Capacity, reason: string): Result {
  const role = actingRole();
  if (!role) return no("Your professional access is not active.");
  const refusal = capacityRefusal(role, next);
  if (refusal) return no(refusal);
  if (!reason.trim()) return no("Record the independent evidence and rationale.");
  desk.update((db) => {
    db.capacity = next;
    audit(db, "Capacity assessed", "CAPACITY-001", "Previous version", "Reassessed", reason.trim());
  });
  return ok("Capacity record updated");
}

export function checkReadiness(tx: TxInput): string[] {
  const faults = readinessFaults(desk.read(), tx);
  desk.update((db) =>
    audit(
      db,
      "Transaction readiness validated",
      "TX-PRACTICE",
      "Pending",
      faults.length ? "Not ready" : "Ready",
      faults.join("; ") || "All gates passed",
    ),
  );
  return faults;
}

export function issueEligibilityDecision(
  outcome: string,
  reason: string,
  confirmed: boolean,
): Result {
  const role = actingRole();
  if (!role) return no("Your professional access is not active.");
  const refusal = decisionRefusal(desk.read(), role, outcome);
  if (refusal) return no(refusal);
  if (!reason.trim()) return no("Record the independent decision rationale.");
  if (!confirmed) return no("Confirm you hold delegated approval authority for this case.");
  desk.update((db) => {
    const id = `MER-${String(db.decisions.length + 1).padStart(3, "0")}`;
    const app = db.applications.find((a) => a.id === DOSSIER.application);
    const previous = app?.status ?? "Awaiting independent approval";
    // A refusal carries no scope and no capacity, whatever is already verified.
    const scope =
      outcome === "Approved"
        ? DOSSIER.approvedScope
        : outcome === "Conditionally approved"
          ? DOSSIER.conditionalScope
          : "No new activation";
    const limit = isApproval(outcome) ? effectiveInput(db.capacity) : 0;
    db.decisions.unshift({
      id,
      name: DOSSIER.institution,
      scope,
      status: outcome,
      detail: `${reason.trim()} · Purchasing eligibility excluded · Capacity limit ${num(limit)} MT/month`,
      version: db.decisions.length + 1,
      date: now(),
      actor: actorLabel(),
    });
    if (app) app.status = outcome;
    audit(db, "Manufacturing eligibility decision", id, previous, outcome, reason.trim());
  });
  return ok("Versioned eligibility record issued");
}

export function createMonitoring(
  key: "monitoring" | "corrective",
  input: { name: string; scope: string; risk: string; detail: string },
): Result {
  const role = actingRole();
  if (
    !role ||
    ![
      "Head of Manufacturing Compliance",
      "Continuous Monitoring Officer",
      "Appeals and Reconsideration Officer",
    ].includes(role)
  )
    return no("Monitoring authority required.");
  if (!input.name.trim() || !input.scope.trim() || !input.detail.trim())
    return no("Fill in every field.");
  const id = rid(key === "corrective" ? "CAR" : "MON");
  desk.update((db) => {
    db[key].push({
      id,
      name: input.name.trim(),
      scope: input.scope.trim(),
      risk: input.risk,
      detail: input.detail.trim(),
      status: key === "corrective" ? "Open" : "Under review",
    });
    audit(db, "Monitoring record created", id, "None", "Open", input.detail.trim());
  });
  return ok("Record created");
}

export function submitAppeal(scope: string, detail: string): Result {
  if (!actingRole()) return no("Your professional access is not active.");
  if (!scope.trim() || !detail.trim()) return no("Give the decision reference and the grounds.");
  const id = rid("APL");
  desk.update((db) => {
    db.appeals.push({
      id,
      name: "Reconsideration request",
      scope: scope.trim(),
      detail: detail.trim(),
      status: "Under review",
    });
    audit(db, "Appeal submitted", id, "None", "Under review", detail.trim());
  });
  return ok("Appeal submitted for independent reassessment");
}

export function saveConfig(tab: string, text: string): Result {
  if (actingRole() !== "Head of Manufacturing Compliance")
    return no("Only the Head of Manufacturing Compliance changes configuration.");
  if (!text.trim()) return no("Enter the configuration notes.");
  desk.update((db) => {
    db.config[tab] = text.trim();
    audit(db, "Configuration updated", tab, "Previous", "Updated", "Configuration notes");
  });
  return ok("Configuration saved");
}

export function syncEvents(): Result {
  if (actingRole() !== "Head of Manufacturing Compliance")
    return no("Only the Head of Manufacturing Compliance runs integration.");
  desk.update((db) => db.events.forEach((e) => (e.status = "Synchronised (practice)")));
  return ok("Practice event queue marked synchronised");
}

export function markNotificationsRead() {
  desk.update((db) => db.notifications.forEach((n) => (n.read = true)));
}

// ---------------------------------------------------------------------------
// The signed-in person's own professional access (practice)

type Me = { name: string; email: string };

function newMine(me: Me, extras: Partial<Account>): Account {
  return {
    id: "P-YOU",
    name: me.name || "You",
    email: me.email,
    role: "Industrial Facility Inspector",
    classification: CLASSIFICATIONS[0],
    institution: "",
    status: "Draft",
    stage: 0,
    data: {},
    entitlement: false,
    jurisdiction: "Nigeria",
    process: "",
    material: "",
    assignment: [],
    version: 1,
    mine: true,
    ...extras,
  };
}

export function acceptInvitation(token: string, email: string, me: Me): Result {
  const db = access.read();
  if (myAccount(db)) return no("You already have a manufacturing application in progress.");
  const i = db.invitations.find(
    (x) => x.token === token.trim() && x.email.toLowerCase() === email.trim().toLowerCase(),
  );
  if (!i || i.status !== "Issued" || new Date(i.expiry) < new Date())
    return no("Invitation unavailable, expired, revoked or already used.");
  access.update((d) => {
    d.accounts.push(
      newMine(me, {
        role: i.role,
        classification: i.classification,
        institution: i.institution,
        jurisdiction: i.jurisdiction,
        process: i.scope,
        invitation: i.id,
      }),
    );
    d.invitations.find((x) => x.id === i.id)!.status = "Accepted";
    accessLog(d, "Invitation accepted", i.id);
  });
  return ok("Invitation accepted. Start your professional onboarding.");
}

export function requestEntitlement(
  input: { role: Role; institution: string; jurisdiction: string; reason: string },
  me: Me,
): Result {
  const db = access.read();
  if (myAccount(db)) return no("You already have a manufacturing application in progress.");
  if (!input.institution.trim() || !input.jurisdiction.trim() || !input.reason.trim())
    return no("Fill in every field.");
  access.update((d) => {
    d.accounts.push(
      newMine(me, {
        role: input.role,
        institution: input.institution.trim(),
        jurisdiction: input.jurisdiction.trim(),
        data: {},
      }),
    );
    accessLog(d, "Sector entitlement application initiated", "P-YOU", input.reason.trim());
  });
  return ok("Entitlement application started. Your existing Beldium identity is kept.");
}

export function submitAccessRequest(input: {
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
}): Result {
  const db = access.read();
  const email = input.email.trim().toLowerCase();
  if (Object.values(input).some((v) => !String(v).trim())) return no("Fill in every field.");
  if (db.accounts.some((a) => a.email.toLowerCase() === email))
    return no("Existing identity detected. Request entitlement instead.");
  if (db.requests.some((r) => r.email.toLowerCase() === email && r.status !== "Declined"))
    return no("An active request already exists.");
  access.update((d) => {
    const id = rid("REQ");
    d.requests.push({ ...input, id, status: "Pending preliminary review" });
    accessLog(d, "Professional access requested", id);
  });
  return ok("Request submitted for independent review. It gives no assessment access.");
}

export function submitInstitution(input: {
  name: string;
  email: string;
  jurisdiction: string;
  registration: string;
  accreditation: string;
  expiry: string;
  scope: string;
  technicalScope: string;
  independence: string;
}): Result {
  const db = access.read();
  if (Object.values(input).some((v) => !String(v).trim())) return no("Fill in every field.");
  if (
    db.institutions.some(
      (x) =>
        x.email.toLowerCase() === input.email.trim().toLowerCase() ||
        x.name.toLowerCase() === input.name.trim().toLowerCase(),
    )
  )
    return no("An institution with this name or email is already registered.");
  access.update((d) => {
    const id = rid("EXT");
    d.institutions.push({ ...input, id, status: "Pending assessment" });
    accessLog(d, "Institution submitted", id);
  });
  return ok("Institution submitted for independent eligibility review.");
}

export function goToStage(i: number) {
  access.update((d) => {
    const a = myAccount(d);
    if (!a || i < 0 || i > REVIEW_STAGE) return;
    if (i > a.stage && !a.data[i]) return;
    a.stage = i;
  });
}

export function saveStage(values: StageData): Result {
  const a = myAccount();
  if (!a) return no("Start your application first.");
  if (a.status !== "Draft" && a.status !== "Additional evidence required")
    return no("This application is not open for changes.");
  const i = a.stage;
  if (i === REVIEW_STAGE) return no("Use Submit on the review stage.");
  const required = Object.entries(values).filter(([k]) => k !== "role" && k !== "classification");
  if (required.some(([, v]) => !String(v).trim()))
    return no("Fill in every field on this stage. Tick each declaration.");
  access.update((d) => {
    const me = myAccount(d)!;
    const data = { ...values };
    if (i === 2) {
      data["role"] = me.role;
      data["classification"] = me.classification;
    }
    me.data[i] = data;
    if (i === 10 && data["jurisdiction"]) me.jurisdiction = data["jurisdiction"];
    if (i === 8) {
      me.process = data["process"] ?? me.process;
      me.material = data["material"] ?? me.material;
    }
    if (i === 1 && data["institution"]) me.institution = data["institution"];
    me.stage = i + 1;
    accessLog(d, "Onboarding stage saved", me.id, STAGES[i]);
  });
  return ok(`${STAGES[i]} saved`);
}

export function submitMine(confirmed: boolean): Result {
  const a = myAccount();
  if (!a) return no("Start your application first.");
  if (!confirmed) return no("Confirm the details before you submit.");
  if (STAGES.slice(0, REVIEW_STAGE).some((_, j) => !a.data[j]))
    return no("Complete all mandatory stages before final submission.");
  access.update((d) => {
    const me = myAccount(d)!;
    me.data[REVIEW_STAGE] = { confirm: "yes" };
    me.version += 1;
    me.status = "Pending assessment";
    me.entitlement = false;
    me.request = "";
    accessLog(d, "Professional application submitted", me.id, `Version ${me.version}`);
  });
  return ok("Submitted for independent review");
}

export function resumeEvidence() {
  access.update((d) => {
    const me = myAccount(d);
    if (!me) return;
    me.stage = 11;
    me.status = "Draft";
  });
}

export function requestRenewal() {
  access.update((d) => {
    const me = myAccount(d);
    if (!me) return;
    me.request = "Provide updated professional registration and competency evidence.";
    me.status = "Additional evidence required";
    me.entitlement = false;
    accessLog(d, "Renewal requested", me.id);
  });
}

export function withdrawMine() {
  access.update((d) => {
    d.accounts = d.accounts.filter((a) => !a.mine);
  });
}

// ---------------------------------------------------------------------------
// Professional access administration

export function recommendProfessional(
  id: string,
  outcome: string,
  gates: string[],
  reason: string,
): Result {
  const db = access.read();
  const actor = actingAccount(db);
  const x = db.accounts.find((y) => y.id === id);
  if (!x) return no("Application not found.");
  const refusal = recommendRefusal(actor, x, outcome, gates);
  if (refusal) return no(refusal);
  if (!reason.trim()) return no("Record your independent findings.");
  access.update((d) => {
    const t = d.accounts.find((y) => y.id === id)!;
    t.recommendation = outcome;
    t.reviewer = actor!.id;
    t.reviewFindings = reason.trim();
    t.status = outcome.startsWith("Recommend")
      ? "Awaiting independent approval"
      : (outcome as Account["status"]);
    t.request = outcome === "Additional evidence required" ? reason.trim() : "";
    accessLog(d, "Independent recommendation", t.id, reason.trim());
  });
  return ok("Recommendation recorded");
}

export function approveProfessional(
  id: string,
  input: {
    outcome: string;
    authority: string;
    jurisdiction: string;
    validUntil: string;
    supervisor: string;
    reason: string;
  },
): Result {
  const db = access.read();
  const actor = actingAccount(db);
  const x = db.accounts.find((y) => y.id === id);
  if (!x) return no("Application not found.");
  const refusal = approveRefusal(actor, x, input, db.accounts);
  if (refusal) return no(refusal);
  if (!input.reason.trim()) return no("Record the independent decision rationale.");
  access.update((d) => {
    const t = d.accounts.find((y) => y.id === id)!;
    const granted = input.outcome === "Approved" || input.outcome === "Conditionally approved";
    t.status = input.outcome as Account["status"];
    t.entitlement = granted;
    t.jurisdiction = input.jurisdiction.trim() || t.jurisdiction;
    t.validUntil = input.validUntil;
    if (input.supervisor.trim()) t.supervisor = input.supervisor.trim();
    t.version += 1;
    if (granted)
      d.records.unshift({
        id: rid("PEAR"),
        person: t.id,
        name: t.name,
        scope: t.role,
        authority: input.authority.trim(),
        jurisdiction: t.jurisdiction,
        status: input.outcome,
        validUntil: input.validUntil,
        approver: actor!.id,
        version: t.version,
        reason: input.reason.trim(),
      });
    else t.request = input.reason.trim();
    accessLog(d, "Independent professional decision", t.id, input.reason.trim());
  });
  return ok("Professional decision recorded");
}

export function protectProfessional(id: string, outcome: string, reason: string): Result {
  const db = access.read();
  const actor = actingAccount(db);
  const x = db.accounts.find((y) => y.id === id);
  if (!x) return no("Professional not found.");
  if (!isHead(actor) || x.id === actor!.id) return no("Independent monitoring authority required.");
  if (!reason.trim()) return no("Give the reason or the renewal evidence needed.");
  access.update((d) => {
    const t = d.accounts.find((y) => y.id === id)!;
    t.status = outcome as Account["status"];
    t.entitlement = false;
    t.request = reason.trim();
    t.version += 1;
    d.assignments
      .filter((y) => y.person === id)
      .forEach((y) => (y.status = "Reassignment required"));
    accessLog(d, "Protective restriction", id, reason.trim());
  });
  return ok("Authority restricted; earlier assignments kept for the record");
}

export function reviewAccessRequest(id: string, outcome: string, reason: string): Result {
  const db = access.read();
  if (!isHead(actingAccount(db)))
    return no("Only the Head of Manufacturing Compliance reviews requests.");
  const r = db.requests.find((x) => x.id === id);
  if (!r) return no("Request not found.");
  if (!reason.trim()) return no("Give a reason.");
  if (outcome === "Approved for onboarding") {
    const refusal = invitationRefusal(db, { email: r.email, expiry: "2030-12-31" });
    if (refusal) return no(refusal);
  }
  access.update((d) => {
    const req = d.requests.find((x) => x.id === id)!;
    req.status = outcome;
    req.decisionReason = reason.trim();
    if (outcome === "Approved for onboarding") {
      const inv = newInvitation(d, {
        name: req.name,
        email: req.email,
        institution: req.institution,
        classification: req.classification,
        role: req.role,
        jurisdiction: req.jurisdiction,
        scope: req.discipline,
        authority: "Recommendation only",
        expiry: "2030-12-31",
      });
      req.invitation = inv.id;
    }
    accessLog(d, "Preliminary review", id, reason.trim());
  });
  return ok(
    outcome === "Approved for onboarding"
      ? "Approved; an invitation was created"
      : "Decision recorded",
  );
}

type InvitationInput = {
  name: string;
  email: string;
  institution: string;
  classification: Classification;
  role: Role;
  jurisdiction: string;
  scope: string;
  authority: string;
  expiry: string;
};

function newInvitation(d: AccessDb, input: InvitationInput) {
  const inv = {
    ...input,
    email: input.email.trim(),
    id: rid("INV"),
    token: `BEL-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
    status: "Issued" as const,
    issuer: d.actingAs,
  };
  d.invitations.unshift(inv);
  accessLog(d, "Invitation issued", inv.id);
  return inv;
}

export function issueInvitation(input: InvitationInput): Result {
  const db = access.read();
  const actor = actingAccount(db);
  const external = validAccess(actor) && actor.externalAdmin;
  if (!isHead(actor) && !external) return no("Invitation issuance requires delegated authority.");
  if (!input.name.trim()) return no("Enter the professional's name.");
  const refusal = invitationRefusal(db, input);
  if (refusal) return no(refusal);
  let token = "";
  access.update((d) => {
    const inv = newInvitation(
      d,
      external
        ? {
            ...input,
            institution: actor!.institution,
            classification: "External assessment institution",
            role: "Industrial Facility Inspector",
          }
        : input,
    );
    token = inv.token;
  });
  return ok(`Invitation created with code ${token}. In practice mode nothing is emailed.`);
}

export function revokeInvitation(id: string): Result {
  if (!isHead(actingAccount()))
    return no("Only the Head of Manufacturing Compliance revokes invitations.");
  access.update((d) => {
    const i = d.invitations.find((x) => x.id === id);
    if (i) i.status = "Revoked";
    accessLog(d, "Invitation revoked", id);
  });
  return ok("Invitation revoked");
}

export function recommendInstitution(id: string, verified: boolean, reason: string): Result {
  const db = access.read();
  const actor = actingAccount(db);
  if (!isHead(actor) || !verified) return no("Independent verification required.");
  if (!reason.trim()) return no("Record your independent findings.");
  const x = db.institutions.find((y) => y.id === id);
  if (!x || x.status !== "Pending assessment")
    return no("Only a pending institution can be recommended.");
  access.update((d) => {
    const t = d.institutions.find((y) => y.id === id)!;
    t.reviewer = actor!.id;
    t.status = "Awaiting independent approval";
    accessLog(d, "Institution recommendation", id, reason.trim());
  });
  return ok("Institution recommended for independent approval");
}

export function decideInstitution(
  id: string,
  outcome: "Approved" | "Declined",
  reason: string,
): Result {
  const db = access.read();
  const actor = actingAccount(db);
  const x = db.institutions.find((y) => y.id === id);
  if (!x) return no("Institution not found.");
  if (!validAccess(actor) || actor.role !== APPROVER || x.reviewer === actor.id)
    return no("Independent approver required.");
  if (x.status !== "Awaiting independent approval")
    return no("This institution is not awaiting approval.");
  if (!reason.trim()) return no("Record the decision rationale.");
  access.update((d) => {
    const t = d.institutions.find((y) => y.id === id)!;
    t.status = outcome;
    if (outcome === "Approved") {
      t.eligibilityId = rid("EAI");
      if (!d.accounts.some((a) => a.email.toLowerCase() === t.email.toLowerCase()))
        d.accounts.push({
          ...newMine({ name: `${t.name} Administrator`, email: t.email }, {}),
          id: rid("P"),
          mine: false,
          role: "Head of Manufacturing Compliance",
          classification: "External assessment institution",
          institution: t.name,
          institutionId: t.id,
          externalAdmin: true,
          status: "Approved",
          stage: REVIEW_STAGE,
          entitlement: true,
          jurisdiction: t.jurisdiction,
        });
    }
    accessLog(d, "Institution eligibility decision", id, reason.trim());
  });
  return ok(`Institution ${outcome.toLowerCase()}`);
}

export function createAssignment(input: {
  person: string;
  facility: string;
  jurisdiction: string;
  process: string;
  material: string;
  conflict: string;
}): Result {
  const db = access.read();
  const x = db.accounts.find((y) => y.id === input.person);
  const refusal = assignmentRefusal(actingAccount(db), x, input, db);
  if (refusal) return no(refusal);
  access.update((d) => {
    d.assignments.push({
      id: rid("ASN"),
      person: input.person,
      facility: input.facility,
      category: "Facility verification",
      jurisdiction: input.jurisdiction,
      process: input.process,
      material: input.material,
      status: "Accepted",
    });
    const t = d.accounts.find((y) => y.id === input.person)!;
    t.assignment = [
      ...new Set([
        ...t.assignment,
        input.facility,
        `MAS-${input.facility}`,
        `EVD-${input.facility}`,
      ]),
    ];
    accessLog(d, "Scoped assignment issued", input.person, input.facility);
  });
  return ok("Assignment issued");
}
