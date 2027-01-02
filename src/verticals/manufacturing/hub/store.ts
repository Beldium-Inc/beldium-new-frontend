import * as React from "react";

import {
  INSTITUTION_DECISIONS,
  INSTITUTION_STAGES,
  PARTICIPATION_MODELS,
  PROFESSIONAL_STAGES,
  bidRefusal,
  requiredDocuments,
  seedHub,
  stepRefusal,
  type Decisions,
  type HubDb,
  type HubProfile,
  type Step,
} from "./domain";

// Practice records for the Manufacturing Hub. The manufacturing API does not
// exist yet (back end list for Leke, items 109 onward), so the hub keeps its
// records in this browser's localStorage, on manufacturing.beldium.com only.
// An application made here is not seen on the compliance site until the API
// holds it. Every page shows the PracticeBanner. No passwords, codes or files
// are stored, and nothing is sent.

const HUB_KEY = "beldium-manufacturing-hub-practice-v1";
const APP_KEY = "beldium-manufacturing-hub-applications-practice-v1";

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

export type Doc = {
  id: string;
  category: string;
  name: string;
  issuer: string;
  issued: string;
  expiry: string;
  version: number;
};

export type Application = {
  kind: "institution" | "professional";
  /** How the person came in: new institution, existing Beldium institution, join, invitation. */
  path: string;
  stage: number;
  data: Record<number, Record<string, string>>;
  docs: Doc[];
  status: string;
  version: number;
  submittedAt?: string;
  invitation?: string;
};

export type Applications = { institution: Application | null; professional: Application | null };

const hub = createStore<HubDb>(HUB_KEY, seedHub);
const apps = createStore<Applications>(APP_KEY, () => ({ institution: null, professional: null }));

export const useHub = hub.useStore;
export const useApplications = apps.useStore;

export function resetHub() {
  hub.reset();
}

export type Result = { ok: true; message: string } | { ok: false; error: string };
const ok = (message: string): Result => ({ ok: true, message });
const no = (error: string): Result => ({ ok: false, error });
const now = () => new Date().toISOString();
const rid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

function log(db: HubDb, action: string, ref: string, before = "", after = "") {
  db.audit.unshift({
    id: rid("EVT"),
    action,
    ref,
    before,
    after,
    role: db.profile.role,
    time: now(),
  });
}

// ---------------------------------------------------------------------------
// Practice controls

export function setProfile(next: Partial<HubProfile>) {
  hub.update((db) => {
    db.profile = { ...db.profile, ...next };
  });
}

/** Practice only: stands in for decisions other Beldium services will send. */
export function setDecision<K extends keyof Decisions>(key: K, value: Decisions[K]) {
  hub.update((db) => {
    const before = db.decisions[key];
    db.decisions[key] = value;
    log(db, "Practice independent decision received", key, before, value);
  });
}

// ---------------------------------------------------------------------------
// The manufacturing journey (app.js action)

const stepMessages: Record<Step, string> = {
  rfq: "Marketplace RFQ submitted",
  commit: "Consolidated quotation accepted",
  receive: "Shipment received and verified",
  plan: "Production plan created",
  allocate: "Verified lot reserved",
  releaseOrder: "Production order released",
  start: "Manufacturing batch started",
  complete: "Actual output recorded",
  hold: "Production hold changed",
  qualityResult: "Independent quality result received",
  qualityRelease: "Product quality release recorded",
  dispatch: "Product dispatched",
  delivery: "Customer delivery acceptance recorded",
  settle: "Practice settlement recorded",
};

