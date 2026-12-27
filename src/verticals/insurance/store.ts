import * as React from "react";

import {
  CATEGORY_ROLE,
  canEdit,
  canVerifyEvidence,
  decisionRefusal,
  readyForDecision,
  seedDesk,
  type Alert,
  type Category,
  type DeskDb,
  type DeskRole,
  type EvidenceStatus,
  type Finding,
  type Outcome,
} from "./compliance-domain";
import {
  CLAIM_STAGES,
  OPP_FLOW,
  ORIGINATING_ROLES,
  authorityFor,
  can,
  claimAmount,
  claimRefusal,
  emptyDraft,
  inScope,
  isEligible,
  oppRefusal,
  premiumFor,
  seedHub,
  submissionGaps,
  usd,
  type Action,
  type ApplicationDraft,
  type HubDb,
  type InsuranceRole,
  type Pathway,
} from "./domain";

// Practice records for the insurance screens. The insurance API does not exist
// yet (insurance back end list for Leke, items 63 to 91), so the Insurance Hub
// and the compliance desk keep their records in this browser's localStorage,
// on this site only: an application made on insurance.beldium.com is not seen
// on compliance.beldium.com until the API holds it. Every page that reads these
// stores shows the PracticeBanner. No passwords or files are stored.

const HUB_KEY = "beldium-insurance-hub-practice-v1";
const APP_KEY = "beldium-insurance-application-practice-v1";
const DESK_KEY = "beldium-insurance-desk-practice-v1";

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
  return { read, update, set: write, reset, useStore };
}

const hub = createStore<HubDb>(HUB_KEY, seedHub);
const application = createStore<ApplicationDraft | null>(APP_KEY, () => null);
const desk = createStore<DeskDb>(DESK_KEY, seedDesk);

export const useHub = hub.useStore;
export const useApplication = application.useStore;
export const useDesk = desk.useStore;
export const resetHub = hub.reset;
export const resetDesk = desk.reset;

/** Result of a practice action: ok, or the refusal the API will also give. */
export type Result = { ok: true; message: string } | { ok: false; error: string };
const ok = (message: string): Result => ({ ok: true, message });
const no = (error: string): Result => ({ ok: false, error });

const now = () => new Date().toISOString();
const rid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

function logHub(db: HubDb, kind: string, record: string, detail: string) {
  db.events.unshift({ id: rid("EVT"), time: now(), kind, record, actor: db.profile.role, detail });
  db.notifications.unshift(`${kind}: ${record}`);
}

// ---------------------------------------------------------------------------
// Insurance Hub actions

export function setWorkingRole(role: InsuranceRole) {
  hub.update((db) => {
    db.profile.role = role;
    db.profile.authority = authorityFor(role);
  });
}

export function markNotificationsRead() {
  hub.update((db) => {
    db.notificationsRead = db.notifications.length;
  });
}

export function advanceOpportunity(id: string, action: Action): Result {
  const db = hub.read();
  const o = db.opps.find((x) => x.id === id);
  if (!o) return no("Opportunity not found.");
  const refusal = oppRefusal(db.profile, o, action);
  if (refusal) return no(refusal);
  const to = OPP_FLOW[o.stage]!.to;
  hub.update((d) => {
    const opp = d.opps.find((x) => x.id === id)!;
    opp.stage = to;
    if (action === "issue") {
      const policyId = `POL-${opp.id.slice(-3)}`;
      d.policies.push({
        id: policyId,
        name: opp.name,
        product: opp.product,
        transaction: opp.transaction,
        value: opp.value,
        premium: premiumFor(opp),
        status: "Active",
        expiry: "2027-12-31",
        route: opp.route,
        deductible: 5000,
        version: 1,
        coverage: "Effective",
        source: opp.source,
      });
      logHub(
        d,
        "Coverage record sent to Finance and the originating sector",
        policyId,
        "Practice event only.",
      );
    }
    logHub(d, "Insurance workflow updated", opp.id, to);
  });
  return ok(`Moved to ${to}.`);
}

export function requestOppInformation(id: string, text: string): Result {
  if (hub.read().profile.role === "Internal Auditor")
    return no("The Internal Auditor role is read only.");
  if (!text.trim()) return no("Say what information you need.");
  hub.update((d) => {
    d.opps.find((x) => x.id === id)!.request = text;
    logHub(d, "Information requested", id, text);
  });
  return ok("Information request recorded.");
}

