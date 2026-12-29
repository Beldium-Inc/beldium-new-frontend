// Marketplace Compliance Hub, buyer assessment model. A typed port of the
// prototype's dist/model.mjs (Beldium Marketplace Compliance Hub v3): the
// records IBAR, BCAD, BER, PCAR, PCR, MPR, PCRR, FMR, BCMR and TFRR, the
// people of each division, the case scope and every delegated authority check.
//
// Practice data only. The rules here are what the back end must enforce on
// every request (back end list for Leke, items 123 onward). Two changes from
// the prototype: the typed step-up code is replaced by a simulated step-up
// confirmation (data.stepUp === true), and the bugs listed in BUGS_FIXED below.

export const institutional = [
  "Corporate identity",
  "Representative authority",
  "Beneficial ownership",
  "Regulatory standing",
  "Trade compliance",
  "Commercial legitimacy",
  "Financial crime screening",
  "Legal capacity",
  "Institutional risk",
] as const;

export const financial = [
  "Banking verification",
  "Financial statements",
  "Working capital",
  "Credit assessment",
  "Trade finance",
  "Treasury review",
  "Independent risk review",
] as const;

export type InstitutionalGate = (typeof institutional)[number];
export type FinancialGate = (typeof financial)[number];

/** [title, organisation, delegated authority]. */
export type Person = readonly [title: string, org: string, permission: string];

/** The buyer assessment people of both divisions, keyed as in the prototype. */
export const people: Record<string, Person> = {
  intake: ["Intake Officer", "Beldium", "intake"],
  specialist: ["Institutional Specialist", "Beldium", "institutional"],
  approver: ["Senior Institutional Approver", "Beldium", "ber"],
  operations: ["Activation Coordinator", "Beldium", "operations"],
  appeals: ["Appeals Review Officer", "Beldium", "appeal"],
  audit: ["Internal Auditor", "Beldium", "audit"],
  analyst: ["Financial Analyst", "Meridian Demo Bank", "finance"],
  credit: ["Senior Financial Approver", "Meridian Demo Bank", "pcr"],
  atlas: ["Financial Analyst", "Atlas Demo Bank", "finance"],
  atlascredit: ["Senior Financial Approver", "Atlas Demo Bank", "pcr"],
  restricted: ["Relationship Manager", "Restricted Demo Bank", "restricted"],
};

export const STAFF = "Beldium";
export const banks = ["Meridian Demo Bank", "Atlas Demo Bank", "Restricted Demo Bank"] as const;

/** Highest aggregate limit any financial decision may set (prototype: 10,000,000). */
export const CEILING = 10_000_000;

export const amount = (n: number) => "USD " + Number(n).toLocaleString("en-US");

const DAY = 86_400_000;

/** Random id; falls back when crypto.randomUUID is missing (non-secure http). */
export function uid(): string {
  const c = globalThis.crypto as Crypto | undefined;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () =>
    Math.floor(Math.random() * 16).toString(16),
  );
}

// ---------------------------------------------------------------------------
// Records

type Versioned = { id: string; version: number };

/** BER: Buyer Eligibility Record, Beldium's institutional decision. */
export type Ber = Versioned & {
  status: "Approved" | "Declined" | "Suspended";
  expires: string;
  scope: string;
  authority?: string;
  reason?: string;
  /** BCAD: Buyer Compliance Assessment Dossier reference. */
  dossier?: string;
};

/** PCAR: Purchasing Capacity Assessment Referral to a financial institution. */
export type Pcar = Versioned & {
  status: "Referred" | "Assigned";
  ber: string;
  bank?: string;
};

/** PCR: Purchasing Capacity Record, owned by the assessing bank. */
export type Pcr = Versioned & {
  status: "Approved" | "Declined" | "Suspended";
  expires: string;
  single: number;
  aggregate: number;
  currency: "USD";
  bank: string;
  sources: string[];
  authority?: string;
  reason?: string;
  methodology?: string;
  payment?: string[];
  classification?: string;
};

/** MPR: Marketplace Participation Record, references the BER and PCR versions. */
export type Mpr = Versioned & {
  status: "Active" | "Review required" | "Suspended";
  ber: number;
  pcr: number;
};

/** PCRR: Purchasing Capacity Reservation Record (exposure against a PCR). */
export type Exposure = {
  id: string;
  amount: number;
  status: "Reserved" | "Committed" | "Released" | "Settled";
  expires?: string;
};

