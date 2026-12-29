// The Marketplace Hub's rules, ported from the Beldium Marketplace CTO
// prototype v5 (dist/app.js for the buyer marketplace, dist/onboarding.js for
// institutional onboarding). Every function here is pure apart from mutating
// the HubDb it is handed, so the store can run it on a draft copy and the
// check script can run it with no browser. Numbers, state names and wording
// follow the prototype; fixes to its gaps are marked "Fix:".
//
// All supply, prices, partners, bids, quotations and decisions are fictional
// practice records. Nothing here is a commercial offer, approval or payment.

// ---------------------------------------------------------------------------
// Sectors, supply and the central benchmark

export const SECTORS = [
  "Mining",
  "Quality and Control",
  "Logistics",
  "Warehousing",
  "Processing",
  "Export",
  "Finance",
  "Insurance",
  "Manufacturing",
] as const;
export type Sector = (typeof SECTORS)[number];

export const SERVICES: Record<Sector, string> = {
  Mining: "Mineral allocation",
  "Quality and Control": "Independent assay & inspection",
  Logistics: "Heavy haulage and collection",
  Warehousing: "Secure mineral storage",
  Processing: "Beneficiation and concentration",
  Export: "Shipment coordination",
  Finance: "Trade finance",
  Insurance: "Cargo risk cover",
  Manufacturing: "Industrial conversion",
};

export type Site = {
  id: string;
  region: string;
  location: string;
  grade: number;
  /** Physical inventory before holds, in tonnes. */
  stock: number;
  forecast: number;
  assessed: number;
  declared: number;
  delivered: number;
  material: string;
  evidence: string;
  eligible: boolean;
};

export const SITE_REGIONS = ["Kaduna", "Nasarawa", "Plateau", "Enugu", "Kogi"] as const;
const SITE_LOCATIONS = ["Soba", "Keffi", "Barkin Ladi", "Udi", "Lokoja"];
const SITE_CAPACITY = [420, 350, 310, 275, 260];
const SITE_GRADE = [6.1, 6.0, 5.9, 6.2, 6.0];

export const SITES: Site[] = SITE_REGIONS.map((region, i) => {
  const cap = SITE_CAPACITY[i] ?? 0;
  return {
    id: `MIN-NG-00${i + 1}`,
    region,
    location: SITE_LOCATIONS[i] ?? "",
    grade: SITE_GRADE[i] ?? 0,
    stock: cap,
    forecast: cap + 150,
    assessed: cap + 75,
    declared: cap + 200,
    delivered: i === 4 ? 0 : cap * 2,
    material: "Spodumene concentrate",
    evidence: `ASSAY-DEMO-00${i + 1}`,
    eligible: true,
  };
});

export type Partner = {
  id: string;
  sector: Sector;
  name: string;
  /** Indicative capacity: tonnes, or USD for Finance and Insurance. */
  cap: number;
  unit: "t" | "USD";
  region: string;
  eligible: boolean;
  /** Rate per input tonne, in USD. */
  rate: number;
  service: string;
};

const PARTNER_CAPS = [0, 2400, 2200, 2500, 2200, 2000, 2500000, 2500000, 1800];
const PARTNER_RATES = [12, 36, 8, 44, 24, 15, 7, 60];
const PARTNER_REGIONS = ["Nigeria", "West Africa", "Nigeria"];

/** Three partners per service sector; the third (…-003) is never eligible. */
export const PARTNERS: Partner[] = SECTORS.slice(1).flatMap((sector, i) =>
  [0, 1, 2].map((j) => ({
    id: `SEC-${i + 1}-00${j + 1}`,
    sector,
    name: `${sector} partner ${String.fromCharCode(65 + j)}`,
    cap: (PARTNER_CAPS[i + 1] ?? 0) - j * 100,
    unit: i === 5 || i === 6 ? ("USD" as const) : ("t" as const),
    region: PARTNER_REGIONS[j] ?? "Nigeria",
    eligible: j !== 2,
    rate: (PARTNER_RATES[i] ?? 0) + j * 3,
    service: SERVICES[sector],
  })),
);

export type Benchmark = {
  id: string;
  version: number;
  material: string;
  grade: number;
  price: number;
  currency: string;
  unit: string;
  basis: string;
  published: string;
  status: string;
};

export const BENCHMARK: Benchmark = {
  id: "SMM-DEMO-SPOD-001",
  version: 1,
  material: "Spodumene concentrate",
  grade: 6,
  price: 850,
  currency: "USD",
  unit: "dry metric tonne",
  basis: "Illustrative reference basis",
  published: "2026-12-26",
  status: "Current (simulation)",
};

/** Illustrative Beldium fee on mineral plus service value. */
export const FEE_RATE = 0.05;
/** Days a consolidated quotation stays valid. */
export const QUOTE_VALID_DAYS = 7;
const DAY = 86400000;

// ---------------------------------------------------------------------------
// Records

export type RfqStatus =
  | "Draft"
  | "Submitted"
  | "Receiving bids"
  | "Under evaluation"
  | "Consolidated quotation"
  | "Revision requested"
  | "Accepted quotation"
  | "Transaction originated"
  | "Closed";

export type RfqSpec = {
  org: string;
  rep: string;
  purpose: string;
  frequency: string;
  material: string;
  packaging: string;
  particle: string;
  quantity: string;
  min: string;
  grade: string;
  moisture: string;
  impurities: string;
  origin: string;
  preferred: string;
  preference: string;
  sourcing: string;
  destination: string;
  date: string;
  incoterm: string;
  schedule: string;
  services: Sector[];
  yield: string;
  /** Sector-specific requirements, by sector. */
  requirements: Partial<Record<Sector, string>>;
  payment: string;
  objective: string;
  currency: string;
  budget: string;
  evidence: string;
  approval: string;
};

export type SectorRequest = {
  id: string;
  sector: Sector;
  notified: number;
  status: "Distributed" | "Responses received";
};

export type Bid = {
  id: string;
  sector: Sector;
  partner: string;
  cap: number;
  rate: number;
  eligible: boolean;
  valid: boolean;
  grade: number;
};

export type Allocation = { site: string; qty: number; rate: number };
export type ServicePick = { sector: Sector; partner: string; cost: number; rate: number };

export type Quote = {
  id: string;
  version: number;
  rfq: string;
  benchmark: Benchmark;
  /** Mineral input in tonnes (after the processing yield). */
  input: number;
  /** Required output in tonnes. */
  output: number;
  allocations: Allocation[];
  picks: ServicePick[];
  mineral: number;
  service: number;
  fee: number;
  total: number;
  expires: number;
  role: string;
  created: string;
};

export type Revision = {
  version: number;
  quotation: Quote | null;
  reason: string;
  date: string;
  at: string;
};

export type Rfq = {
  id: string;
  version: number;
  created: string;
  spec: RfqSpec;
  status: RfqStatus;
  requests?: SectorRequest[];
  bids?: Bid[];
  failure?: string;
  quote?: Quote | null;
  history?: Revision[];
};

export const EXCEPTION_TYPES = [
  "Mineral shortage",
  "Quality discrepancy",
  "Transportation delay",
  "Warehouse discrepancy",
  "Processing yield deficiency",
  "Export delay",
  "Financing delay",
  "Insurance restriction",
  "Delivery rejection",
  "Other material exception",
] as const;

export type TxException = {
  id: string;
  type: string;
  detail: string;
  at: string;
  status: "Open" | "Resolved";
  resolution?: string;
};

export type Milestone = { sector: Sector; status: "Pending" | "Completed"; at?: string };