export function confirmReinsurance(id: string): Result {
  if (!can(hub.read().profile.role, "reinsurance"))
    return no("Only a Reinsurance Manager can confirm placement.");
  hub.update((d) => {
    d.opps.find((x) => x.id === id)!.reinsurance = true;
    logHub(d, "Reinsurance placement confirmed", id, "Practice placement.");
  });
  return ok("Reinsurance placement confirmed.");
}

export function createOpportunity(input: {
  source: string;
  name: string;
  product: string;
  value: number;
  transaction: string;
}): Result {
  const db = hub.read();
  const p = db.profile;
  if (!isEligible(p)) return no("Your eligibility restricts new opportunities.");
  if (!ORIGINATING_ROLES.includes(p.role))
    return no("Your working role cannot originate an opportunity.");
  if (!inScope(p, input.product)) return no("This class is outside your approved eligibility.");
  if (!input.name.trim() || !input.transaction.trim())
    return no("Give a name and a source reference.");
  if (db.opps.some((o) => o.transaction === input.transaction))
    return no("An opportunity already exists for that source transaction.");
  if (!(input.value > 0)) return no("The sum insured must be above zero.");
  const id = `INS-REQ-${String(db.opps.length + 1).padStart(3, "0")}`;
  hub.update((d) => {
    d.opps.push({
      id,
      name: input.name,
      sector: input.source,
      source: input.source,
      transaction: input.transaction,
      product: input.product,
      value: input.value,
      rate: 1.5,
      stage: "Opportunity",
      route: "Route to be confirmed",
      quantity: 0,
      retention: 600000,
      version: 1,
    });
    logHub(d, "Insurance requirement created", id, input.source);
  });
  return ok(`${id} created.`);
}

export function reportIncident(input: { name: string; policy: string; loss: number }): Result {
  const db = hub.read();
  if (!can(db.profile.role, "claim")) return no("Work as a Claims Officer to report an incident.");
  const pol = db.policies.find((x) => x.id === input.policy);
  if (!pol || pol.coverage !== "Effective") return no("Pick a policy whose coverage is effective.");
  if (!(input.loss >= 0)) return no("The loss cannot be negative.");
  if (!input.name.trim()) return no("Describe the incident.");
  const id = `CLM-${Date.now().toString().slice(-6)}`;
  hub.update((d) => {
    d.claims.push({
      id,
      name: input.name,
      policy: pol.id,
      stage: "Incident",
      loss: input.loss,
      deductible: pol.deductible,
      limit: pol.value,
      source: pol.source,
      description: "First notification of loss.",
      dispute: false,
    });
    logHub(d, "Incident reported", id, pol.id);
  });
  return ok(`${id} reported.`);
}

export function advanceClaim(id: string, action: Action): Result {
  const db = hub.read();
  const c = db.claims.find((x) => x.id === id);
  if (!c) return no("Claim not found.");
  const refusal = claimRefusal(db.profile, c, action);
  if (refusal) return no(refusal);
  const next = CLAIM_STAGES[CLAIM_STAGES.indexOf(c.stage) + 1]!;
  hub.update((d) => {
    const claim = d.claims.find((x) => x.id === id)!;
    claim.stage = next;
    logHub(
      d,
      "Claim stage updated",
      id,
      next === "Settled"
        ? `Settlement recorded: ${usd(claimAmount(claim))}. No money moved.`
        : next,
    );
  });
  return ok(`Moved to ${next}.`);
}

export function openDispute(id: string, reason: string): Result {
  if (!can(hub.read().profile.role, "claim"))
    return no("Only a Claims Officer can open a dispute.");
  if (!reason.trim()) return no("Give the reason for the dispute.");
  hub.update((d) => {
    const c = d.claims.find((x) => x.id === id)!;
    c.dispute = true;
    c.disputeReason = reason;
    logHub(d, "Dispute opened", id, reason);
  });
  return ok("Dispute opened.");
}

export function resolveDispute(id: string, reason: string): Result {
  if (!can(hub.read().profile.role, "legal"))
    return no("Only a Legal Officer can resolve a dispute.");
  if (!reason.trim()) return no("Give the reasoned resolution.");
  hub.update((d) => {
    const c = d.claims.find((x) => x.id === id)!;
    c.dispute = false;
    logHub(d, "Dispute resolved", id, reason);
  });
  return ok("Dispute resolved.");
}