/** TFRR: Transaction Financial Readiness Record. */
export type Readiness = Versioned & {
  status: "Financially ready" | "Evidence required";
  exposure: string;
  pcr: number;
  authority: string;
  reason: string;
};

export type Finding = { actor: string; finding: string };

export type EvidenceRequest = {
  id: string;
  division: "Financial" | "Institutional";
  reason: string;
  deadline: string;
  actor: string;
  status: "Open" | "Response received";
  response?: string;
};

/** BCMR (institutional) or FMR (financial) monitoring finding. */
export type MonitoringFinding = {
  id: string;
  actor: string;
  reason: string;
  status: "Review required";
  review: string;
};

export type Appeal = { id: string; reason: string; reviewer: string; status: string };
export type Condition = { id: string; text: string; resolved: boolean };

export type Snapshot = {
  ber?: Ber | undefined;
  pcr?: Pcr | undefined;
  mpr?: Mpr | undefined;
  ready?: Readiness | null | undefined;
};

export type HistoryEntry = {
  action: string;
  actor: string;
  time: string;
  previous: Snapshot;
  updated: Snapshot;
  reason: string;
};

/** IBAR: Institutional Buyer Assessment Request, one per buyer application. */
export type Case = {
  id: string;
  name: string;
  registration: string;
  jurisdiction: string;
  mineral: string;
  origin: string;
  quantity: number;
  requested: number;
  intake: "Submitted" | "Accepted" | "Incomplete";
  inst: Partial<Record<InstitutionalGate, Finding>>;
  fin: Partial<Record<FinancialGate, Finding>>;
  requests: EvidenceRequest[];
  exposure: Exposure[];
  history: HistoryEntry[];
  sources: string[];
  monitor: MonitoringFinding[];
  appeals: Appeal[];
  conditions: Condition[];
  ready: Readiness | null;
  share: boolean;
  ber?: Ber | undefined;
  pcar?: Pcar | undefined;
  pcr?: Pcr | undefined;
  mpr?: Mpr | undefined;
  bank?: string | null | undefined;
  accepted?: boolean | undefined;
  recommended?: string | null | undefined;
};

export type DeskEvent = {
  eventId: string;
  type: string;
  source: string;
  recordId: string;
  schemaVersion: number;
  timestamp: string;
  actor: string;
  organisation: string;
  role: string;
  case: string;
};

export type DeskState = {
  cases: Case[];
  events: DeskEvent[];
  bankAccess: Record<string, boolean>;
};

export type Application = {
  id: string;
  name: string;
  registration: string;
  jurisdiction: string;
};

const active = (r: { status: string; expires: string } | undefined | null) =>
  r?.status === "Approved" && Date.parse(r.expires) > Date.now();
const expiry = () => new Date(Date.now() + 90 * DAY).toISOString();

function record<T extends Versioned, F extends Omit<T, "id" | "version">>(
  id: string,
  previous: Versioned | undefined | null,
  fields: F,
): T {
  return { id, version: (previous?.version ?? 0) + 1, ...fields } as unknown as T;
}