export function runStep(step: Step, extra: { output?: number; passed?: boolean } = {}): Result {
  const db = hub.read();
  const refusal = stepRefusal(db, step, extra.output !== undefined ? { output: extra.output } : {});
  if (refusal) return no(refusal);
  hub.update((d) => {
    const o = d.ops;
    switch (step) {
      case "rfq":
        o.rfq = "Submitted";
        log(d, stepMessages.rfq, "RFQ-001", "Draft", "Submitted");
        return;
      case "commit":
        o.commitment = "Accepted";
        o.reservation = o.demand;
        log(d, stepMessages.commit, "COM-001", "Not accepted", "Accepted");
        return;
      case "receive":
        o.received = o.demand;
        log(d, stepMessages.receive, "LOT-001");
        return;
      case "plan":
        o.planned = true;
        o.stage = "Planned";
        log(d, stepMessages.plan, "MO-001");
        return;
      case "allocate":
        o.allocated = o.demand;
        log(d, stepMessages.allocate, "LOT-001");
        return;
      case "releaseOrder":
        o.stage = "Released";
        log(d, stepMessages.releaseOrder, "MO-001");
        return;
      case "start":
        o.stage = "In production";
        o.consumed = o.allocated;
        log(d, stepMessages.start, "BATCH-001");
        return;
      case "complete":
        o.output = extra.output ?? 0;
        o.stage = "Completed";
        log(d, stepMessages.complete, "BATCH-001", "", String(o.output));
        return;
      case "hold":
        o.hold = !o.hold;
        log(d, o.hold ? "Production hold recorded" : "Production hold lifted", "BATCH-001");
        return;
      case "qualityResult":
        o.quality = extra.passed ? "Passed" : "Failed / quarantine";
        log(d, stepMessages.qualityResult, "QC-001", "", o.quality);
        return;
      case "qualityRelease":
        o.released = o.output;
        log(d, stepMessages.qualityRelease, "OUT-001");
        return;
      case "dispatch":
        o.dispatched = o.released;
        log(d, stepMessages.dispatch, "OUT-001");
        return;
      case "delivery":
        o.delivered = true;
        log(d, stepMessages.delivery, "DEL-001");
        return;
      case "settle":
        o.settled = true;
        log(d, stepMessages.settle, "SET-001");
        return;
    }
  });
  return ok(stepMessages[step]);
}

export function editDemand(quantity: number): Result {
  const db = hub.read();
  if (db.ops.commitment === "Accepted") return no("Cannot edit committed demand.");
  if (!(quantity >= 1 && quantity <= 100000))
    return no("Enter a quantity from 1 to 100,000 tonnes.");
  hub.update((d) => {
    d.ops.demand = quantity;
    d.ops.rfq = "Draft";
    log(d, "Industrial demand changed", "RFQ-001", "", String(quantity));
  });
  return ok("Demand updated");
}

export function recordDiscrepancy(qty: number): Result {
  if (!(qty > 0)) return no("Enter the unexplained quantity in tonnes.");
  hub.update((d) => {
    d.ops.variance = qty;
    log(d, "Material discrepancy recorded", "LOT-001", "", String(qty));
  });
  return ok("Discrepancy recorded; the journey is blocked until it is resolved");
}

export function resolveDiscrepancy(reason: string): Result {
  if (!(hub.read().ops.variance > 0)) return no("No discrepancy to resolve.");
  if (!reason.trim()) return no("Give the resolution reference and rationale.");
  hub.update((d) => {
    d.ops.variance = 0;
    log(d, "Material discrepancy resolved", "LOT-001", "", reason.trim());
  });
  return ok("Discrepancy resolved");
}

export function recordCosts(cost: number): Result {
  if (!(cost >= 0)) return no("Enter the costs in USD.");
  hub.update((d) => {
    d.ops.expenses = cost;
    log(d, "Manufacturing costs recorded", "COST-001", "", String(cost));
  });
  return ok("Costs recorded");
}

export function createBid(qty: number, price: number): Result {
  const refusal = bidRefusal(hub.read(), qty);
  if (refusal) return no(refusal);
  if (!(price > 0)) return no("Enter the bid price.");
  hub.update((d) => {
    const id = rid("BID");
    d.ops.bids.push({
      id,
      name: `Contract manufacturing · ${qty.toLocaleString("en-US")} t`,
      qty,
      price,
      status: "Draft",
    });
    log(d, "Manufacturing bid drafted", id);
  });
  return ok("Bid drafted");
}