export type Tx = {
  id: string;
  passport: string;
  rfq: string;
  quote: string;
  total: number;
  qty: number;
  destination: string;
  status: "Active" | "Completed";
  milestones: Milestone[];
  paid: boolean;
  accepted: boolean;
  version: number;
  exceptions: TxException[];
  created: string;
  /** The accepted quotation's figures, frozen into the passport. */
  breakdown: Pick<Quote, "mineral" | "service" | "fee" | "allocations" | "picks" | "input">;
};

export type Notice = {
  id: string;
  type: string;
  ref: string;
  detail: string;
  read: boolean;
  at: string;
};

export type Mode = "buyer" | "operations" | "sector";

export type HubEvent = {
  id: string;
  type: string;
  ref: string;
  detail: string;
  at: string;
  version: number;
  actor: Mode;
};

export type Observation = { type: string; ref: string; value: number; qty: number };

export type Profile = {
  name: string;
  rep: string;
  email: string;
  type: string;
  jurisdiction: string;
};

// ---------------------------------------------------------------------------
// Onboarding records (onboarding.js)

export type Pathway = "new" | "join" | "invite";

export type BuyerEligibilityRecord = {
  ref: string;
  status: "Approved";
  scope: string;
  reviewDate: string;
};

export type PurchasingCapacityRecord = {
  ref: string;
  status: "Approved";
  version: number;
  single: number;
  aggregate: number;
  currency: string;
  reviewDate: string;
  conditions: string;
};

export type ParticipationRecord = {
  ref: string;
  status: typeof FULLY_ACTIVATED;
  effectiveDate: string;
  reviewDate: string;
};

export type Onboarding = {
  pathway: Pathway | null;
  stage: number;
  account: Record<string, string>;
  data: Record<string, string>;
  documents: string[];
  status: string;
  emailVerified: boolean;
  compliance: string;
  finance: string;
  eligibility: BuyerEligibilityRecord | null;
  pcar: PurchasingCapacityRecord | null;
  mpr: ParticipationRecord | null;
  events: { type: string; detail: string; at: string }[];
  ibarId?: string;
  submittedAt?: string;
};

export type HubDb = {
  profile: Profile;
  rfqs: Rfq[];
  tx: Tx[];
  notices: Notice[];
  events: HubEvent[];
  observations: Observation[];
  prefs: Record<string, string>;
  mode: Mode;
  onboarding: Onboarding;
};

export const FULLY_ACTIVATED = "Fully activated commercial participation" as const;

export function freshOnboarding(): Onboarding {
  return {
    pathway: null,
    stage: 0,
    account: {},
    data: {},
    documents: [],
    status: "Application access only",
    emailVerified: false,
    compliance: "Not started",
    finance: "Not started",
    eligibility: null,
    pcar: null,
    mpr: null,
    events: [],
  };
}

export function seedHub(): HubDb {
  return {
    profile: {
      name: "Demo Industrial Procurement Ltd",
      rep: "Demo Procurement Officer",
      email: "",
      type: "Industrial manufacturer",
      jurisdiction: "Nigeria",
    },
    rfqs: [],
    tx: [],
    notices: [],
    events: [],
    observations: [
      { type: "External benchmark observation (fictional)", ref: BENCHMARK.id, value: 850, qty: 0 },
    ],
    prefs: {},
    mode: "buyer",
    onboarding: freshOnboarding(),
  };
}

// ---------------------------------------------------------------------------
// Helpers

export type Result = { ok: true; message: string; id?: string } | { ok: false; error: string };
const ok = (message: string, id?: string): Result =>
  id === undefined ? { ok: true, message } : { ok: true, message, id };
const no = (error: string): Result => ({ ok: false, error });

export const num = (x: number | string | undefined) =>
  Number(x || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });
export const money = (x: number | string | undefined) => `$${num(x)}`;

export function rid(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;
}

/** Records an event and the matching notification (app.js event). */
export function logEvent(db: HubDb, type: string, ref: string, detail = "") {
  const at = new Date().toISOString();
  db.events.unshift({ id: rid("EVT"), type, ref, detail, at, version: 1, actor: db.mode });
  db.notices.unshift({ id: rid("NTF"), type, ref, detail, read: false, at });
}

const HOLDING: RfqStatus[] = [
  "Consolidated quotation",
  "Accepted quotation",
  "Transaction originated",
  "Closed",
];

/**
 * Physical inventory left at a site after holds. A consolidated quotation
 * holds its allocations until it expires; accepted and later quotations hold
 * them for good.
 */
export function available(db: HubDb, site: Site, now = Date.now()) {
  const held = db.rfqs
    .filter(
      (r) =>
        HOLDING.includes(r.status) &&
        r.quote &&
        (!r.quote.expires || r.quote.expires > now || r.status !== "Consolidated quotation"),
    )
    .flatMap((r) => r.quote?.allocations ?? [])
    .filter((a) => a.site === site.id)
    .reduce((a, x) => a + x.qty, 0);
  return Math.max(0, site.stock - held);
}

export const totalAvailable = (db: HubDb, now = Date.now()) =>
  SITES.reduce((a, s) => a + available(db, s, now), 0);

export const eligiblePartners = (sector: Sector) =>
  PARTNERS.filter((p) => p.sector === sector && p.eligible);

export function quoteExpired(q: Quote | null | undefined, now = Date.now()) {
  return !!q && q.expires < now;
}

// ---------------------------------------------------------------------------
// RFQ form (app.js stages, newRFQ, formFields, saveRFQ)

export const RFQ_STAGES = [
  "Procurement identity",
  "Mineral requirements",
  "Quantity and quality",
  "Origin preferences",
  "Delivery requirements",
  "Sector services",
  "Sector-specific requirements",
  "Commercial requirements",
  "Compliance and evidence",
  "Review and submission",
] as const;

export type FieldKind = "text" | "number" | "date" | "email" | "url" | "textarea" | "select";
export type FieldDef = { key: string; label: string; kind: FieldKind; options?: readonly string[] };

export const MATERIAL_OPTIONS = [
  BENCHMARK.material,
  "Lithium ore (mapping review required)",
  "Lithium carbonate (mapping review required)",
] as const;

/** Plain fields for each RFQ stage; stages 5, 6 and 9 are drawn specially. */
export const RFQ_FIELDS: Record<number, FieldDef[]> = {
  0: [
    { key: "org", label: "Buyer organisation", kind: "text" },
    { key: "rep", label: "Authorised representative", kind: "text" },
    { key: "purpose", label: "Procurement purpose", kind: "text" },
    { key: "frequency", label: "Frequency", kind: "select", options: ["Spot", "Recurring"] },
  ],
  1: [
    { key: "material", label: "Mineral material", kind: "select", options: MATERIAL_OPTIONS },
    { key: "packaging", label: "Packaging", kind: "text" },
    { key: "particle", label: "Particle size", kind: "text" },
  ],
  2: [
    { key: "quantity", label: "Required output quantity (dry t)", kind: "number" },
    { key: "min", label: "Minimum acceptable (t)", kind: "number" },
    { key: "grade", label: "Required grade (% Li₂O)", kind: "number" },
    { key: "moisture", label: "Maximum moisture (%)", kind: "number" },
    { key: "impurities", label: "Permitted impurities", kind: "text" },
  ],
  3: [
    { key: "origin", label: "Country", kind: "text" },
    {
      key: "preferred",
      label: "Preferred site",
      kind: "select",
      options: ["None", ...SITES.map((s) => s.id)],
    },
    {
      key: "preference",
      label: "Preference type",
      kind: "select",
      options: ["Optional", "Mandatory"],
    },
    { key: "sourcing", label: "Responsible sourcing conditions", kind: "text" },
  ],
  4: [
    { key: "destination", label: "Named delivery destination", kind: "text" },
    { key: "date", label: "Required date", kind: "date" },
    {
      key: "incoterm",
      label: "Incoterm (2020)",
      kind: "select",
      options: ["DAP", "FOB", "CIF", "EXW", "FCA"],
    },
    { key: "schedule", label: "Delivery schedule", kind: "text" },
  ],
  7: [
    { key: "payment", label: "Payment terms", kind: "text" },
    {
      key: "objective",
      label: "Optimisation objective",
      kind: "select",
      options: ["Lowest delivered cost", "Earliest delivery", "Balanced"],
    },
    { key: "currency", label: "Currency", kind: "select", options: ["USD"] },
    { key: "budget", label: "Maximum delivered budget (optional USD)", kind: "number" },
  ],
  8: [
    { key: "evidence", label: "Compliance evidence / conditions", kind: "textarea" },
    {
      key: "approval",
      label: "Internal approval",
      kind: "select",
      options: ["Simulated authorised representative", "Pending approval"],
    },
  ],
};

