import * as React from "react";

import {
  ENTITLEMENT_FIELDS,
  accept,
  approvalLimit,
  bankAllowed,
  entitlement,
  initialise,
  invitation,
  issue,
  pickerEntries,
  registerInvited,
  review,
  rosterOf,
  routeProfessional,
  saveStage,
  stagesFor,
  type AccessState,
  type Context,
  type Mode,
  type PickerEntry,
  type ReviewAction,
} from "./access";
import {
  STAFF,
  apply,
  banks,
  project,
  receive,
  seed,
  uid,
  type ActionData,
  type Case,
  type DeskEvent,
  type DeskState,
  type Person,
} from "./model";

// Practice records for the Marketplace Compliance Hub on the compliance site.
// The marketplace compliance API does not exist yet (back end list for Leke,
// items 123 onward), so the buyer assessment cases and the professional access
// records live in this browser's localStorage under one key. Every page shows
// the PracticeBanner. No passwords, codes or files are stored, nothing is
// emailed and no bank is contacted.

const KEY = "beldium-marketplace-compliance-practice-v1";

export type Seat = "operator" | "assessor";

export type Practice = {
  version: 1;
  desk: DeskState;
  access: AccessState;
  /** Picker value ("account::context") each seat is working as. */
  acting: Record<Seat, string>;
  /** Activity count each person has seen, for the notification badge. */
  seen: Record<string, number>;
};

const DEFAULT_ACTING: Record<Seat, string> = {
  operator: "intake::intake",
  assessor: "analyst::analyst",
};

function seedPractice(): Practice {
  return {
    version: 1,
    desk: seed(),
    access: initialise(),
    acting: { ...DEFAULT_ACTING },
    seen: {},
  };
}

const EVENT = `${KEY}-change`;
let cache: Practice | null = null;

function read(): Practice {
  if (cache) return cache;
  if (typeof window === "undefined") return (cache = seedPractice());
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Practice) : null;
    cache = parsed?.version === 1 && parsed.desk && parsed.access ? parsed : seedPractice();
  } catch {
    cache = seedPractice();
  }
  return cache;
}

function write(next: Practice) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage full or disabled: the change still holds for this tab
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function usePractice(): Practice {
  return React.useSyncExternalStore(subscribe, read, read);
}

export function resetPractice() {
  write(seedPractice());
}

/** Result of a practice action: ok, or the refusal the API will also give. */
export type Result = { ok: true; message: string } | { ok: false; error: string };
const ok = (message: string): Result => ({ ok: true, message });
const no = (error: string): Result => ({ ok: false, error });

/** Runs a change on a copy of the practice records and saves it, or reports the refusal. */
function mutate(fn: (p: Practice) => string): Result {
  const next = structuredClone(read());
  try {
    syncBankAccess(next);
    const message = fn(next);
    syncBankAccess(next);
    write(next);
    return ok(message);
  } catch (err) {
    return no(err instanceof Error ? err.message : "The practice action was refused.");
  }
}

/** Bank assessment entitlement (professional access) decides which banks may assess. */
function syncBankAccess(p: Practice) {
  for (const b of banks) p.desk.bankAccess[b] = bankAllowed(p.access, b);
}

// ---------------------------------------------------------------------------
// Working as (practice only)

export type Acting = {
  seat: Seat;
  internal: boolean;
  entries: PickerEntry[];
  entry: PickerEntry | undefined;
  /** Account id, used for professional access actions. */
  account: string;
  /** Context key, used as the actor in the buyer assessment model. */
  key: string;
  context: Context | undefined;
  person: Person | undefined;
  mode: Mode | null;
  roster: Record<string, Person>;
};

export function actingFor(p: Practice, seat: Seat): Acting {
  const internal = seat === "operator";
  const entries = pickerEntries(p.access, internal);
  const wanted = entries.find((e) => e.value === p.acting[seat] && e.mode);
  const entry =
    wanted ??
    entries.find((e) => e.value === DEFAULT_ACTING[seat] && e.mode) ??
    entries.find((e) => e.mode === "work");
  const roster = rosterOf(p.access);
  const account = entry?.account ?? "";
  const context = p.access.accounts[account]?.contexts.find((c) => c.key === entry?.context);
  return {
    seat,
    internal,
    entries,
    entry,
    account,
    key: entry?.context ?? "",
    context,
    person: entry?.context ? roster[entry.context] : undefined,
    mode: entry?.mode ?? null,
    roster,
  };
}

export function useActing(seat: Seat): Acting {
  const p = usePractice();
  return React.useMemo(() => actingFor(p, seat), [p, seat]);
}

export function setActing(seat: Seat, value: string): Result {
  return mutate((p) => {
    const entry = pickerEntries(p.access, seat === "operator").find((e) => e.value === value);
    if (!entry?.mode) throw Error(entry ? `${entry.label}: ${entry.status}.` : "Unknown person.");
    p.acting[seat] = value;
    return `Working as ${entry.label}.`;
  });
}