export function moveBid(id: string, to: "Submitted" | "Selected"): Result {
  const db = hub.read();
  const b = db.ops.bids.find((x) => x.id === id);
  if (!b) return no("Bid not found.");
  if (b.status === "Selected") return no("This bid is already selected.");
  const refusal = bidRefusal(db, b.qty);
  if (refusal) return no("Blocked: available capacity or eligibility insufficient.");
  if (to === "Selected" && b.status !== "Submitted") return no("Submit the bid before selection.");
  hub.update((d) => {
    const bid = d.ops.bids.find((x) => x.id === id)!;
    bid.status = to;
    if (to === "Selected") d.ops.reservation += bid.qty;
    log(d, `Manufacturing bid ${to.toLowerCase()}`, id);
  });
  return ok(to === "Selected" ? "Practice selection recorded; capacity reserved" : "Bid submitted");
}

export function registerFacility(input: {
  name: string;
  location: string;
  capacity: number;
}): Result {
  if (!input.name.trim() || !input.location.trim()) return no("Fill in the name and location.");
  if (!(input.capacity >= 0)) return no("Enter the declared capacity in tonnes.");
  hub.update((d) => {
    const id = rid("BMF");
    // Declared capacity stays pending until manufacturing compliance verifies it.
    d.ops.facilities.push({
      id,
      name: input.name.trim(),
      location: input.location.trim(),
      status: "Pending review",
      capacity: input.capacity,
    });
    log(d, "Facility registered", id, "", "Pending review");
  });
  return ok("Facility registered, pending independent review");
}

export function addRecord(section: string, tab: string, name: string, details: string): Result {
  if (!name.trim() || !details.trim()) return no("Fill in the name and details.");
  hub.update((d) => {
    const id = rid("REC");
    d.ops.records.push({
      id,
      section,
      tab,
      name: name.trim(),
      details: details.trim(),
      status: "Draft",
    });
    log(d, "Draft record added", id);
  });
  return ok("Draft record added");
}

export function submitRequirement(kind: "Finance" | "Insurance"): Result {
  hub.update((d) =>
    log(d, `${kind} requirement submitted`, kind === "Finance" ? "FIN-REQ-001" : "INS-REQ-001"),
  );
  return ok(`${kind} requirement recorded. In practice mode nothing is sent.`);
}

// ---------------------------------------------------------------------------
// Applications (auth.js stageView, docs, submission)

export function startApplication(
  kind: "institution" | "professional",
  path: string,
  invitation?: string,
): Result {
  const a = apps.read();
  if (a[kind]) return no("You already have this application in progress.");
  apps.update((d) => {
    d[kind] = {
      kind,
      path,
      stage: 0,
      data: {},
      docs: [],
      status: "Draft",
      version: 1,
      ...(invitation ? { invitation } : {}),
    };
  });
  return ok("Application started");
}

/** Practice invitation check (auth.js invitation). */
export const PRACTICE_INVITATION = {
  code: "BELDIUM-DEMO",
  role: "Production Manager",
  facility: "Aster Chemical Works",
};

export function acceptInvitation(code: string): Result {
  if (code.trim() !== PRACTICE_INVITATION.code)
    return no("Invitation not found, expired or already used.");
  return startApplication("professional", "invite", code.trim());
}

function stagesFor(kind: "institution" | "professional") {
  return kind === "institution" ? INSTITUTION_STAGES : PROFESSIONAL_STAGES;
}

export function goToStage(kind: "institution" | "professional", i: number) {
  apps.update((d) => {
    const a = d[kind];
    if (!a || i < 0 || i >= stagesFor(kind).length) return;
    if (i > a.stage && !a.data[i]) return;
    a.stage = i;
  });
}

function editable(a: Application | null): a is Application {
  return !!a && (a.status === "Draft" || a.status === "Additional information required");
}