export function newRfqSpec(profile: Profile, preferred = ""): RfqSpec {
  return {
    org: profile.name,
    rep: profile.rep,
    purpose: "Industrial procurement",
    frequency: "Spot",
    material: BENCHMARK.material,
    packaging: "Bulk",
    particle: "As agreed",
    quantity: "1000",
    min: "950",
    grade: "6",
    moisture: "5",
    impurities: "As agreed",
    origin: "Nigeria",
    preferred,
    preference: "Optional",
    sourcing: "Independent due diligence required",
    destination: "Lagos, Nigeria",
    date: "2027-03-31",
    incoterm: "DAP",
    schedule: "Single shipment",
    services: SECTORS.slice(0, 6) as Sector[],
    yield: "85",
    requirements: {},
    payment: "30% deposit / 70% delivery",
    objective: "Lowest delivered cost",
    currency: "USD",
    budget: "",
    evidence: "Independent review required",
    approval: "Simulated authorised representative",
  };
}

/** Mining is always part of an RFQ; the other sectors are chosen by the buyer. */
export function withMining(services: readonly Sector[]): Sector[] {
  return SECTORS.filter((s) => s === "Mining" || services.includes(s));
}

/** Submission checks (app.js saveRFQ). Returns the refusal, or null. */
export function rfqRefusal(f: RfqSpec): string | null {
  if (f.material !== BENCHMARK.material)
    return "Unsupported material mapping. Pricing review required.";
  const q = Number(f.quantity);
  if (
    !(q > 0) ||
    Number(f.min) > q ||
    Number(f.grade) <= 0 ||
    Number(f.grade) > 6.2 ||
    !String(f.grade).trim() ||
    !f.destination.trim() ||
    !f.date ||
    !f.org.trim() ||
    !f.rep.trim() ||
    Number(f.yield) <= 0 ||
    Number(f.yield) > 100 ||
    !String(f.yield).trim() ||
    f.approval === "Pending approval"
  )
    return "Resolve required quantities, grades, yield, destination and approval.";
  // Fix: the prototype accepted a negative budget, which made every quotation fail.
  if (f.budget.trim() && !(Number(f.budget) > 0))
    return "Enter a positive maximum budget, or leave it empty.";
  return null;
}

export const ACTIVATION_GATE =
  "RFQ distribution is restricted until institutional eligibility, purchasing capacity and marketplace activation are complete.";

export const activated = (db: HubDb) => db.onboarding.mpr?.status === FULLY_ACTIVATED;

function cleanSpec(spec: RfqSpec): RfqSpec {
  const preferred = spec.preferred === "None" ? "" : spec.preferred;
  return { ...structuredClone(spec), preferred, services: withMining(spec.services) };
}

/** Saves a draft, or submits and distributes (app.js saveRFQ with the onboarding gate). */
export function saveRfq(
  db: HubDb,
  spec: RfqSpec,
  submit: boolean,
  editing?: string | null,
): Result & { gated?: boolean } {
  if (submit && !activated(db)) return { ok: false, error: ACTIVATION_GATE, gated: true };
  const f = cleanSpec(spec);
  if (submit) {
    const refusal = rfqRefusal(f);
    if (refusal) return no(refusal);
  }
  let r = editing ? db.rfqs.find((x) => x.id === editing) : undefined;
  // Fix: only a draft can be edited; the prototype would overwrite any RFQ.
  if (r && r.status !== "Draft") return no("Only a draft RFQ can be edited.");
  if (!r) {
    r = {
      id: rid("RFQ"),
      version: 1,
      created: new Date().toISOString(),
      spec: f,
      status: "Draft",
    };
    db.rfqs.unshift(r);
  }
  r.spec = f;
  r.status = submit ? "Submitted" : "Draft";
  if (submit) {
    logEvent(db, "RFQ submitted", r.id);
    distribute(db, r);
    return ok("RFQ submitted and distributed to eligible sectors", r.id);
  }
  logEvent(db, "Draft saved", r.id);
  return ok("Draft saved", r.id);
}

// ---------------------------------------------------------------------------
// Distribution, bids, optimisation (app.js distribute, simulateBids, optimise)

export function distribute(db: HubDb, r: Rfq) {
  r.requests = r.spec.services.map((s) => ({
    id: `${r.id}-${SECTORS.indexOf(s)}`,
    sector: s,
    notified: s === "Mining" ? SITES.length : eligiblePartners(s).length,
    status: "Distributed",
  }));
  r.status = "Receiving bids";
  r.bids = [];
  logEvent(db, "Sector requests distributed", r.id, `${r.requests.length} sectors`);
}

export function simulateBids(db: HubDb, r: Rfq, now = Date.now()) {
  const bids: Bid[] = [];
  for (const req of r.requests ?? []) {
    if (req.sector === "Mining") {
      for (const s of SITES)
        bids.push({
          id: rid("BID"),
          sector: "Mining",
          partner: s.id,
          cap: available(db, s, now),
          rate: BENCHMARK.price,
          eligible: s.eligible,
          grade: s.grade,
          valid: true,
        });
    } else {
      PARTNERS.filter((p) => p.sector === req.sector).forEach((p, i) =>
        bids.push({
          id: rid("BID"),
          sector: p.sector,
          partner: p.id,
          cap: p.cap,
          rate: p.rate,
          eligible: p.eligible,
          valid: i !== 2,
          grade: 6.2,
        }),
      );
    }
    req.status = "Responses received";
  }
  r.bids = bids;
  r.status = "Under evaluation";
  logEvent(db, "Sector responses received", r.id, `${bids.length} fictional bids`);
}

/** Mineral input needed for the required output: grossed up by yield when processing is bought. */
export function inputTonnes(spec: RfqSpec) {
  const qty = Number(spec.quantity);
  return spec.services.includes("Processing") ? Math.ceil(qty / (Number(spec.yield) / 100)) : qty;
}

/**
 * Greedy feasibility allocation and consolidated quotation (app.js optimise).
 * Mining: eligible, valid bids at or above the required grade, the preferred
 * site first (or only, when mandatory), each capped by bid capacity and current
 * available inventory. Services: the cheapest eligible, valid bid whose
 * capacity covers the input (Finance and Insurance capacity is in USD of
 * mineral value). Fee is 5% of mineral plus services.
 */