export function seed(): DeskState {
  const state: DeskState = {
    cases: [],
    events: [],
    bankAccess: { [banks[0]]: true, [banks[1]]: true, [banks[2]]: false },
  };
  receive(state, {
    id: "001",
    name: "Aster Vale Mineral Processing Ltd",
    registration: "DEMO-SG-8401",
    jurisdiction: "Singapore",
  });
  receive(state, {
    id: "002",
    name: "North Fen Materials Ltd",
    registration: "DEMO-GB-2325",
    jurisdiction: "United Kingdom",
  });
  receive(state, {
    id: "003",
    name: "Juniper Ridge Refining Ltd",
    registration: "DEMO-CA-3942",
    jurisdiction: "Canada",
  });
  const c = state.cases[1]!;
  c.intake = "Accepted";
  c.inst = Object.fromEntries(
    institutional.map((x) => [
      x,
      { actor: "specialist", finding: "Corroborated against fictional evidence" },
    ]),
  );
  c.ber = record<Ber, Omit<Ber, "id" | "version">>("BER-002", null, {
    status: "Approved",
    expires: expiry(),
    scope: "Lithium concentrate • Nigeria to United Kingdom",
  });
  c.bank = banks[1];
  c.accepted = true;
  const d = state.cases[2]!;
  d.intake = "Accepted";
  d.inst = structuredClone(c.inst);
  d.fin = Object.fromEntries(
    financial.map((x) => [x, { actor: "analyst", finding: "Reviewed against fictional evidence" }]),
  );
  d.ber = record<Ber, Omit<Ber, "id" | "version">>("BER-003", null, {
    status: "Approved",
    expires: expiry(),
    scope: "Lithium concentrate • Nigeria to Canada",
  });
  d.bank = banks[0];
  d.accepted = true;
  d.recommended = "analyst";
  d.sources = ["DEMO-FACILITY-A"];
  d.pcr = record<Pcr, Omit<Pcr, "id" | "version">>("PCR-003", null, {
    status: "Approved",
    expires: expiry(),
    single: 2_000_000,
    aggregate: 5_000_000,
    currency: "USD",
    bank: banks[0],
    sources: d.sources,
  });
  d.mpr = record<Mpr, Omit<Mpr, "id" | "version">>("MPR-003", null, {
    status: "Active",
    ber: 1,
    pcr: 1,
  });
  d.exposure = [
    { id: "PCRR-DEMO-C", amount: 1_800_000, status: "Committed" },
    { id: "PCRR-DEMO-R", amount: 700_000, status: "Reserved", expires: expiry() },
  ];
  return state;
}

export function receive(state: DeskState, data: Application): Case {
  if (
    state.cases.some(
      (x) =>
        x.id === data.id ||
        (x.registration === data.registration && x.jurisdiction === data.jurisdiction),
    )
  )
    throw Error("Duplicate institutional application. Review the original IBAR.");
  const c: Case = {
    ...data,
    mineral: "Lithium concentrate",
    origin: "Nigeria",
    quantity: 12000,
    requested: 6_000_000,
    intake: "Submitted",
    inst: {},
    fin: {},
    requests: [],
    exposure: [],
    history: [],
    sources: [],
    monitor: [],
    appeals: [],
    conditions: [],
    ready: null,
    share: true,
  };
  state.cases.push(c);
  return c;
}

/**
 * Case scope (prototype scope()). Beldium people see every case, except the
 * external auditor who sees the one seeded case 003. Bank people see only the
 * cases assigned to their own bank, while the bank holds assessment
 * entitlement and the buyer's data sharing authorisation stands.
 */
export function scope(
  state: DeskState,
  key: string,
  c: Case | undefined,
  roster: Record<string, Person> = people,
): boolean {
  const p = roster[key];
  return Boolean(
    p &&
    c &&
    (p[1] === STAFF
      ? p[2] !== "external" || c.id === "003"
      : c.bank === p[1] && state.bankAccess[p[1]] && c.share),
  );
}

/**
 * What a person may read of a case they are in scope for. Internal people see
 * decision summaries but never financial findings, financial requests or FMRs;
 * bank people never see institutional findings, institutional requests, BCMRs
 * or appeals. (The prototype hid these in its case screen; this makes the rule
 * one function the back end can mirror.)
 */
export function project(
  state: DeskState,
  key: string,
  c: Case,
  roster: Record<string, Person> = people,
): Case | null {
  if (!scope(state, key, c, roster)) return null;
  const internalSeat = roster[key]![1] === STAFF;
  const x = structuredClone(c);
  if (internalSeat) {
    x.fin = {};
    x.requests = x.requests.filter((r) => r.division === "Institutional");
    x.monitor = x.monitor.filter((m) => m.id.startsWith("BCMR"));
    x.history = x.history.filter((h) => roster[h.actor]?.[1] === STAFF);
  } else {
    x.inst = {};
    x.requests = x.requests.filter((r) => r.division === "Financial");
    x.monitor = x.monitor.filter((m) => m.id.startsWith("FMR"));
    x.appeals = [];
    x.history = x.history.filter((h) => roster[h.actor]?.[1] === roster[key]![1]);
  }
  return x;
}

/** Remaining aggregate capacity: aggregate less committed and live reservations. */
export function available(c: Case): number {
  return Math.max(
    0,
    (c.pcr?.aggregate ?? 0) -
      c.exposure
        .filter(
          (r) =>
            r.status === "Committed" ||
            (r.status === "Reserved" && Date.parse(r.expires ?? "") > Date.now()),
        )
        .reduce((n, r) => n + r.amount, 0),
  );
}