/** Desk records with bank entitlement applied, as the screens should read them. */
export function deskView(p: Practice): DeskState {
  const desk = { ...p.desk, bankAccess: { ...p.desk.bankAccess } };
  for (const b of banks) desk.bankAccess[b] = bankAllowed(p.access, b);
  return desk;
}

/** The cases the acting person may open, each projected to what they may read. */
export function visibleCases(p: Practice, a: Acting): Case[] {
  if (a.mode !== "work") return [];
  const desk = deskView(p);
  return desk.cases
    .map((c) => project(desk, a.key, c, a.roster))
    .filter((c): c is Case => c !== null);
}

/** Activity the acting person may see (prototype safeEvents). */
export function visibleEvents(p: Practice, a: Acting): DeskEvent[] {
  const ids = new Set(visibleCases(p, a).map((c) => c.id));
  return p.desk.events.filter(
    (x) => ids.has(x.case) && (a.internal || x.organisation === a.person?.[1]),
  );
}

export function markSeen(seat: Seat) {
  const p = read();
  const a = actingFor(p, seat);
  const count = visibleEvents(p, a).length;
  if (p.seen[a.key] === count) return;
  const next = structuredClone(p);
  next.seen[a.key] = count;
  write(next);
}

// ---------------------------------------------------------------------------
// Buyer assessment actions

function workingActor(p: Practice, seat: Seat): Acting {
  const a = actingFor(p, seat);
  if (a.mode !== "work" || routeProfessional(p.access, a.account, a.key).status !== "Active")
    throw Error("Current professional authority is required. Pick an active person above.");
  return a;
}

const ACTION_MESSAGES: Record<string, string> = {
  intake: "Intake decision saved.",
  "institutional-finding": "Specialist finding saved.",
  request: "Evidence request sent to the practice Marketplace.",
  respond: "Practice buyer response recorded.",
  "institutional-decision": "Institutional decision issued.",
  assign: "Financial institution assigned.",
  accept: "Assignment accepted.",
  "decline-assignment": "Assignment declined and returned to Beldium.",
  "financial-finding": "Financial finding saved.",
  recommend: "Purchasing capacity recommendation submitted.",
  "financial-decision": "Purchasing capacity decision issued.",
  activate: "Marketplace participation activated.",
  reserve: "RFQ validated and capacity reserved.",
  release: "Reservation released.",
  commit: "Reservation committed.",
  settle: "Practice settlement recorded.",
  readiness: "Transaction financial readiness recorded.",
  commence: "Operational commencement authorised (practice).",
  monitor: "Monitoring finding recorded.",
  suspend: "Eligibility suspended.",
  appeal: "Appeal review recorded.",
  reassess: "Reassessment opened.",
};

export function deskAction(seat: Seat, caseId: string, action: string, data: ActionData): Result {
  return mutate((p) => {
    const a = workingActor(p, seat);
    apply(
      p.desk,
      a.key,
      caseId,
      action,
      { ...data, approvalLimit: approvalLimit(p.access, a.context) },
      a.roster,
    );
    return ACTION_MESSAGES[action] ?? "Workflow updated.";
  });
}

export function receiveApplication(
  seat: Seat,
  data: { id: string; name: string; registration: string; jurisdiction: string },
): Result {
  return mutate((p) => {
    const a = workingActor(p, seat);
    if (a.person?.[2] !== "intake") throw Error("Intake authority is required.");
    const id = data.id.trim();
    const registration = data.registration.trim();
    if (!/^\d{3,8}$/.test(id) || !registration.startsWith("DEMO-"))
      throw Error("Use a numeric reference and a fictional DEMO- registration.");
    if (!data.name.trim()) throw Error("Enter the fictional legal name.");
    receive(p.desk, { id, name: data.name.trim(), registration, jurisdiction: data.jurisdiction });
    p.desk.events.push({
      eventId: uid(),
      type: "buyer.application.submitted",
      source: "marketplace-compliance",
      recordId: "IBAR-" + id,
      schemaVersion: 1,
      timestamp: new Date().toISOString(),
      actor: a.key,
      organisation: STAFF,
      role: a.person[0],
      case: id,
    });
    return `Practice application IBAR-${id} received.`;
  });
}

// ---------------------------------------------------------------------------
// Professional access actions

function seatOf(org: string): Seat {
  return org === STAFF ? "operator" : "assessor";
}

function entryFor(p: Practice, seat: Seat, account: string): string | undefined {
  const entries = pickerEntries(p.access, seat === "operator").filter(
    (e) => e.account === account && e.mode,
  );
  return (entries.find((e) => e.mode === "onboarding") ?? entries[0])?.value;
}

export type InvitationCheck =
  | { ok: false; error: string }
  | {
      ok: true;
      ref: string;
      email: string;
      org: string;
      id: string;
      exists: boolean;
      title: string;
    };