export function optimise(db: HubDb, r: Rfq, now = Date.now()): boolean {
  const f = r.spec;
  const qty = Number(f.quantity);
  const input = inputTonnes(f);
  let left = input;
  const bids = r.bids ?? [];
  let mines = bids.filter(
    (b) =>
      b.sector === "Mining" && b.eligible && b.valid && b.grade >= Number(f.grade) && b.cap > 0,
  );
  if (f.preference === "Mandatory" && f.preferred)
    mines = mines.filter((b) => b.partner === f.preferred);
  else if (f.preferred)
    mines.sort((a, b) => Number(b.partner === f.preferred) - Number(a.partner === f.preferred));
  const allocations: Allocation[] = [];
  for (const b of mines) {
    const site = SITES.find((s) => s.id === b.partner);
    const take = Math.min(left, b.cap, site ? available(db, site, now) : 0);
    if (take > 0) {
      allocations.push({ site: b.partner, qty: take, rate: BENCHMARK.price });
      left -= take;
    }
    if (left <= 0) break;
  }
  const fail = (failure: string) => {
    r.failure = failure;
    logEvent(db, "Optimisation failed", r.id, failure);
    return false;
  };
  if (left > 0)
    return fail(`Insufficient eligible compatible mineral inventory (${num(left)} t short).`);

  const picks: ServicePick[] = [];
  for (const s of f.services.filter((x) => x !== "Mining")) {
    const need = s === "Finance" || s === "Insurance" ? input * BENCHMARK.price : input;
    const options = bids
      .filter((b) => b.sector === s && b.eligible && b.valid && b.cap >= need)
      .sort((a, b) => a.rate - b.rate);
    const b = options[0];
    if (!b) return fail(`No feasible capacity for ${s}`);
    picks.push({ sector: s, partner: b.partner, cost: b.rate * input, rate: b.rate });
  }
  const mineral = input * BENCHMARK.price;
  const service = picks.reduce((a, p) => a + p.cost, 0);
  const fee = (mineral + service) * FEE_RATE;
  const total = mineral + service + fee;
  if (f.budget && total > Number(f.budget))
    return fail("Delivered quotation exceeds required budget.");

  r.failure = "";
  r.quote = {
    id: rid("QT"),
    // Fix: the prototype cleared the old quotation before re-quoting, so every
    // revised quotation came out as version 1.
    version: (r.history?.length ?? 0) + 1,
    rfq: r.id,
    benchmark: { ...BENCHMARK },
    input,
    output: qty,
    allocations,
    picks,
    mineral,
    service,
    fee,
    total,
    expires: now + QUOTE_VALID_DAYS * DAY,
    role: "Procurement coordination (simulation)",
    created: new Date(now).toISOString(),
  };
  r.status = "Consolidated quotation";
  db.observations.push({
    type: "Indicative quotation (fictional)",
    ref: r.quote.id,
    value: total,
    qty,
  });
  logEvent(db, "Consolidated quotation generated", r.id, r.quote.id);
  return true;
}

// ---------------------------------------------------------------------------
// Purchasing capacity (onboarding.js onbCapacityPage)

/**
 * Commercial exposure counted against the aggregate limit. Fix: the prototype
 * counted every transaction ever made, completed ones too, and ignored accepted
 * quotations not yet turned into a transaction.
 */
export function exposure(db: HubDb) {
  const accepted = db.rfqs
    .filter((r) => r.status === "Accepted quotation" && r.quote)
    .reduce((a, r) => a + (r.quote?.total ?? 0), 0);
  const open = db.tx.filter((t) => t.status !== "Completed").reduce((a, t) => a + t.total, 0);
  return accepted + open;
}

export function availableCapacity(db: HubDb) {
  const p = db.onboarding.pcar;
  return p ? p.aggregate - exposure(db) : 0;
}

// ---------------------------------------------------------------------------
// RFQ actions (app.js runRFQ, requestRevision, revise)

export type RfqAct = "bids" | "quote" | "accept" | "revise" | "transaction";

export function rfqAction(db: HubDb, id: string, act: RfqAct, now = Date.now()): Result {
  const r = db.rfqs.find((x) => x.id === id);
  if (!r) return no("RFQ not found.");
  switch (act) {
    case "bids":
      if (r.status !== "Receiving bids") return no("This RFQ is not receiving bids.");
      simulateBids(db, r, now);
      return ok("Sector responses received");
    case "revise":
      if (r.status !== "Revision requested") return no("No revision is pending on this RFQ.");
      simulateBids(db, r, now);
      for (const b of r.bids ?? []) if (b.sector !== "Mining") b.rate *= 0.94;
      return ok("Revised sector responses received");
    case "quote":
      if (r.status !== "Under evaluation") return no("This RFQ is not under evaluation.");
      return optimise(db, r, now)
        ? ok("Consolidated quotation generated")
        : no(r.failure || "Optimisation failed");
    case "accept": {
      if (r.status !== "Consolidated quotation") return no("There is no quotation to accept.");
      if (!r.quote || r.quote.expires < now) return no("Quotation expired; request a revision.");
      // Fix: the Purchasing Capacity Record limits were shown but never applied.
      const p = db.onboarding.pcar;
      if (!p) return no("No Purchasing Capacity Record exists for your institution.");
      if (r.quote.total > p.single)
        return no(
          `The delivered total ${money(r.quote.total)} exceeds your single transaction limit of ${money(p.single)}. Request a revision or a capacity reassessment.`,
        );
      if (r.quote.total > availableCapacity(db))
        return no(
          `The delivered total exceeds your available purchasing capacity of ${money(availableCapacity(db))}.`,
        );
      r.status = "Accepted quotation";
      logEvent(db, "Quotation accepted", id, "Simulated authorised acceptance");
      db.observations.push({
        type: "Accepted commercial quotation (fictional)",
        ref: r.quote.id,
        value: r.quote.total,
        qty: r.quote.output,
      });
      return ok("Quotation accepted");
    }
    case "transaction": {
      if (r.status !== "Accepted quotation" || !r.quote)
        return no("Accept the quotation before originating a transaction.");
      const q = r.quote;
      const t: Tx = {
        id: rid("TX"),
        passport: rid("PASS"),
        rfq: id,
        quote: q.id,
        total: q.total,
        qty: q.output,
        destination: r.spec.destination,
        status: "Active",
        milestones: r.spec.services.map((s) => ({ sector: s, status: "Pending" })),
        paid: false,
        accepted: false,
        version: 1,
        exceptions: [],
        created: new Date(now).toISOString(),
        breakdown: {
          mineral: q.mineral,
          service: q.service,
          fee: q.fee,
          input: q.input,
          allocations: structuredClone(q.allocations),
          picks: structuredClone(q.picks),
        },
      };
      db.tx.push(t);
      r.status = "Transaction originated";
      logEvent(db, "Sector commitments confirmed", id, "Simulated");
      logEvent(db, "Transaction originated", t.id, t.passport);
      return ok("Transaction originated", t.id);
    }
  }
}

export function requestRevision(db: HubDb, id: string, reason: string, date: string): Result {
  const r = db.rfqs.find((x) => x.id === id);
  if (!r) return no("RFQ not found.");
  if (r.status !== "Consolidated quotation")
    return no("Only a consolidated quotation can be revised.");
  // Fix: the prototype accepted an empty reason and date.
  if (!reason.trim()) return no("Say what should change in the quotation.");
  if (!date) return no("Give the revised delivery date.");
  r.history = r.history ?? [];
  r.history.push({
    version: r.quote?.version ?? r.history.length + 1,
    quotation: r.quote ?? null,
    reason: reason.trim(),
    date,
    at: new Date().toISOString(),
  });
  r.spec.date = date;
  r.version++;
  r.quote = null;
  r.status = "Revision requested";
  logEvent(db, "Quotation revision requested", id, reason.trim());
  return ok("Revision requested");
}