export function saveStage(
  kind: "institution" | "professional",
  values: Record<string, string>,
): Result {
  const a = apps.read()[kind];
  if (!editable(a)) return no("This application is not open for changes.");
  const stages = stagesFor(kind);
  const stage = stages[a.stage]!;
  if (stage.kind === "review") return no("Use Submit on the review stage.");
  if (stage.kind === "documents") {
    const missing = requiredDocuments(kind, a.data[2]?.["role"] ?? "").filter(
      (c) => !a.docs.some((d) => d.category === c),
    );
    if (missing.length) return no(`Add evidence for: ${missing.join(", ")}.`);
  } else if (Object.values(values).some((v) => !String(v).trim()))
    return no(
      stage.kind === "declarations"
        ? "Tick both declarations."
        : "Fill in every field on this stage.",
    );
  if (stage.fields.some((f) => f.kind === "number" && !(Number(values[f.key]) >= 0)))
    return no("Enter a number of zero or more.");
  apps.update((d) => {
    const app = d[kind]!;
    app.data[app.stage] =
      stage.kind === "documents" ? { documents: String(app.docs.length) } : { ...values };
    app.stage = Math.min(app.stage + 1, stages.length - 1);
  });
  return ok(`${stage.name} saved`);
}

export function addDocument(
  kind: "institution" | "professional",
  input: { category: string; name: string; issuer: string; issued: string; expiry: string },
): Result {
  const a = apps.read()[kind];
  if (!editable(a)) return no("This application is not open for changes.");
  if (
    !input.category ||
    !input.name.trim() ||
    !input.issuer.trim() ||
    !input.issued ||
    !input.expiry
  )
    return no("Fill in the classification, reference, issuer and both dates.");
  if (input.expiry < input.issued) return no("The expiry date cannot be before the issue date.");
  apps.update((d) => {
    const app = d[kind]!;
    const earlier = app.docs.filter((x) => x.category === input.category).length;
    app.docs.push({
      id: rid("DOC"),
      ...input,
      name: input.name.trim(),
      issuer: input.issuer.trim(),
      version: earlier + 1,
    });
  });
  return ok("Evidence recorded");
}

export function submitApplication(kind: "institution" | "professional", declared: boolean): Result {
  const a = apps.read()[kind];
  if (!editable(a)) return no("This application is not open for changes.");
  const stages = stagesFor(kind);
  if (stages.slice(0, -1).some((_, i) => !a.data[i]))
    return no("Complete every preceding stage before submission.");
  if (!declared) return no("Tick the declaration to submit.");
  apps.update((d) => {
    const app = d[kind]!;
    app.status = "Pending independent assessment";
    app.version += 1;
    app.submittedAt = now();
  });
  if (kind === "institution")
    hub.update((d) => {
      d.decisions.eligibility = "Pending independent assessment";
      log(d, "Institutional application submitted", "APP-001");
    });
  return ok("Submitted for independent assessment");
}

/** Reopens the application at its documents stage after a request for more evidence. */
export function reopenApplication(kind: "institution" | "professional") {
  apps.update((d) => {
    const app = d[kind];
    if (!app || app.status !== "Additional information required") return;
    app.status = "Draft";
    app.stage = stagesFor(kind).findIndex((s) => s.kind === "documents");
  });
}

export function withdrawApplication(kind: "institution" | "professional") {
  apps.update((d) => {
    d[kind] = null;
  });
}

/** Practice only: stands in for the manufacturing compliance decision on an application. */
export function practiceDecision(kind: "institution" | "professional", status: string): Result {
  const a = apps.read()[kind];
  if (!a || a.status === "Draft") return no("Submit the application first.");
  const result = kind === "institution" ? INSTITUTION_DECISIONS[status] : undefined;
  if (kind === "institution" && !result) return no("Choose a decision.");
  apps.update((d) => {
    d[kind]!.status = result?.application ?? status;
  });
  if (result) {
    const stage = INSTITUTION_STAGES.findIndex((s) => s.fields.some((f) => f.key === "model"));
    const model = PARTICIPATION_MODELS.find((m) => m === a.data[stage]?.["model"]);
    hub.update((d) => {
      const before = d.decisions.eligibility;
      d.decisions.eligibility = result.eligibility;
      // Approved also confirms the participation model the institution asked for.
      if (status === "Approved" && model) d.profile.model = model;
      log(d, "Practice compliance decision received", "MER-001", before, status);
    });
  }
  return ok(`Practice decision recorded: ${status}`);
}