/** Dual eligibility: active BER, active PCR and every condition resolved. */
export function eligible(c: Case): boolean {
  return active(c.ber) && active(c.pcr) && c.conditions.every((x) => x.resolved);
}

export function stage(c: Case): string {
  if (c.ber?.status === "Suspended" || c.pcr?.status === "Suspended") return "Suspended";
  // Fix: the prototype showed a declined case as still pending approval.
  if (c.ber?.status === "Declined") return "Institutional eligibility declined";
  if (c.mpr?.status === "Active" && eligible(c)) return "Activated";
  if (active(c.pcr) && active(c.ber)) return "Activation pending";
  if (c.pcr?.status === "Declined" && !c.recommended) return "Purchasing capacity declined";
  if (c.recommended) return "Financial decision pending";
  if (c.accepted) return "Financial assessment in progress";
  if (active(c.ber)) return "Financial assessment pending";
  if (institutional.every((x) => c.inst[x])) return "Institutional approval pending";
  return c.intake;
}

/** Actions and the authority each needs (prototype allow() lists). */
export const AUTHORITY: Record<string, readonly string[]> = {
  intake: ["intake"],
  "institutional-finding": ["institutional", "corporate"],
  request: ["intake", "institutional", "finance"],
  respond: ["intake", "finance"],
  "institutional-decision": ["ber"],
  assign: ["operations"],
  accept: ["finance"],
  "decline-assignment": ["finance"],
  "financial-finding": ["finance", "credit-analysis"],
  recommend: ["finance"],
  "financial-decision": ["pcr"],
  activate: ["operations"],
  reserve: ["operations"],
  release: ["operations"],
  commit: ["operations"],
  settle: ["operations"],
  readiness: ["pcr"],
  commence: ["operations"],
  monitor: ["ber", "pcr"],
  suspend: ["ber", "pcr"],
  appeal: ["appeal"],
  reassess: ["finance", "institutional"],
};

/** Actions that need a fresh (here simulated) step-up before they run. */
export const STEP_UP = new Set([
  "institutional-decision",
  "financial-decision",
  "activate",
  "readiness",
  "suspend",
]);

export type ActionData = {
  reason?: string;
  stepUp?: boolean;
  outcome?: string;
  gate?: string;
  deadline?: string;
  ref?: string;
  bank?: string;
  sources?: string;
  single?: number | string;
  aggregate?: number | string;
  approvalLimit?: number;
  amount?: number | string;
  benchmark?: string;
  authority?: string;
};

const has = <T extends string>(list: readonly T[], v: unknown): v is T =>
  typeof v === "string" && (list as readonly string[]).includes(v);