// ---------------------------------------------------------------------------
// Transactions (app.js txAction, txException)

export type TxAct = "milestone" | "accept" | "settle" | "close";

export function txAction(db: HubDb, id: string, act: TxAct, i = 0): Result {
  const t = db.tx.find((x) => x.id === id);
  if (!t) return no("Transaction not found.");
  const allDone = t.milestones.every((m) => m.status === "Completed");
  switch (act) {
    case "milestone": {
      const m = t.milestones[i];
      if (!m || m.status === "Completed") return no("This milestone is already complete.");
      if (!t.milestones.slice(0, i).every((x) => x.status === "Completed"))
        return no("Complete the earlier milestones first; milestones run in sequence.");
      m.status = "Completed";
      m.at = new Date().toISOString();
      t.version++;
      logEvent(db, "Operational milestone completed", id, m.sector);
      return ok(`${m.sector} milestone completed`);
    }
    case "accept":
      if (!allDone) return no("Every execution milestone must be complete before acceptance.");
      if (t.accepted) return no("Delivery is already accepted.");
      t.accepted = true;
      logEvent(db, "Delivery accepted", id);
      return ok("Delivery accepted");
    case "settle":
      if (!t.accepted) return no("Record delivery acceptance before settlement.");
      if (t.paid) return no("Settlement is already reconciled.");
      t.paid = true;
      logEvent(db, "Settlement reconciled", id);
      db.observations.push({
        type: "Realised settlement (fictional)",
        ref: t.id,
        value: t.total,
        qty: t.qty,
      });
      return ok("Settlement reconciled");
    case "close": {
      if (!t.paid) return no("Reconcile settlement before closing.");
      if (t.status === "Completed") return no("This transaction is already closed.");
      // Fix: closure now waits for open exceptions to be resolved (spec 184).
      if (t.exceptions.some((x) => x.status === "Open"))
        return no("Resolve the open exceptions before closing the transaction.");
      t.status = "Completed";
      const r = db.rfqs.find((x) => x.id === t.rfq);
      if (r) r.status = "Closed";
      logEvent(db, "Transaction settled and closed", id);
      return ok("Transaction closed");
    }
  }
}

export function recordException(db: HubDb, id: string, type: string, detail: string): Result {
  const t = db.tx.find((x) => x.id === id);
  if (!t) return no("Transaction not found.");
  if (!detail.trim()) return no("Describe the exception.");
  t.exceptions.push({
    id: rid("EXC"),
    type: type || "Other material exception",
    detail: detail.trim(),
    at: new Date().toISOString(),
    status: "Open",
  });
  logEvent(db, "Operational exception recorded", t.id, detail.trim());
  return ok("Exception recorded");
}

export function resolveException(db: HubDb, id: string, exId: string, resolution: string): Result {
  const x = db.tx.find((t) => t.id === id)?.exceptions.find((e) => e.id === exId);
  if (!x) return no("Exception not found.");
  if (x.status === "Resolved") return no("This exception is already resolved.");
  if (!resolution.trim()) return no("Give the resolution.");
  x.status = "Resolved";
  x.resolution = resolution.trim();
  logEvent(db, "Operational exception resolved", id, resolution.trim());
  return ok("Exception resolved");
}

/** The payment schedule shown on a transaction (simplified register, spec 176). */
export function paymentObligations(t: Tx) {
  return [
    {
      purpose: "Mineral acquisition",
      beneficiary: "Allocated mining sites",
      amount: t.breakdown.mineral,
    },
    ...t.breakdown.picks.map((p) => ({
      purpose: `${p.sector} execution`,
      beneficiary: p.partner,
      amount: p.cost,
    })),
    { purpose: "Beldium fee (illustrative 5%)", beneficiary: "Beldium", amount: t.breakdown.fee },
  ];
}

// ---------------------------------------------------------------------------
// Settings and notifications

export function saveProfile(db: HubDb, values: Partial<Profile>): Result {
  const next = { ...db.profile, ...values };
  if (!next.name.trim() || !next.rep.trim())
    return no("Organisation and representative are required.");
  db.profile = next;
  return ok("Preferences saved in this browser");
}

export function savePreference(db: HubDb, key: string, value: string): Result {
  db.prefs[key] = value;
  return ok("Preferences saved in this browser");
}

export function markRead(db: HubDb, id?: string) {
  for (const n of db.notices) if (!id || n.id === id) n.read = true;
}

/** Where a notification opens: an RFQ, a transaction or the application. */
export function noticeTarget(db: HubDb, ref: string): "rfq" | "tx" | "application" | null {
  if (db.rfqs.some((r) => r.id === ref)) return "rfq";
  if (db.tx.some((t) => t.id === ref)) return "tx";
  if (ref === db.onboarding.ibarId || ref === "IBAR-PENDING") return "application";
  return null;
}

// ---------------------------------------------------------------------------
// Navigation sub-sections (app.js navs)

export const RFQ_TABS = [
  "Draft RFQs",
  "Submitted RFQs",
  "Receiving bids",
  "Under evaluation",
  "Consolidated quotations",
  "Revision requests",
  "Accepted quotations",
  "Closed RFQs",
] as const;

export const RFQ_TAB_STATUS: Record<(typeof RFQ_TABS)[number], RfqStatus[]> = {
  "Draft RFQs": ["Draft"],
  "Submitted RFQs": ["Submitted"],
  "Receiving bids": ["Receiving bids"],
  "Under evaluation": ["Under evaluation"],
  "Consolidated quotations": ["Consolidated quotation"],
  "Revision requests": ["Revision requested"],
  "Accepted quotations": ["Accepted quotation", "Transaction originated"],
  "Closed RFQs": ["Closed"],
};

export const TX_TABS = [
  "Commercial commitments",
  "Transaction Passports",
  "Active transactions",
  "Execution milestones",
  "Delivery and acceptance",
  "Payments",
  "Settlement",
  "Exceptions",
  "Completed transactions",
] as const;

export const INTEL_TABS = [
  "SMM benchmark pricing",
  "Mineral supply intelligence",
  "Regional production intelligence",
  "Sector capacity intelligence",
  "Historical procurement performance",
  "Commercial cost intelligence",
  "African Lithium Index research",
  "Market reports",
] as const;

export const SETTINGS_TABS = [
  "Organisation profile",
  "Procurement representatives",
  "Roles and permissions",
  "Procurement preferences",
  "Preferred minerals",
  "Preferred regions",
  "Preferred sector partners",
  "Notification settings",
  "Compliance status",
  "Purchasing capacity",
  "Billing",
  "Account security",
] as const;

export const OPS_TABS = [
  "RFQ register",
  "Bid evaluation",
  "Quotations",
  "Transaction oversight",
  "Audit history",
] as const;

export const BUYER_TYPES = [
  "Industrial manufacturer",
  "Mineral importer",
  "Commodity trader",
  "Battery manufacturer",
  "Processor",
  "Refiner",
  "Offtake institution",
  "Authorised purchasing agent",
] as const;

// ---------------------------------------------------------------------------
// Institutional onboarding (onboarding.js)

export const ONB_STAGES = [
  "Authorised representative",
  "Institutional classification",
  "Corporate identity",
  "Ownership and governance",
  "Legal and regulatory standing",
  "Procurement activities",
  "Mineral requirements",
  "Commercial experience",
  "Industrial capacity",
  "Financial profile",
  "Banking and purchasing arrangements",
  "Supporting documentation",
  "Review and submission",
] as const;