export function policyChange(id: string): Result {
  if (hub.read().profile.role === "Internal Auditor")
    return no("The Internal Auditor role is read only.");
  hub.update((d) => {
    d.policies.find((x) => x.id === id)!.coverage = "Deficiency";
    logHub(
      d,
      "Coverage deficiency identified",
      id,
      "Material change needs an endorsement. No automatic extension.",
    );
  });
  return ok("Coverage marked deficient until an endorsement is issued.");
}

export function endorsePolicy(id: string, value: number): Result {
  const db = hub.read();
  const pol = db.policies.find((x) => x.id === id)!;
  if (!can(db.profile.role, "endorse")) return no("Policy authority is needed to endorse.");
  if (pol.coverage !== "Deficiency")
    return no("Only a policy with a coverage deficiency needs an endorsement.");
  if (!(value > 0)) return no("The revised limit must be above zero.");
  hub.update((d) => {
    const p = d.policies.find((x) => x.id === id)!;
    p.value = value;
    p.version += 1;
    p.coverage = "Effective";
    logHub(d, "Endorsement issued", id, `New limit ${usd(value)}`);
  });
  return ok("Endorsement issued.");
}

export function renewPolicy(id: string, expiry: string): Result {
  if (!can(hub.read().profile.role, "endorse")) return no("Policy authority is needed to renew.");
  if (!expiry) return no("Pick the new expiry date.");
  hub.update((d) => {
    const p = d.policies.find((x) => x.id === id)!;
    p.expiry = expiry;
    p.version += 1;
    p.status = "Active";
    p.coverage = "Effective";
    logHub(d, "Policy renewed", id, expiry);
  });
  return ok("Policy renewed.");
}

export function expirePolicy(id: string): Result {
  if (!can(hub.read().profile.role, "endorse"))
    return no("Policy authority is needed to expire a policy.");
  hub.update((d) => {
    const p = d.policies.find((x) => x.id === id)!;
    p.status = "Expired";
    p.coverage = "Expired";
    logHub(d, "Policy expired", id, "Expiry recorded.");
  });
  return ok("Policy expired.");
}

export function declareShipment(id: string, value: number, route: string): Result {
  const db = hub.read();
  const pol = db.policies.find((x) => x.id === id)!;
  if (db.profile.role === "Internal Auditor") return no("The Internal Auditor role is read only.");
  if (!(value > 0) || value > pol.value || route !== pol.route || pol.coverage !== "Effective")
    return no("Declaration not eligible: the value, route or coverage condition is not met.");
  hub.update((d) => logHub(d, "Eligible declaration recorded", id, `Shipment ${usd(value)}`));
  return ok("Declaration recorded.");
}

export function addProduct(input: { name: string; jurisdiction: string; rate: number }): Result {
  const p = hub.read().profile;
  if (!isEligible(p)) return no("Your eligibility restricts product setup.");
  if (!can(p.role, "admin"))
    return no("Only the Institutional Administrator or Compliance Officer can add products.");
  if (!inScope(p, input.name)) return no("This class is outside your approved eligibility.");
  if (!input.name.trim()) return no("Name the insurance class.");
  hub.update((d) => {
    d.products.push({ id: `PRD-${d.products.length + 1}`, ...input, status: "Configured" });
    logHub(d, "Product configured", "Institution", input.name);
  });
  return ok("Product added.");
}

// ---------------------------------------------------------------------------
// The signed-in institution's own application

export function startApplication(pathway: Pathway) {
  application.set(emptyDraft(pathway));
}

export function saveApplication(fn: (d: ApplicationDraft) => void) {
  const current = application.read();
  if (!current) return;
  const next = structuredClone(current);
  fn(next);
  application.set(next);
}

export function discardApplication() {
  application.set(null);
}

export function submitApplication(): Result {
  const d = application.read();
  if (!d) return no("Start the application first.");
  if (d.status !== "Draft" && d.status !== "Additional information required")
    return no("This application is already with the compliance desk.");
  const gaps = submissionGaps(d);
  if (gaps.length) return no(gaps[0]!);
  saveApplication((x) => {
    x.status = "Submitted";
    x.reference = x.reference ?? rid("INS-APP");
    x.submittedAt = now();
  });
  return ok("Application submitted to the insurance compliance desk.");
}