export function apply(
  state: DeskState,
  key: string,
  id: string,
  action: string,
  data: ActionData = {},
  roster: Record<string, Person> = people,
): Case {
  const c = state.cases.find((x) => x.id === id);
  if (!c || !scope(state, key, c, roster))
    throw Error("This case is outside your assessment authority.");
  const [role, org, permission] = roster[key]!;
  const allow = (...roles: string[]) => {
    if (!roles.includes(permission))
      throw Error("This action requires a different delegated authority.");
  };
  const check = (ok: unknown, message: string) => {
    if (!ok) throw Error(message);
  };
  const reason = String(data.reason ?? "").trim();
  const needReason = () =>
    check(reason.length >= 5, "Enter a decision rationale of at least five characters.");
  const step = () =>
    check(data.stepUp === true, "Confirm the simulated step-up before this privileged action.");
  const previous = structuredClone(c);
  let event = action;
  switch (action) {
    case "intake":
      allow("intake");
      c.intake = data.outcome === "Incomplete" ? "Incomplete" : "Accepted";
      break;
    case "institutional-finding":
      allow("institutional", "corporate");
      needReason();
      check(
        permission !== "corporate" || data.gate === "Corporate identity",
        "This appointment covers corporate identity only.",
      );
      check(
        c.intake === "Accepted" && has(institutional, data.gate),
        "Accept the application for assessment first.",
      );
      c.inst[data.gate as InstitutionalGate] = { actor: key, finding: reason };
      break;
    case "request":
      allow("intake", "institutional", "finance");
      needReason();
      check(permission !== "finance" || c.accepted, "Accept the assignment first.");
      c.requests.push({
        id: "REQ-" + uid(),
        division: permission === "finance" ? "Financial" : "Institutional",
        reason,
        deadline: data.deadline || expiry().slice(0, 10),
        actor: key,
        status: "Open",
      });
      event =
        permission === "finance"
          ? "financial.evidence.requested"
          : "institutional.evidence.requested";
      break;
    case "respond": {
      allow("intake", "finance");
      const req = c.requests.find(
        (x) => x.id === data.ref && (x.division === "Financial") === (permission === "finance"),
      );
      check(req?.status === "Open", "Select an open request in your division.");
      needReason();
      req!.status = "Response received";
      req!.response = reason;
      event = "marketplace.evidence.response.simulated";
      break;
    }
    case "institutional-decision":
      allow("ber");
      step();
      needReason();
      check(
        institutional.every((x) => c.inst[x] && c.inst[x]!.actor !== key),
        "Complete independent specialist findings first.",
      );
      c.ber = record<Ber, Omit<Ber, "id" | "version">>("BER-" + id, c.ber, {
        status: data.outcome === "Declined" ? "Declined" : "Approved",
        expires: expiry(),
        scope: "Lithium concentrate • " + c.origin + " to " + c.jurisdiction,
        authority: key,
        reason,
        dossier: "BCAD-" + id,
      });
      if (active(c.ber))
        c.pcar = record<Pcar, Omit<Pcar, "id" | "version">>("PCAR-" + id, c.pcar, {
          ber: c.ber.id,
          status: "Referred",
        });
      event = active(c.ber)
        ? "institutional.eligibility.approved"
        : "institutional.eligibility.declined";
      break;
    case "assign":
      allow("operations");
      check(
        active(c.ber) && c.share,
        "Active institutional eligibility and buyer data authorisation are required.",
      );
      check(
        data.bank && state.bankAccess[data.bank],
        "This institution lacks active assessment entitlement.",
      );
      check(!active(c.pcr), "Review the existing capacity record before reassignment.");
      c.bank = data.bank!;
      c.accepted = false;
      c.fin = {};
      c.recommended = null;
      c.sources = [];
      c.pcar = record<Pcar, Omit<Pcar, "id" | "version">>("PCAR-" + id, c.pcar, {
        bank: c.bank,
        status: "Assigned",
        ber: c.ber!.id,
      });
      event = "financial.institution.assigned";
      break;
    case "accept":
      allow("finance");
      check(!c.accepted, "Assignment already accepted.");
      c.accepted = true;
      event = "financial.assessment.accepted";
      break;
    case "decline-assignment":
      allow("finance");
      needReason();
      check(!c.pcr, "Refer existing capacity for reassessment.");
      c.bank = null;
      c.accepted = false;
      c.fin = {};
      c.recommended = null;
      // Fix: the referral went back to Beldium but still named the bank.
      if (c.pcar)
        c.pcar = record<Pcar, Omit<Pcar, "id" | "version">>(c.pcar.id, c.pcar, {
          status: "Referred",
          ber: c.pcar.ber,
        });
      event = "financial.assignment.declined";
      break;
    case "financial-finding":
      allow("finance", "credit-analysis");
      needReason();
      check(
        permission !== "credit-analysis" || data.gate === "Credit assessment",
        "This appointment covers credit assessment only.",
      );
      check(
        c.accepted && has(financial, data.gate),
        "An accepted assessment and applicable gate are required.",
      );
      c.fin[data.gate as FinancialGate] = { actor: key, finding: reason };
      if (data.gate === "Banking verification") event = "banking.evidence.verified";
      break;
    case "recommend": {
      allow("finance");
      needReason();
      check(
        c.accepted && financial.every((x) => c.fin[x]),
        "Complete all financial findings first.",
      );
      const sources = String(data.sources ?? "")
        .split(",")
        .map((x) => x.trim().toUpperCase())
        .filter(Boolean);
      check(
        sources.length && new Set(sources).size === sources.length,
        "Provide distinct funding source identifiers.",
      );
      check(
        !state.cases.some(
          (x) => x.id !== id && active(x.pcr) && x.pcr!.sources.some((s) => sources.includes(s)),
        ),
        "Overlapping funding source. Independent allocation review required.",
      );
      c.sources = sources;
      c.recommended = key;
      event = "financial.recommendation.submitted";
      break;
    }
    case "financial-decision": {
      allow("pcr");
      step();
      needReason();
      check(
        active(c.ber) && c.accepted && c.recommended && c.recommended !== key,
        "An independent recommendation and active BER are required.",
      );
      // Fix: the approver may not have recorded any of the findings either.
      check(
        financial.every((x) => c.fin[x]?.actor !== key),
        "An independent recommendation and active BER are required.",
      );
      const single = Number(data.single);
      const aggregate = Number(data.aggregate);
      const approved = data.outcome !== "Declined";
      check(
        !approved ||
          (Number.isSafeInteger(single) &&
            Number.isSafeInteger(aggregate) &&
            single > 0 &&
            aggregate >= single &&
            aggregate <= Math.min(CEILING, data.approvalLimit ?? CEILING)),
        "Enter positive whole USD limits, within the applicable delegated ceiling.",
      );
      check(
        !approved ||
          !state.cases.some(
            (x) =>
              x.id !== id && active(x.pcr) && x.pcr!.sources.some((s) => c.sources.includes(s)),
          ),
        "Overlapping funding source. Independent allocation review required.",
      );
      c.pcr = record<Pcr, Omit<Pcr, "id" | "version">>("PCR-" + id, c.pcr, {
        status: approved ? "Approved" : "Declined",
        bank: org,
        currency: "USD",
        single: approved ? single : 0,
        aggregate: approved ? aggregate : 0,
        expires: expiry(),
        sources: c.sources,
        authority: key,
        reason,
        methodology: "DEMO-CAPACITY-v1",
        payment: ["Advance payment", "Documentary credit"],
        classification: "Assessed purchasing capacity",
      });
      // Fix: a declined decision closes the recommendation, so the case no
      // longer reads "Financial decision pending".
      if (!approved) c.recommended = null;
      if (c.mpr)
        c.mpr = record<Mpr, Omit<Mpr, "id" | "version">>(c.mpr.id, c.mpr, {
          status: "Review required",
          ber: c.mpr.ber,
          pcr: c.mpr.pcr,
        });
      event = approved ? "purchasing.capacity.approved" : "purchasing.capacity.declined";
      break;
    }
    case "activate":
      allow("operations");
      step();
      check(
        eligible(c) && c.ber && state.bankAccess[c.pcr!.bank],
        "Current institutional and financial approvals are required.",
      );
      c.mpr = record<Mpr, Omit<Mpr, "id" | "version">>("MPR-" + id, c.mpr, {
        status: "Active",
        ber: c.ber!.version,
        pcr: c.pcr!.version,
      });
      event = "marketplace.participation.activated";
      break;
    case "reserve": {
      allow("operations");
      check(
        eligible(c) &&
          c.mpr?.status === "Active" &&
          c.mpr.ber === c.ber!.version &&
          c.mpr.pcr === c.pcr!.version &&
          state.bankAccess[c.pcr!.bank],
        "Current dual eligibility and an active participation record are required.",
      );
      check(
        data.benchmark === "Applicable",
        "SMM benchmark unavailable. Route to controlled pricing review.",
      );
      check(data.authority === "Confirmed", "Confirm authorised RFQ representation.");
      const value = Number(data.amount);
      check(Number.isSafeInteger(value) && value > 0, "Enter an all-in exposure in whole USD.");
      check(value <= c.pcr!.single, "RFQ blocked. Exposure exceeds the single transaction limit.");
      check(value <= available(c), "RFQ blocked. Exposure exceeds remaining aggregate capacity.");
      c.exposure.push({
        id: "PCRR-" + uid(),
        amount: value,
        status: "Reserved",
        expires: new Date(Date.now() + DAY).toISOString(),
      });
      event = "capacity.reserved";
      break;
    }
    case "release":
    case "commit":
    case "settle": {
      allow("operations");
      needReason();
      const r = c.exposure.find((x) => x.id === data.ref);
      check(
        r && (action === "settle" ? r.status === "Committed" : r.status === "Reserved"),
        "Select an eligible exposure record.",
      );
      if (action === "commit")
        check(
          eligible(c) &&
            c.mpr?.status === "Active" &&
            state.bankAccess[c.pcr!.bank] &&
            Date.parse(r!.expires ?? "") > Date.now() &&
            r!.amount <= c.pcr!.single,
          "Revalidate eligibility, reservation validity and limits before commitment.",
        );
      r!.status = ({ release: "Released", commit: "Committed", settle: "Settled" } as const)[
        action
      ];
      event = {
        release: "capacity.released",
        commit: "commercial.exposure.committed",
        settle: "commercial.exposure.settled.simulated",
      }[action];
      break;
    }
    case "readiness":
      allow("pcr");
      step();
      needReason();
      check(active(c.pcr), "An active PCR is required.");
      check(
        c.exposure.some((r) => r.id === data.ref && r.status === "Committed"),
        "Select a committed exposure.",
      );
      c.ready = record<Readiness, Omit<Readiness, "id" | "version">>("TFRR-" + id, c.ready, {
        status: data.outcome === "Confirmed" ? "Financially ready" : "Evidence required",
        exposure: data.ref!,
        pcr: c.pcr!.version,
        authority: key,
        reason,
      });
      event = "transaction.financial.readiness.updated";
      break;
    case "commence":
      allow("operations");
      check(
        eligible(c) &&
          state.bankAccess[c.pcr!.bank] &&
          c.ready?.status === "Financially ready" &&
          c.ready.pcr === c.pcr!.version &&
          c.ready.exposure === data.ref &&
          c.exposure.some((r) => r.id === data.ref && r.status === "Committed"),
        "Commencement blocked. Transaction-specific financial readiness is outstanding.",
      );
      event = "transaction.commencement.authorised.simulated";
      break;
    case "monitor":
      allow("ber", "pcr");
      needReason();
      c.monitor.push({
        id: (permission === "ber" ? "BCMR-" : "FMR-") + uid(),
        actor: key,
        reason,
        status: "Review required",
        review: expiry(),
      });
      break;
    case "suspend": {
      allow("ber", "pcr");
      step();
      needReason();
      if (permission === "ber") {
        check(c.ber, "No eligibility record to suspend.");
        c.ber = { ...c.ber!, version: c.ber!.version + 1, status: "Suspended", reason };
      } else {
        check(c.pcr, "No eligibility record to suspend.");
        c.pcr = { ...c.pcr!, version: c.pcr!.version + 1, status: "Suspended", reason };
      }
      if (c.mpr)
        c.mpr = record<Mpr, Omit<Mpr, "id" | "version">>(c.mpr.id, c.mpr, {
          status: "Suspended",
          ber: c.mpr.ber,
          pcr: c.mpr.pcr,
        });
      event = "participation.suspended";
      break;
    }
    case "appeal":
      allow("appeal");
      needReason();
      check(
        c.ber?.status === "Suspended" || c.ber?.status === "Declined",
        "An adverse institutional decision is required.",
      );
      c.appeals.push({
        id: "APL-" + uid(),
        reason,
        reviewer: key,
        status: "Independent review recorded",
      });
      break;
    case "reassess":
      allow("finance", "institutional");
      needReason();
      if (permission === "finance") {
        c.fin = {};
        c.recommended = null;
      } else {
        c.inst = {};
        c.intake = "Accepted";
      }
      break;
    default:
      throw Error("Unsupported workflow action.");
  }
  c.history.push({
    action,
    actor: key,
    time: new Date().toISOString(),
    previous: { ber: previous.ber, pcr: previous.pcr, mpr: previous.mpr, ready: previous.ready },
    updated: { ber: c.ber, pcr: c.pcr, mpr: c.mpr, ready: c.ready },
    reason,
  });
  state.events.push({
    eventId: uid(),
    type: event,
    source: "marketplace-compliance",
    recordId: "IBAR-" + id,
    schemaVersion: 1,
    timestamp: new Date().toISOString(),
    actor: key,
    organisation: org,
    role,
    case: id,
  });
  return c;
}

/** The bugs this port fixes, listed for the hand over. */
export const BUGS_FIXED = [
  "stage() showed a declined BER as 'Institutional approval pending'; it now reads 'Institutional eligibility declined'.",
  "A declined PCR left the case at 'Financial decision pending'; the decision now clears the recommendation and the case reads 'Purchasing capacity declined'.",
  "decline-assignment cleared the bank but left PCAR on 'Assigned' to that bank; PCAR now returns to 'Referred'.",
  "financial-decision only checked the recommender; it now also refuses an approver who recorded any financial finding.",
  "Re-versioning the MPR on a new financial decision or a suspension dropped its BER and PCR version references (record() kept only the new status); they are now carried forward.",
  "crypto.randomUUID() is missing on plain-http origins; ids fall back to a random string.",
] as const;