export const ONB_DOCS = [
  "Certificate of incorporation",
  "Corporate registry extract",
  "Constitutional documents",
  "Tax registration evidence",
  "Directors and shareholder register",
  "Beneficial ownership declaration",
  "Representative identity evidence",
  "Appointment or board authority",
  "Corporate profile and procurement history",
  "Audited financial statements or management accounts",
  "Bank reference or proof of funds",
] as const;

export const ONB_CLASSIFICATIONS = [
  "Mineral importer",
  "Commodity trading company",
  "Industrial manufacturer",
  "Battery manufacturer",
  "Mineral processor",
  "Refining institution",
  "Industrial procurement company",
  "Offtake institution",
  "Authorised purchasing agent",
  "Other approved institutional buyer",
] as const;

export const INSTITUTION_ROLES = [
  "Institutional Administrator",
  "Executive Management",
  "Procurement Director",
  "Procurement Officer",
  "Finance and Treasury Officer",
  "Commercial Approver",
  "Authorised Signatory",
  "Read-only Institutional User",
] as const;

export const JOIN_ROLES = [
  "Procurement Officer",
  "Finance and Treasury Officer",
  "Technical and Quality Officer",
  "Read-only Institutional User",
] as const;

export const INVITE_ROLES = [
  "Procurement Officer",
  "Finance and Treasury Officer",
  "Read-only Institutional User",
] as const;

export const FUNDING_ARRANGEMENTS = [
  "Cash-backed procurement",
  "Existing corporate working capital",
  "Bank-supported procurement",
  "Approved trade finance facility",
  "Documentary credit",
  "Bank guarantee where applicable",
  "Transaction-specific financing",
  "Other independently assessable arrangements",
] as const;

export const FIN_AUTHORISE = "I authorise controlled sharing with eligible Finance Hub assessors";
export const FIN_CLARIFY = "I need clarification before authorising";

export type OnbField = FieldDef & { initial?: string };

/** Fields of the 13 application stages, with the prototype's starting values. */
export function onbFields(stage: number, profile: Profile): OnbField[] {
  switch (stage) {
    case 0:
      return [
        { key: "firstName", label: "First name", kind: "text" },
        { key: "lastName", label: "Last name", kind: "text" },
        { key: "corporateEmail", label: "Corporate email", kind: "email" },
        { key: "phone", label: "Telephone number", kind: "text" },
        {
          key: "residenceCountry",
          label: "Country of residence",
          kind: "text",
          initial: "Nigeria",
        },
        { key: "designation", label: "Professional designation", kind: "text" },
        {
          key: "proposedRole",
          label: "Proposed institutional role",
          kind: "select",
          options: INSTITUTION_ROLES,
          initial: "Procurement Officer",
        },
      ];
    case 1:
      return [
        {
          key: "classification",
          label: "Institutional classification",
          kind: "select",
          options: ONB_CLASSIFICATIONS,
          initial: "Industrial manufacturer",
        },
        {
          key: "purpose",
          label: "Procurement purpose",
          kind: "textarea",
          initial: "Recurring industrial procurement",
        },
        {
          key: "operatingJurisdictions",
          label: "Operating jurisdictions",
          kind: "textarea",
          initial: "Nigeria, West Africa",
        },
      ];
    case 2:
      return [
        { key: "legalName", label: "Registered legal name", kind: "text", initial: profile.name },
        { key: "tradingName", label: "Trading name", kind: "text" },
        {
          key: "incorporationCountry",
          label: "Incorporation country",
          kind: "text",
          initial: "Nigeria",
        },
        { key: "registrationNumber", label: "Registration number", kind: "text" },
        { key: "incorporationDate", label: "Incorporation date", kind: "date" },
        { key: "registeredAddress", label: "Registered address", kind: "textarea" },
        { key: "operatingAddress", label: "Principal operating address", kind: "textarea" },
        { key: "website", label: "Corporate website", kind: "url" },
        { key: "emailDomain", label: "Corporate email domain", kind: "text" },
        { key: "taxId", label: "Tax identification", kind: "text" },
        {
          key: "legalStructure",
          label: "Legal structure",
          kind: "select",
          options: [
            "Limited company",
            "Public company",
            "Partnership",
            "State-owned enterprise",
            "Trust or foundation",
            "Other",
          ],
          initial: "Limited company",
        },
      ];
    case 3:
      return [
        { key: "shareholders", label: "Shareholders and ownership percentages", kind: "textarea" },
        {
          key: "parentInstitutions",
          label: "Parent or controlling institutions",
          kind: "textarea",
          initial: "None declared",
        },
        { key: "beneficialOwners", label: "Ultimate beneficial owners", kind: "textarea" },
        { key: "directors", label: "Directors and senior management", kind: "textarea" },
        { key: "signatories", label: "Authorised signatories", kind: "textarea" },
      ];
    case 4:
      return [
        {
          key: "corporateStatus",
          label: "Corporate registration status",
          kind: "text",
          initial: "Active",
        },
        {
          key: "authorisations",
          label: "Trading, import or mineral authorisations",
          kind: "textarea",
          initial: "Applicable licences to be evidenced",
        },
        { key: "taxStatus", label: "Tax registration status", kind: "text", initial: "Registered" },
        {
          key: "enforcement",
          label: "Material enforcement or restriction disclosures",
          kind: "textarea",
          initial: "None declared",
        },
      ];
    case 5:
      return [
        {
          key: "targetMinerals",
          label: "Target minerals",
          kind: "text",
          initial: "Lithium concentrate",
        },
        {
          key: "industrialApplication",
          label: "Industrial application",
          kind: "textarea",
          initial: "Battery materials and processing",
        },
        {
          key: "frequency",
          label: "Procurement frequency",
          kind: "select",
          options: ["Spot", "Recurring", "Long-term offtake"],
          initial: "Recurring",
        },
        {
          key: "originCountries",
          label: "Preferred origin countries",
          kind: "text",
          initial: "Nigeria, Africa",
        },
        {
          key: "deliveryJurisdictions",
          label: "Preferred delivery jurisdictions",
          kind: "text",
          initial: "Nigeria and international destinations",
        },
      ];
    case 6:
      return [
        {
          key: "materialSpecifications",
          label: "Material specifications",
          kind: "textarea",
          initial: "Spodumene concentrate",
        },
        { key: "requiredGrade", label: "Required grade", kind: "text", initial: "6% Li₂O" },
        {
          key: "monthlyQuantity",
          label: "Expected monthly quantity (dry t)",
          kind: "number",
          initial: "1000",
        },
        {
          key: "annualQuantity",
          label: "Expected annual quantity (dry t)",
          kind: "number",
          initial: "12000",
        },
        {
          key: "qualityRequirements",
          label: "Quality requirements",
          kind: "textarea",
          initial: "Independent assay and traceable sampling",
        },
        {
          key: "requiredServices",
          label: "Processing and supply chain services",
          kind: "textarea",
          initial: "Quality, logistics, warehousing, processing and export",
        },
      ];
    case 7:
      return [
        {
          key: "procurementExperience",
          label: "Previous mineral procurement experience",
          kind: "textarea",
          initial: "New institution; no completed mineral purchases yet",
        },
        {
          key: "historicalQuantities",
          label: "Historical quantities",
          kind: "text",
          initial: "None declared",
        },
        {
          key: "supplyArrangements",
          label: "Existing supply arrangements",
          kind: "textarea",
          initial: "None declared",
        },
        {
          key: "commercialReferences",
          label: "Commercial references",
          kind: "textarea",
          initial: "To be provided",
        },
      ];
    case 8:
      return [
        { key: "facilities", label: "Facility or operating locations", kind: "textarea" },
        {
          key: "industrialCapacity",
          label: "Production or consumption capacity",
          kind: "textarea",
        },
        {
          key: "feedstock",
          label: "Feedstock requirements",
          kind: "text",
          initial: "Lithium concentrate",
        },
        {
          key: "processes",
          label: "Industrial processes",
          kind: "textarea",
          initial: "Beneficiation and conversion",
        },
      ];
    case 9:
      return [
        { key: "turnover", label: "Annual turnover and currency", kind: "text" },
        {
          key: "reportingCurrency",
          label: "Financial reporting currency",
          kind: "text",
          initial: "USD",
        },
        { key: "workingCapital", label: "Available working capital", kind: "text" },
        { key: "obligations", label: "Existing financial obligations", kind: "textarea" },
        {
          key: "procurementBudget",
          label: "Proposed mineral procurement budget",
          kind: "text",
          initial: "USD 5,000,000",
        },
        {
          key: "transactionSize",
          label: "Expected transaction size",
          kind: "text",
          initial: "USD 1,200,000",
        },
        {
          key: "fundingArrangements",
          label: "Proposed funding arrangements",
          kind: "select",
          options: FUNDING_ARRANGEMENTS,
          initial: "Bank-supported procurement",
        },
      ];
    case 10:
      return [
        { key: "bank", label: "Banking institution", kind: "text" },
        { key: "bankJurisdiction", label: "Banking jurisdiction", kind: "text" },
        { key: "accountHolder", label: "Corporate account holder", kind: "text" },
        { key: "relationshipDuration", label: "Banking relationship duration", kind: "text" },
        { key: "accountCurrency", label: "Account currency", kind: "text", initial: "USD" },
        { key: "bankContact", label: "Authorised banking contact", kind: "text" },
        {
          key: "existingFacilities",
          label: "Existing facilities or financing arrangements",
          kind: "textarea",
        },
        {
          key: "requestedSingle",
          label: "Requested maximum single transaction value",
          kind: "text",
          initial: "USD 2,000,000",
        },
        {
          key: "requestedAggregate",
          label: "Requested aggregate purchasing capacity",
          kind: "text",
          initial: "USD 5,000,000",
        },
        {
          key: "monthlySpend",
          label: "Expected monthly procurement expenditure",
          kind: "text",
          initial: "USD 500,000",
        },
        {
          key: "annualSpend",
          label: "Expected annual procurement expenditure",
          kind: "text",
          initial: "USD 5,000,000",
        },
      ];
    case 11:
      return [
        {
          key: "documentNotes",
          label: "Document notes and expiry considerations",
          kind: "textarea",
        },
        {
          key: "financialAuthorisation",
          label: "Financial data authorisation",
          kind: "select",
          options: [FIN_AUTHORISE, FIN_CLARIFY],
          initial: FIN_AUTHORISE,
        },
      ];
    default:
      return [];
  }
}