// ---------------------------------------------------------------------------
// Compliance desk actions

function logDesk(db: DeskDb, action: string, ref: string, detail = "") {
  db.audit.unshift({ time: now(), actor: db.role, action, ref, detail });
}

export function setDeskRole(role: DeskRole) {
  desk.update((d) => {
    d.role = role;
  });
}

export function assignCase(id: string): Result {
  if (desk.read().role !== "Institutional Intake Officer")
    return no("Only the Institutional Intake Officer accepts and assigns cases.");
  desk.update((d) => {
    const c = d.cases.find((x) => x.id === id)!;
    c.assigned = true;
    c.status = "Assigned";
    logDesk(d, "Case assigned", id, "Specialist teams assigned");
  });
  return ok("Case accepted and assigned.");
}

export function markIncomplete(id: string): Result {
  if (desk.read().role !== "Institutional Intake Officer")
    return no("Only the Institutional Intake Officer marks a case incomplete.");
  desk.update((d) => {
    d.cases.find((x) => x.id === id)!.status = "Incomplete";
    logDesk(d, "Intake incomplete", id);
  });
  return ok("Case marked incomplete.");
}

export function declareConflict(id: string, reason: string): Result {
  if (!canEdit(desk.read().role)) return no("This role cannot declare conflicts on a case.");
  if (!reason.trim()) return no("Describe the conflict.");
  desk.update((d) => {
    const c = d.cases.find((x) => x.id === id)!;
    c.conflict = true;
    c.conflictReason = reason;
    logDesk(d, "Conflict declared", id, reason);
  });
  return ok("Conflict recorded. The decision is locked until the case is reassigned.");
}

export function recordEvidence(
  id: string,
  index: number,
  status: EvidenceStatus,
  reason: string,
): Result {
  if (!canVerifyEvidence(desk.read().role))
    return no(
      "Only the Regulatory Compliance Officer or Corporate Verification Officer records evidence findings.",
    );
  if (!reason.trim()) return no("Give the reason for the finding.");
  desk.update((d) => {
    const doc = d.cases.find((x) => x.id === id)!.docs[index]!;
    const prev = doc.status;
    doc.status = status;
    doc.note = reason;
    logDesk(d, "Evidence finding", id, `${doc.name}: ${prev} to ${status}; ${reason}`);
  });
  return ok("Evidence finding recorded.");
}

export function viewEvidence(id: string, name: string) {
  desk.update((d) => logDesk(d, "Evidence preview opened", id, name));
}

export function recordAssessment(
  id: string,
  category: Category,
  input: {
    finding: Finding;
    score: number;
    reason: string;
    noConflict: boolean;
    financial?: Record<string, number> | undefined;
  },
): Result {
  const db = desk.read();
  const c = db.cases.find((x) => x.id === id)!;
  if (db.role !== CATEGORY_ROLE[category])
    return no(`Only the ${CATEGORY_ROLE[category]} records the ${category} assessment.`);
  if (!c.assigned) return no("The case has not been accepted and assigned yet.");
  if (c.conflict) return no("A conflict is open on this case.");
  if (!input.noConflict) return no("Confirm that you have no material conflict.");
  if (!input.reason.trim()) return no("Write your findings and reasoning.");
  if (!(input.score >= 0 && input.score <= 100)) return no("The score must be from 0 to 100.");
  desk.update((d) => {
    const cs = d.cases.find((x) => x.id === id)!;
    const a = cs.assess.find((x) => x.name === category)!;
    const prev = a.status;
    a.status = input.finding;
    a.score = input.score;
    a.note = input.reason;
    if (category === "Financial" && input.financial) {
      const { capital = 0, required = 0, liquid = 0, liabilities = 0 } = input.financial;
      a.note += ` | Capital ratio ${required > 0 ? ((capital / required) * 100).toFixed(1) + "%" : "n/a"}; liquidity ratio ${liabilities > 0 ? (liquid / liabilities).toFixed(2) : "n/a"}. Not a statutory determination.`;
    }
    a.reviewer = d.role;
    cs.status = readyForDecision(cs) ? "Final decision pending" : "Assessment in progress";
    logDesk(d, "Specialist finding", id, `${category}: ${prev} to ${a.status}; ${input.reason}`);
  });
  return ok("Assessment saved.");
}