/** Validates a reference and invited email (prototype invite screen). */
export function checkInvitation(seat: Seat, ref: string, email: string): InvitationCheck {
  try {
    const p = read();
    const i = invitation(p.access, ref.trim().toUpperCase(), email.trim().toLowerCase());
    if (seatOf(i.org) !== seat)
      return {
        ok: false,
        error:
          seat === "operator"
            ? "This invitation is for a financial institution. Open it from the assessor seat."
            : "This invitation is for Beldium compliance personnel. Open it from the operator seat.",
      };
    return {
      ok: true,
      ref: i.ref,
      email: i.email,
      org: i.org,
      id: i.id,
      title: i.title,
      exists: Boolean(Object.hasOwn(p.access.accounts, i.id)),
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invitation refused." };
  }
}

/** Links an invitation to its existing identity and works as that identity. */
export function linkInvitation(seat: Seat, ref: string, email: string): Result {
  return mutate((p) => {
    const i = invitation(p.access, ref, email);
    if (seatOf(i.org) !== seat) throw Error("This invitation belongs to the other seat.");
    accept(p.access, i, i.id);
    const value = entryFor(p, seat, i.id);
    if (value) p.acting[seat] = value;
    return `Invitation ${i.ref} linked. You are now working as ${i.id}, onboarding.`;
  });
}

/** Creates the invited Beldium identity after the simulated email and MFA checks. */
export function registerInvitation(
  seat: Seat,
  ref: string,
  email: string,
  profile: { first: string; last: string; display: string; country: string; privacy: boolean },
): Result {
  return mutate((p) => {
    if (seat !== "operator") throw Error("Bank identities come from the shared Finance Hub.");
    const x = registerInvited(p.access, ref, email, profile);
    const value = entryFor(p, seat, x.id);
    if (value) p.acting[seat] = value;
    return "Practice identity created. Continue with professional onboarding.";
  });
}

export function saveOnboarding(
  seat: Seat,
  invite: string,
  values: Record<string, string>,
  intent: "previous" | "save" | "advance",
  evidence?: { category: string; issuer: string; filename: string } | null,
): Result {
  return mutate((p) => {
    const a = actingFor(p, seat);
    const x = Object.hasOwn(p.access.applications, invite)
      ? p.access.applications[invite]
      : undefined;
    const stages = x ? stagesFor(x) : [];
    if (
      intent === "advance" &&
      x &&
      p.access.accounts[a.account]?.expiredEvidence &&
      stages[x.index]?.[0].includes("documentation") &&
      !String(values["f0"] ?? "").trim()
    )
      throw Error("Provide a current replacement evidence reference.");
    saveStage(p.access, a.account, x, values, intent === "advance", evidence ?? null);
    if (intent === "previous") x!.index = Math.max(0, x!.index - 1);
    if (x!.status === "Submitted") return "Application submitted for independent review.";
    return intent === "save" ? "Progress saved. Resume any time." : "Stage saved.";
  });
}

function adminActor(p: Practice, seat: Seat, permissions: string[]): string {
  const a = actingFor(p, seat);
  const r = routeProfessional(p.access, a.account, a.key);
  if (r.status !== "Active" || !permissions.includes(r.context?.permission ?? ""))
    throw Error("Active professional authority is required.");
  return a.account;
}

const REVIEW_MESSAGES: Record<ReviewAction, string> = {
  finding: "Independent finding recorded.",
  clarify: "Application returned for more information.",
  recommend: "Approval recommended.",
  approve: "Approved. PEAR-MC issued.",
  decline: "Application declined.",
  suspend: "Professional access suspended.",
  reinstate: "Professional access reinstated.",
  revoke: "Professional access revoked.",
};

export function reviewApplication(
  seat: Seat,
  invite: string,
  action: ReviewAction,
  data: { reason?: string; gate?: string; stepUp?: boolean },
): Result {
  return mutate((p) => {
    const actor = adminActor(p, seat, ["verify", "govern"]);
    const x = Object.hasOwn(p.access.applications, invite) ? p.access.applications[invite] : null;
    review(p.access, actor, x, action, data);
    return REVIEW_MESSAGES[action];
  });
}

export function issueInvitation(seat: Seat, id: string): Result {
  return mutate((p) => {
    const actor = adminActor(p, seat, ["invite"]);
    const org = actingFor(p, seat).context!.org;
    const i = issue(
      p.access,
      actor,
      id.trim().toLowerCase(),
      org,
      org === STAFF ? "Corporate Verification Officer" : "Credit Analyst",
      org === STAFF ? "institutional" : "finance",
    );
    return `Invitation ${i.ref} issued to ${i.email} (practice, nothing is emailed).`;
  });
}

export function requestEntitlement(seat: Seat, fields: Record<string, string>): Result {
  return mutate((p) => {
    const a = actingFor(p, seat);
    if (a.mode !== "entitlement")
      throw Error("Only the authorised institutional administrator can submit this request.");
    entitlement(p.access, a.account, "request", fields);
    return "Entitlement request submitted to practice Finance Compliance.";
  });
}

export function decideEntitlement(
  seat: Seat,
  data: { outcome: string; reason: string; stepUp: boolean },
): Result {
  return mutate((p) => {
    const actor = adminActor(p, seat, ["govern"]);
    entitlement(p.access, actor, "decision", data);
    return `Entitlement decision recorded: ${data.outcome}.`;
  });
}

export { ENTITLEMENT_FIELDS };