/** The values a stage shows: what was saved, else the prototype's starting value. */
export function onbValues(o: Onboarding, stage: number, profile: Profile): Record<string, string> {
  return Object.fromEntries(
    onbFields(stage, profile).map((f) => [f.key, o.data[f.key] ?? f.initial ?? ""]),
  );
}

export const onbProgress = (o: Onboarding) => Math.round(((o.stage || 0) / 12) * 100);

function onbRecord(db: HubDb, type: string, detail: string) {
  db.onboarding.events.unshift({ type, detail, at: new Date().toISOString() });
  logEvent(db, type, db.onboarding.ibarId || "IBAR-PENDING", detail);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Chooses how the signed-in person comes in (onboarding.js onbAccountSubmit).
 * The real session already holds the account, so no password is taken here.
 */
export function startPathway(db: HubDb, pathway: Pathway, values: Record<string, string>): Result {
  const o = db.onboarding;
  if (o.pathway)
    return no("You have already chosen how to join. Withdraw it first to start again.");
  const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, String(x ?? "").trim()]));
  // Fix: the prototype accepted empty join and invitation forms.
  const email = v["corporateEmail"] ?? "";
  if (!EMAIL.test(email)) return no("Enter a valid corporate email.");
  if (pathway === "new") {
    if (!v["firstName"] || !v["lastName"]) return no("Enter your first and last name.");
    if (v["terms"] !== "yes")
      return no("Accept the participation terms and privacy acknowledgement.");
    delete v["terms"];
    o.account = { ...v };
    o.data = { ...o.data, ...v };
    o.stage = 0;
    o.status = "Application access only";
    o.emailVerified = false;
    o.pathway = "new";
    onbRecord(
      db,
      "Buyer account registered",
      "Email verification required before institutional application submission.",
    );
    return ok("Account registered. Begin your institutional application.");
  }
  if (pathway === "join") {
    if (!v["legalName"] || !v["registrationNumber"] || !v["reason"])
      return no(
        "Give the institution's legal name, registration number and your reason for access.",
      );
    o.account = { ...v };
    o.data = { ...o.data, ...v };
    o.status = "Institutional membership request pending";
    o.pathway = "join";
    onbRecord(
      db,
      "Institutional membership request created",
      "Administrator approval and authority verification required.",
    );
    return ok("Membership request recorded");
  }
  if (!v["invitationCode"] || !v["fullName"])
    return no("Enter the invitation code and your full name.");
  o.account = { ...v };
  o.data = { ...o.data, ...v };
  o.status = "Invitation acceptance pending administrator approval";
  o.pathway = "invite";
  onbRecord(
    db,
    "Institutional invitation accepted for review",
    "Inviter delegation and representative authority verification required.",
  );
  return ok("Invitation accepted for review");
}

/** Practice only: drops an unsubmitted pathway so another can be chosen. */
export function withdrawPathway(db: HubDb): Result {
  if (db.onboarding.submittedAt) return no("A submitted application cannot be withdrawn here.");
  db.onboarding = freshOnboarding();
  return ok("Withdrawn. Choose how to join again.");
}

function editableApplication(o: Onboarding) {
  // Fix: the prototype let a submitted IBAR be edited without a trace.
  return o.pathway === "new" && !o.submittedAt;
}

/** Saves the current stage and moves by dir (onbCapture, onbMove, onbSave). */
export function saveStage(
  db: HubDb,
  values: Record<string, string>,
  documents: string[] | null,
  dir: -1 | 0 | 1,
): Result {
  const o = db.onboarding;
  if (!editableApplication(o)) return no("This application is not open for changes.");
  Object.assign(o.data, values);
  if (o.stage === 11 && documents) o.documents = ONB_DOCS.filter((d) => documents.includes(d));
  o.stage = Math.min(12, Math.max(0, o.stage + dir));
  return ok(dir === 0 ? "Application saved. You can resume this stage later." : "Stage saved");
}

export function jumpStage(
  db: HubDb,
  values: Record<string, string>,
  documents: string[] | null,
  i: number,
) {
  const o = db.onboarding;
  if (!editableApplication(o)) return;
  Object.assign(o.data, values);
  if (o.stage === 11 && documents) o.documents = ONB_DOCS.filter((d) => documents.includes(d));
  o.stage = Math.min(12, Math.max(0, i));
}

export function verifyEmail(db: HubDb): Result {
  const o = db.onboarding;
  if (!o.pathway) return no("Choose how to join first.");
  if (o.emailVerified) return no("Your corporate email is already verified.");
  o.emailVerified = true;
  onbRecord(db, "Corporate email verified", "Email verification completed in demonstration.");
  return ok("Corporate email verified");
}