export function raiseRequest(id: string, text: string): Result {
  if (!canEdit(desk.read().role)) return no("This role cannot raise information requests.");
  if (!text.trim()) return no("Say what evidence or clarification you need.");
  desk.update((d) => {
    const c = d.cases.find((x) => x.id === id)!;
    c.requests.push({ text, status: "Open" });
    c.status = "Additional information required";
    logDesk(d, "Information requested", id, text);
  });
  return ok("Request raised.");
}

export function resolveRequest(id: string, index: number, reason: string): Result {
  if (!canEdit(desk.read().role)) return no("This role cannot resolve information requests.");
  if (!reason.trim()) return no("Give the reviewed response and reasoning.");
  desk.update((d) => {
    const r = d.cases.find((x) => x.id === id)!.requests[index]!;
    r.status = "Resolved";
    r.resolution = reason;
    logDesk(d, "Information resolved", id, reason);
  });
  return ok("Request resolved.");
}

export function issueDecision(
  id: string,
  input: { outcome: Outcome; scope: string[]; reason: string; conditions: string; stepUp: boolean },
): Result {
  const db = desk.read();
  const c = db.cases.find((x) => x.id === id)!;
  const refusal = decisionRefusal(
    db.role,
    c,
    input.outcome,
    input.scope,
    input.reason,
    input.conditions,
  );
  if (refusal) return no(refusal);
  if (!input.stepUp) return no("Confirm the decision with your second sign-in step.");
  desk.update((d) => {
    const cs = d.cases.find((x) => x.id === id)!;
    if (cs.decision) cs.history.push(cs.decision);
    cs.decision = {
      outcome: input.outcome,
      scope: ["Approved", "Conditionally approved", "Restricted"].includes(input.outcome)
        ? input.scope
        : [],
      reason: input.reason,
      conditions: input.conditions,
      date: now(),
      reviewer: d.role,
    };
    cs.status = input.outcome;
    logDesk(d, "Independent decision", id, `${input.outcome}: ${input.reason}`);
  });
  return ok("Eligibility record issued.");
}

export function createAlert(input: Omit<Alert, "id" | "status">): Result {
  if (desk.read().role !== "Compliance Monitoring Officer")
    return no("Only the Compliance Monitoring Officer creates alerts.");
  if (!input.title.trim() || !input.action.trim())
    return no("Give the finding and the corrective action.");
  desk.update((d) => {
    d.alerts.push({ ...input, id: `MON-${Date.now().toString().slice(-6)}`, status: "Open" });
    logDesk(d, "Monitoring alert created", input.caseId, input.title);
  });
  return ok("Alert created.");
}

export function updateAlert(id: string, status: Alert["status"], action: string): Result {
  if (desk.read().role !== "Compliance Monitoring Officer")
    return no("Only the Compliance Monitoring Officer updates alerts.");
  if (!action.trim()) return no("Write the finding or corrective action.");
  desk.update((d) => {
    const a = d.alerts.find((x) => x.id === id)!;
    a.status = status;
    a.action = action;
    logDesk(d, "Monitoring updated", a.caseId, `${status}: ${action}`);
  });
  return ok("Alert updated.");
}

export function decideAppeal(
  id: string,
  input: { finding: "Upheld" | "Remanded for reassessment"; reason: string; noConflict: boolean },
): Result {
  if (desk.read().role !== "Appeals Review Officer")
    return no("Only an Appeals Review Officer decides appeals.");
  if (!input.noConflict) return no("Confirm you are independent of the original decision.");
  if (!input.reason.trim()) return no("Give the reasons for the appeal decision.");
  desk.update((d) => {
    const ap = d.appeals.find((x) => x.id === id)!;
    ap.status = input.finding;
    ap.finding = input.reason;
    if (input.finding === "Remanded for reassessment")
      d.cases.find((x) => x.id === ap.caseId)!.status = "Reassessment required";
    logDesk(d, "Appeal decision", ap.caseId, `${input.finding}: ${input.reason}`);
  });
  return ok("Appeal recorded. The original decision is kept in history.");
}