export function submitApplication(db: HubDb, declared: boolean): Result {
  const o = db.onboarding;
  if (!editableApplication(o)) return no("This application is not open for changes.");
  const d = o.data;
  if (
    !d["firstName"] ||
    !d["lastName"] ||
    !d["corporateEmail"] ||
    !d["legalName"] ||
    !d["registrationNumber"]
  )
    return no("Complete representative and corporate identity fields before submission.");
  // Fix: the prototype said email verification came first but never checked it,
  // and its declaration box was never enforced.
  if (!o.emailVerified) return no("Verify your corporate email before submission.");
  if (!declared) return no("Tick the declaration to submit.");
  o.ibarId = o.ibarId || rid("IBAR");
  o.status = "Institutional assessment pending";
  o.compliance = "In review";
  o.finance = "Pending institutional eligibility";
  o.submittedAt = new Date().toISOString();
  onbRecord(
    db,
    "Institutional Buyer Application Record submitted",
    "Marketplace has initiated independent institutional assessment.",
  );
  onbRecord(
    db,
    "Marketplace Compliance Hub assessment created",
    "Corporate identity, authority and beneficial ownership review pending.",
  );
  return ok("Institutional application submitted");
}

export function authoriseFinancialData(db: HubDb): Result {
  const o = db.onboarding;
  if (o.data["financialAuthorisation"] === FIN_AUTHORISE)
    return no("Financial data sharing is already authorised.");
  o.data["financialAuthorisation"] = FIN_AUTHORISE;
  onbRecord(
    db,
    "Financial data authorisation recorded",
    "Controlled sharing with eligible Finance Hub assessors.",
  );
  return ok("Financial data sharing authorised");
}

export type OnbAct = "compliance" | "finance" | "capacity" | "activate";

/** Practice stand-ins for the independent decisions (onboarding.js onbAction). */
export function onbAction(db: HubDb, action: OnbAct): Result {
  const o = db.onboarding;
  switch (action) {
    case "compliance":
      if (o.compliance !== "In review" || o.eligibility)
        return no("No compliance review is pending.");
      o.compliance = "Approved";
      o.eligibility = {
        ref: rid("BER"),
        status: "Approved",
        scope: "Institutional procurement of lithium concentrate",
        reviewDate: "2027-06-30",
      };
      o.status = "Financial assessment pending";
      o.finance = "Pending assignment";
      onbRecord(
        db,
        "Buyer Eligibility Record issued",
        "Compliance Hub approved institutional identity and representative authority.",
      );
      return ok("Buyer Eligibility Record issued");
    case "finance":
      if (!o.eligibility)
        return no("A Buyer Eligibility Record is needed before Finance Hub referral.");
      if (o.pcar || o.finance === "In progress")
        return no("A financial assessment is already under way.");
      // Fix: referral now waits for the applicant's financial data authorisation.
      if (o.data["financialAuthorisation"] !== FIN_AUTHORISE)
        return no("Authorise controlled sharing of financial data before Finance Hub referral.");
      o.finance = "In progress";
      onbRecord(
        db,
        "Purchasing Capacity Assessment Record originated",
        "Finance Hub referral matched to an eligible financial institution.",
      );
      return ok("Referred to an eligible Finance Hub institution");
    case "capacity": {
      if (o.finance !== "In progress") return no("No capacity assessment is in progress.");
      // Fix: a capacity record could be issued before institutional eligibility.
      if (!o.eligibility) return no("Institutional eligibility comes first.");
      const version = (o.pcar?.version ?? 0) + 1;
      o.finance = "Approved";
      o.pcar = {
        ref: rid("PCR"),
        status: "Approved",
        version,
        single: 2000000,
        aggregate: 5000000,
        currency: "USD",
        reviewDate: "2027-06-30",
        conditions: "Subject to transaction-specific readiness and monitoring",
      };
      // Fix: a reassessment no longer drops an active participation back to pending.
      o.status = o.mpr ? o.mpr.status : "Marketplace activation pending";
      onbRecord(
        db,
        "Purchasing Capacity Record approved",
        "Illustrative USD 2m single transaction / USD 5m aggregate limit.",
      );
      return ok("Purchasing Capacity Record approved");
    }
    case "activate":
      if (!o.eligibility || !o.pcar)
        return no("Both independent records are required before activation.");
      if (o.mpr) return no("Marketplace participation is already active.");
      o.mpr = {
        ref: rid("MPR"),
        status: FULLY_ACTIVATED,
        effectiveDate: new Date().toLocaleDateString("en-NG", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        reviewDate: o.pcar.reviewDate,
      };
      o.status = o.mpr.status;
      onbRecord(
        db,
        "Marketplace Participation Record activated",
        "Buyer may create commercially eligible RFQs within assessed capacity.",
      );
      return ok("Marketplace participation activated");
  }
}

/** Request for an initial assessment or more capacity (onbCapacityRequest). */
export function requestCapacityAssessment(db: HubDb): Result {
  const o = db.onboarding;
  // Fix: the prototype let this run before eligibility, and once a record existed
  // the request could never be decided.
  if (!o.eligibility)
    return no("Complete institutional eligibility first, then request a Finance Hub assessment.");
  if (o.finance === "In progress")
    return no("An assessment request is already with the Finance Hub.");
  if (o.data["financialAuthorisation"] !== FIN_AUTHORISE)
    return no("Authorise controlled sharing of financial data first.");
  o.finance = "In progress";
  onbRecord(
    db,
    "Financial assessment request submitted",
    "Request for initial assessment or increased capacity routed to Finance Hub.",
  );
  return ok("Assessment request routed to Finance Hub.");
}

/** The four rows of the assessment timeline (onbStatusPage). */
export function assessmentTimeline(o: Onboarding): [string, string][] {
  const eligible = o.eligibility?.status === "Approved";
  const capacity = o.pcar?.status === "Approved";
  const active = o.mpr?.status === FULLY_ACTIVATED;
  return [
    ["Account and email verification", o.emailVerified ? "Complete" : "Pending"],
    [
      "Institutional identity and authority",
      eligible ? "Approved" : o.compliance === "In review" ? "In progress" : "Pending",
    ],
    [
      "Purchasing capacity assessment",
      capacity ? "Approved" : o.finance === "In progress" ? "In progress" : "Pending",
    ],
    [
      "Marketplace participation activation",
      active ? "Activated" : "Pending both independent records",
    ],
  ];
}

// ---------------------------------------------------------------------------
// Overview figures (app.js overview)

export const ACTIVE_EXCLUDED: RfqStatus[] = ["Draft", "Closed", "Transaction originated"];
export const PIPELINE: RfqStatus[] = [
  "Draft",
  "Submitted",
  "Receiving bids",
  "Under evaluation",
  "Consolidated quotation",
  "Accepted quotation",
];

export function overviewFigures(db: HubDb, now = Date.now()) {
  return {
    sites: SITES.length,
    supply: totalAvailable(db, now),
    partners: PARTNERS.filter((p) => p.eligible).length,
    activeRfqs: db.rfqs.filter((r) => !ACTIVE_EXCLUDED.includes(r.status)).length,
    responses: db.rfqs.reduce((a, r) => a + (r.bids?.length ?? 0), 0),
    quotations: db.rfqs.filter((r) => r.quote).length,
    activeTx: db.tx.filter((t) => t.status !== "Completed").length,
    obligations: db.tx.reduce((a, t) => a + (t.paid ? 0 : t.total), 0),
  };
}
