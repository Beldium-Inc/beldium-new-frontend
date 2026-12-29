// Marketplace Compliance Hub, professional access v2. A typed port of the
// prototype's dist/access.mjs (and the routing rules in dist/access-ui.mjs):
// invitations, accounts and verified contexts, the onboarding stages, the
// independent verification and approval that issues a PEAR-MC, bank
// assessment entitlement and the access audit.
//
// Practice data only. There is no sign-in here: the real Beldium session
// decides the seat, and the practice "Working as" picker chooses an account
// and context. The prototype's demo password, MFA, recovery and step-up codes
// are not ported; privileged decisions take a simulated step-up confirmation
// (data.stepUp === true) instead.

import { CEILING, STAFF, banks, people, uid, type Person } from "./model";

export const verification = [
  "Identity",
  "Appointment and membership",
  "Qualifications",
  "Competency",
  "Delegated authority",
  "Independence",
] as const;

/** [stage title, ...field labels]. */
export type Stage = readonly [string, ...string[]];

export const internalStages: readonly Stage[] = [
  [
    "Personal identity",
    "Fictional legal name",
    "Country of residence",
    "Corporate contact reference",
  ],
  ["Employment and appointment", "Department", "Appointment reference", "Reporting authority"],
  ["Professional role", "Acknowledgement of appointed responsibilities"],
  [
    "Educational qualifications",
    "Qualification and discipline",
    "Issuing institution",
    "Award date",
  ],
  [
    "Professional registrations",
    "Professional body and registration reference",
    "Jurisdiction and current standing",
    "Practising authority or not applicable",
  ],
  [
    "Professional experience",
    "Relevant experience and responsibilities",
    "Fictional professional reference",
  ],
  ["Technical assessment competency", "Declared competencies and experience"],
  ["Jurisdictional competency", "Jurisdictions and trade corridors"],
  ["Supporting documentation", "Role-specific fictional evidence reference"],
  [
    "Independence and confidentiality",
    "Conflict disclosure or none",
    "Confidentiality and independence acknowledgement",
  ],
  ["Delegated assessment authority", "Acknowledgement of proposed limitations"],
  ["Review and final declaration", "Accuracy and professional obligations declaration"],
];

export const bankStages: readonly Stage[] = [
  ["Existing identity and membership", "Membership acknowledgement"],
  ["Proposed assessment role", "Appointment acknowledgement"],
  ["Professional competency", "Assessment competencies"],
  ["Financial assessment experience", "Financial assessment experience and reference"],
  ["Jurisdictional and currency competency", "Jurisdiction and currency experience"],
  ["Supplementary supporting documentation", "Fictional supplementary evidence reference"],
  ["Delegated assessment authority", "Acknowledgement of proposed limitations"],
  [
    "Independence and confidentiality",
    "Conflict disclosure or none",
    "Confidentiality acknowledgement",
  ],
  ["Review and submission", "Accuracy and professional obligations declaration"],
];

const meridian = banks[0];

/** Professional access people, besides the buyer assessment people in model.ts. */
export const special: Record<string, Person> = {
  verifier: ["Professional Verification Officer", STAFF, "verify"],
  governor: ["Professional Access Approver", STAFF, "govern"],
  sponsor: ["Professional Invitation Administrator", STAFF, "invite"],
  bankadmin: ["Institutional Administrator", meridian, "invite"],
  financeadmin: ["Institutional Administrator", banks[2], "entitlement"],
  external: ["External Auditor", STAFF, "external"],
};

export const ENTITLEMENT_OUTCOMES = [
  "Active",
  "Active with conditions",
  "Additional information required",
  "Restricted",
  "Declined",
  "Suspended",
  "Expired",
] as const;

export const ENTITLEMENT_FIELDS = [
  ["activities", "Assessment activities"],
  ["jurisdiction", "Applicable jurisdictions"],
  ["currency", "Currencies"],
  ["instrument", "Financial instruments"],
  ["personnel", "Proposed personnel"],
  ["method", "Assessment methodology"],
  ["governance", "Approval governance"],
  ["evidence", "Fictional supporting evidence reference"],
] as const;

export type Context = {
  key: string;
  org: string;
  title: string;
  permission: string;
  membership: string;
  appointment: string;
  competency: string;
  expires: string;
  jurisdictions?: string[];
};

export type Account = {
  id: string;
  email: string;
  verified: boolean;
  mfa: boolean;
  revision: number;
  disabled?: boolean;
  contexts: Context[];
  /** Already provisioned in the shared Finance Hub (supplementary onboarding). */
  shared?: boolean;
  expiredEvidence?: boolean;
  profile?: { name: string; display: string; country: string };
};

export type Invitation = {
  ref: string;
  id: string;
  org: string;
  title: string;
  permission: string;
  email: string;
  jurisdiction: string;
  issuer: string;
  issued: string;
  expires: string;
  status: "Issued" | "Accepted" | "Completed";
};

/** PEAR-MC: Professional Eligibility and Authority Record, Marketplace Compliance. */
export type Pear = Context & {
  id: string;
  version: number;
  status: "Active" | "Suspended" | "Revoked";
  decision: string;
  reason: string;
  approvalLimit: number;
  recommendation: boolean;
  effective: string;
  review: string;
};

export type EvidenceMeta = { category: string; issuer: string; filename: string; status: string };

export type ApplicationStatus =
  | "Draft"
  | "Submitted"
  | "Verification in progress"
  | "Additional information required"
  | "Approval pending"
  | "Approved"
  | "Declined"
  | "Suspended"
  | "Revoked";

/** PAAR: Professional Access Application Record. */
export type AccessApplication = {
  ref: string;
  version: number;
  invite: string;
  id: string;
  org: string;
  title: string;
  permission: string;
  status: ApplicationStatus;
  index: number;
  answers: Record<number, Record<string, string>>;
  findings: Partial<Record<(typeof verification)[number], { actor: string; reason: string }>>;
  evidence: EvidenceMeta[];
  history: {
    action: string;
    actor: string;
    previous: string;
    status: string;
    reason: string;
    time: string;
    version: number;
  }[];
  recommended?: string | null;
  request?: string;
  pear?: Pear;
};

/** FIER / FAER: bank assessment entitlement held by Finance Compliance. */
export type Entitlement = {
  version: number;
  status: string;
  financeRef: string;
  expires: string;
  limit: number;
  currencies: string[];
};

export type AccessEvent = {
  id: string;
  schemaVersion: number;
  type: string;
  actor: string;
  record: string;
  time: string;
  institution: string | null;
  previous: string | null;
  updated: string | null;
  reason: string;
};

export type AccessState = {
  accounts: Record<string, Account>;
  applications: Record<string, AccessApplication>;
  invitations: Record<string, Invitation>;
  entitlements: Record<string, Entitlement>;
  requests: Record<string, Record<string, string>>;
  events: AccessEvent[];
};

const iso = (days = 0) => new Date(Date.now() + days * 86_400_000).toISOString();
const email = (id: string) => id + "@demo.beldium.test";
function ensure(condition: unknown, message: string): asserts condition {
  if (!condition) throw Error(message);
}
const active = (r: { status: string; expires: string } | undefined | null) =>
  ["Active", "Active with conditions"].includes(r?.status ?? "") &&
  Date.parse(r!.expires) > Date.now();
const own = <T>(o: Record<string, T>, k: string | undefined | null): T | null =>
  k && Object.hasOwn(o, k) ? o[k]! : null;

export function initialise(): AccessState {
  const accounts: Record<string, Account> = Object.fromEntries(
    Object.entries({ ...people, ...special }).map(([id, [title, org, permission]]) => [
      id,
      {
        id,
        email: email(id),
        verified: true,
        mfa: true,
        revision: 1,
        disabled: false,
        contexts: [
          {
            key: id,
            org,
            title,
            permission,
            membership: "MEM-" + id,
            appointment: "APT-" + id,
            competency: "COMP-" + id,
            expires: iso(365),
          },
        ],
      },
    ]),
  );
  accounts["external"]!.contexts[0]!.expires = iso(30);
  accounts["analyst"]!.contexts.push({
    ...accounts["atlas"]!.contexts[0]!,
    key: "analyst-atlas",
    membership: "MEM-analyst-atlas",
    appointment: "APT-analyst-atlas",
  });
  const a: AccessState = {
    accounts,
    applications: {},
    invitations: {},
    entitlements: {
      [meridian]: {
        version: 1,
        status: "Active",
        financeRef: "FIER-MERIDIAN",
        expires: iso(365),
        limit: 10_000_000,
        currencies: ["USD"],
      },
      [banks[1]]: {
        version: 1,
        status: "Active",
        financeRef: "FIER-ATLAS",
        expires: iso(365),
        limit: 5_000_000,
        currencies: ["USD"],
      },
      [banks[2]]: {
        version: 1,
        status: "Entitlement required",
        financeRef: "FIER-RESTRICTED",
        expires: iso(365),
        limit: 0,
        currencies: ["USD"],
      },
    },
    requests: {},
    events: [],
  };
  issue(
    a,
    "sponsor",
    "newcorp",
    STAFF,
    "Corporate Verification Officer",
    "institutional",
    "DEMO-CORP",
  );
  issue(
    a,
    "sponsor",
    "intake",
    STAFF,
    "Corporate Verification Officer",
    "institutional",
    "DEMO-EXISTING",
  );
  issue(a, "bankadmin", "creditsupp", meridian, "Credit Analyst", "finance", "DEMO-CREDIT");
  a.accounts["creditsupp"] = {
    id: "creditsupp",
    email: email("creditsupp"),
    verified: true,
    mfa: true,
    revision: 1,
    contexts: [],
    shared: true,
  };
  issue(a, "bankadmin", "renewal", meridian, "Financial Analyst", "finance", "DEMO-RENEW");
  a.accounts["renewal"] = {
    id: "renewal",
    email: email("renewal"),
    verified: true,
    mfa: true,
    revision: 1,
    contexts: [],
    shared: true,
    expiredEvidence: true,
  };
  return a;
}

export function audit(
  a: AccessState,
  actor: string,
  type: string,
  record: string,
  previous: string | null = null,
  updated: string | null = null,
  reason = "",
) {
  const account = own(a.accounts, actor);
  a.events.push({
    id: uid(),
    schemaVersion: 1,
    type,
    actor,
    record,
    time: iso(),
    institution: account?.contexts[0]?.org ?? null,
    previous,
    updated,
    reason,
  });
}

export function issue(
  a: AccessState,
  actor: string,
  id: string,
  org: string,
  title: string,
  permission: string,
  ref = "INV-" + uid(),
): Invitation {
  const sponsor =
    (actor === "sponsor" && org === STAFF) ||
    (actor === "bankadmin" && org === meridian && active(a.entitlements[org]));
  ensure(sponsor, "Invitation authority is required for this institution.");
  ensure(
    (org === STAFF &&
      title === "Corporate Verification Officer" &&
      permission === "institutional") ||
      (org === meridian && title === "Credit Analyst" && permission === "finance") ||
      (actor === "bankadmin" && id === "renewal" && permission === "finance"),
    "The proposed appointment is outside this demonstration mandate.",
  );
  ensure(
    /^[a-z][a-z0-9-]{2,30}$/.test(id) && !Object.hasOwn(a.invitations, ref),
    "Enter a unique invitation for a fictional individual.",
  );
  ensure(
    !own(a.accounts, id)?.contexts.some((c) => c.org !== org),
    "The existing identity is outside this institution.",
  );
  a.invitations[ref] = {
    ref,
    id,
    org,
    title,
    permission,
    email: email(id),
    jurisdiction: "Nigeria",
    issuer: actor,
    issued: iso(),
    expires: iso(14),
    status: "Issued",
  };
  audit(a, actor, "professional.invitation.issued", ref, null, "Issued");
  return a.invitations[ref]!;
}

export function invitation(a: AccessState, ref: string, address: string): Invitation {
  const i = own(a.invitations, ref);
  ensure(
    i?.status === "Issued" && Date.parse(i.expires) > Date.now() && i.email === address,
    "Invitation is invalid, expired, already used, or addressed to another identity.",
  );
  ensure(
    i.org === STAFF || active(a.entitlements[i.org]),
    "Institution lacks applicable assessment entitlement.",
  );
  return i;
}

export function accept(a: AccessState, i: Invitation, actor: string): AccessApplication {
  invitation(a, i.ref, i.email);
  const account = own(a.accounts, actor);
  ensure(
    actor === i.id && account?.verified && account.mfa,
    "Verify the invited shared identity first.",
  );
  const stored = a.invitations[i.ref]!;
  stored.status = "Accepted";
  a.applications[i.ref] = {
    ref: "PAAR-" + i.ref,
    version: 1,
    invite: i.ref,
    id: i.id,
    org: i.org,
    title: i.title,
    permission: i.permission,
    status: "Draft",
    index: 0,
    answers: {},
    findings: {},
    evidence: [],
    history: [],
  };
  audit(a, actor, "professional.invitation.accepted", i.ref, "Issued", "Accepted");
  return a.applications[i.ref]!;
}

/**
 * Creates the invited identity for a Beldium invitation (prototype register +
 * enrol screens, without the password and codes), then accepts it. Bank
 * identities come from the shared Finance Hub personnel flow instead.
 */
export function registerInvited(
  a: AccessState,
  ref: string,
  address: string,
  profile: { first: string; last: string; display: string; country: string; privacy: boolean },
): AccessApplication {
  const i = invitation(a, ref, address);
  ensure(
    i.org === STAFF,
    "Your institution must provision this identity through the shared Finance Hub personnel flow before the invitation can be linked.",
  );
  ensure(!own(a.accounts, i.id), "This identity already exists. Continue as that identity.");
  ensure(
    profile.first.trim() && profile.last.trim() && profile.country.trim() && profile.privacy,
    "Use the invited fictional identity and acknowledge the privacy notice.",
  );
  a.accounts[i.id] = {
    id: i.id,
    email: i.email,
    verified: true,
    mfa: true,
    revision: 1,
    contexts: [],
    profile: {
      name: profile.first.trim() + " " + profile.last.trim(),
      display: profile.display.trim(),
      country: profile.country.trim(),
    },
  };
  audit(a, i.id, "individual.identity.email-verified", i.ref);
  return accept(a, i, i.id);
}

export function stagesFor(x: { org: string }): readonly Stage[] {
  return x.org === STAFF ? internalStages : bankStages;
}

export function saveStage(
  a: AccessState,
  actor: string,
  x: AccessApplication | null | undefined,
  values: Record<string, string>,
  advance: boolean,
  evidence?: { category: string; issuer: string; filename: string } | null,
) {
  ensure(
    x?.id === actor && ["Draft", "Additional information required"].includes(x.status),
    "This application cannot be edited.",
  );
  const stages = stagesFor(x);
  const fields = stages[x.index]!.slice(1);
  if (advance)
    ensure(
      fields.every((_, index) => String(values["f" + index] ?? "").trim()),
      "Complete the required fields for this stage.",
    );
  if (evidence) x.evidence.push({ ...evidence, status: "Submitted" });
  x.answers[x.index] = Object.fromEntries(
    fields.map((_, index) => ["f" + index, String(values["f" + index] ?? "").trim()]),
  );
  x.version++;
  if (advance && x.index === stages.length - 1) {
    ensure(
      stages.every(([, ...labels], index) =>
        labels.every((_, field) => x.answers[index]?.["f" + field]),
      ),
      "Complete every onboarding stage before submitting.",
    );
    const previous = x.status;
    x.status = "Submitted";
    x.findings = {};
    x.recommended = null;
    audit(a, actor, "professional.onboarding.submitted", x.ref, previous, x.status);
  } else if (advance) x.index++;
}

export type ReviewAction =
  "finding" | "clarify" | "recommend" | "approve" | "decline" | "suspend" | "reinstate" | "revoke";

export function review(
  a: AccessState,
  actor: string,
  x: AccessApplication | null | undefined,
  action: ReviewAction,
  data: { reason?: string; gate?: string; stepUp?: boolean },
) {
  ensure(x && x.id !== actor, "Self-approval and self-verification are prohibited.");
  const reason = String(data.reason ?? "").trim();
  ensure(reason.length >= 5, "Enter a rationale of at least five characters.");
  ensure(
    actor === "verifier" || actor === "governor",
    "Professional review authority is required.",
  );
  const previous = x.status;
  if (action === "finding") {
    ensure(
      actor === "verifier" &&
        ["Submitted", "Verification in progress"].includes(x.status) &&
        (verification as readonly string[]).includes(data.gate ?? ""),
      "This finding is outside your authority or the application is closed.",
    );
    x.findings[data.gate as (typeof verification)[number]] = { actor, reason };
    x.status = "Verification in progress";
  } else if (action === "clarify") {
    ensure(
      actor === "verifier" &&
        ["Submitted", "Verification in progress", "Approval pending"].includes(x.status),
      "This application cannot be returned.",
    );
    x.status = "Additional information required";
    x.request = reason;
    x.index = 0;
  } else if (action === "recommend") {
    ensure(
      actor === "verifier" &&
        x.status === "Verification in progress" &&
        verification.every((g) => x.findings[g]),
      "Complete all independent verification gates first.",
    );
    x.recommended = actor;
    x.status = "Approval pending";
  } else {
    ensure(
      actor === "governor" && data.stepUp === true,
      "Independent approval authority and step-up verification are required.",
    );
    if (action === "approve" || action === "decline") {
      ensure(
        x.status === "Approval pending" && x.recommended !== actor,
        "Independent recommendation is required.",
      );
      ensure(
        action === "decline" || x.org === STAFF || active(a.entitlements[x.org]),
        "Bank assessment entitlement is required.",
      );
      x.status = action === "approve" ? "Approved" : "Declined";
      if (action === "approve") a.invitations[x.invite]!.status = "Completed";
    } else {
      ensure(
        ["suspend", "reinstate", "revoke"].includes(action) && x.pear,
        "A personnel eligibility record is required.",
      );
      const allowed: Record<string, string[]> = {
        suspend: ["Approved"],
        reinstate: ["Suspended"],
        revoke: ["Approved", "Suspended"],
      };
      ensure(allowed[action]!.includes(x.status), "This eligibility change is unavailable.");
      ensure(
        action !== "reinstate" || x.org === STAFF || active(a.entitlements[x.org]),
        "Current bank entitlement is required.",
      );
      x.status = ({ suspend: "Suspended", reinstate: "Approved", revoke: "Revoked" } as const)[
        action as "suspend" | "reinstate" | "revoke"
      ];
    }
    if (action !== "decline") {
      const account = a.accounts[x.id]!;
      const key = "pear-" + x.invite.toLowerCase();
      const context: Context = {
        key,
        org: x.org,
        title: x.title,
        permission: x.permission,
        membership: "MEM-" + x.id + "-" + x.org,
        appointment: "APT-" + x.invite,
        competency: "COMP-" + x.invite,
        jurisdictions: ["Nigeria"],
        expires: iso(180),
      };
      x.pear = {
        ...context,
        id: "PEAR-MC-" + x.invite,
        version: (x.pear?.version ?? 0) + 1,
        status: x.status === "Approved" ? "Active" : (x.status as "Suspended" | "Revoked"),
        decision: actor,
        reason,
        approvalLimit: 0,
        recommendation: x.permission === "finance",
        effective: iso(),
        review: iso(90),
      };
      account.contexts = account.contexts.filter((c) => c.key !== key).concat(context);
      account.revision++;
    }
  }
  x.version++;
  x.history.push({
    action,
    actor,
    previous,
    status: x.status,
    reason,
    time: iso(),
    version: x.version,
  });
  audit(a, actor, "professional." + action, x.ref, previous, x.status, reason);
}

export type RouteStatus = { status: string; context?: Context };

/** Where a professional lands for a context (prototype routeProfessional). */
export function routeProfessional(
  a: AccessState,
  actor: string,
  contextKey?: string | null,
): RouteStatus {
  const account = own(a.accounts, actor);
  if (!account || !account.verified || !account.mfa || account.disabled)
    return { status: "Access denied" };
  const c = account.contexts.find((x) => x.key === contextKey);
  if (!c)
    return {
      status: account.contexts.length
        ? "Select institutional context"
        : "Professional verification required",
    };
  if (c.org !== STAFF && !active(a.entitlements[c.org]))
    return {
      status:
        actor === "financeadmin"
          ? "Entitlement workspace"
          : "Institutional assessment entitlement required",
      context: c,
    };
  const x = Object.values(a.applications).find((x) => x.pear?.key === contextKey);
  if (x && !active(x.pear))
    return { status: x.pear!.status === "Active" ? "Expired" : x.pear!.status, context: c };
  if (Date.parse(c.expires) <= Date.now()) return { status: "Expired", context: c };
  if (!c.membership || !c.appointment || !c.competency)
    return { status: "Additional professional verification required", context: c };
  return { status: "Active", context: c };
}

export function entitlement(
  a: AccessState,
  actor: string,
  action: "request" | "decision",
  data: Record<string, string | boolean | undefined>,
) {
  const org = banks[2];
  const current = a.entitlements[org]!;
  const previous = current.status;
  if (action === "request") {
    ensure(
      actor === "financeadmin" &&
        ["Entitlement required", "Additional information required", "Declined"].includes(previous),
      "Only the authorised institutional administrator can submit this request.",
    );
    ensure(
      ENTITLEMENT_FIELDS.every(([k]) => String(data[k] ?? "").trim()),
      "Complete the assessment entitlement request.",
    );
    current.status = "Submitted";
    const fields = Object.fromEntries(
      ENTITLEMENT_FIELDS.map(([k]) => [k, String(data[k] ?? "").trim()]),
    );
    a.requests[org] = { ...fields, ref: "FAER-RESTRICTED", status: current.status };
  } else {
    ensure(
      actor === "governor" &&
        data["stepUp"] === true &&
        String(data["reason"] ?? "").trim().length >= 5,
      "An independent Finance Compliance decision and rationale are required.",
    );
    const outcome = String(data["outcome"] ?? "");
    ensure(
      (ENTITLEMENT_OUTCOMES as readonly string[]).includes(outcome) &&
        (previous === "Submitted" || active(current)),
      "No decision is pending for this record.",
    );
    current.status = outcome;
    if (active({ ...current, expires: iso(180) })) {
      current.expires = iso(180);
      current.limit = 2_000_000;
    }
    if (a.requests[org])
      Object.assign(a.requests[org], {
        status: current.status,
        reason: String(data["reason"] ?? "").trim(),
      });
  }
  current.version++;
  audit(
    a,
    actor,
    "financial.assessment.entitlement." + action,
    current.financeRef,
    previous,
    current.status,
    String(data["reason"] ?? ""),
  );
}

// ---------------------------------------------------------------------------
// Helpers the screens and the store share (access-ui.mjs routing rules)

/** True while the bank holds active assessment entitlement (prototype bankAllowed). */
export function bankAllowed(a: AccessState, org: string): boolean {
  return active(a.entitlements[org]);
}

/** The person a verified context works as in the buyer assessment model. */
export function personFor(c: Context): Person {
  const permission =
    c.permission === "institutional" && c.key.startsWith("pear-")
      ? "corporate"
      : c.title === "Credit Analyst"
        ? "credit-analysis"
        : c.permission;
  return [c.title, c.org, permission];
}

/** Every context of every account, as model people keyed by context key. */
export function rosterOf(a: AccessState): Record<string, Person> {
  const roster: Record<string, Person> = { ...people, ...special };
  for (const account of Object.values(a.accounts))
    for (const c of account.contexts) roster[c.key] = personFor(c);
  return roster;
}

/** Final approval ceiling for a context (prototype access.limit()). */
export function approvalLimit(a: AccessState, c: Context | undefined): number {
  return Math.min(
    c?.permission === "pcr" ? CEILING : 0,
    (c ? a.entitlements[c.org]?.limit : 0) || 0,
  );
}

/** The organisation an account belongs to, for the seat it shows in. */
export function accountOrg(a: AccessState, account: Account): string | null {
  return (
    account.contexts[0]?.org ??
    Object.values(a.invitations).find((i) => i.id === account.id)?.org ??
    null
  );
}

export const ADMIN_PERMISSIONS = ["verify", "govern", "invite"] as const;

export type Mode = "work" | "admin" | "entitlement" | "onboarding";

export type PickerEntry = {
  value: string;
  account: string;
  context: string;
  label: string;
  status: string;
  mode: Mode | null;
};

const ACCOUNT_LABELS: Record<string, string> = {
  newcorp: "Invited compliance officer",
  creditsupp: "Existing shared identity",
  renewal: "Existing shared identity (renewal)",
};

/**
 * The practice people one seat may work as. Operator seat: Beldium accounts.
 * Assessor seat: financial institution accounts. Each verified context is one
 * entry; an account without one is an onboarding-only entry. Anything the
 * prototype's sign-in would deny is listed with mode null and its reason.
 */
export function pickerEntries(a: AccessState, internalSeat: boolean): PickerEntry[] {
  const out: PickerEntry[] = [];
  for (const account of Object.values(a.accounts)) {
    const org = accountOrg(a, account);
    if (!org || (org === STAFF) !== internalSeat) continue;
    if (!account.contexts.length) {
      const r = routeProfessional(a, account.id, null);
      out.push({
        value: account.id + "::",
        account: account.id,
        context: "",
        label: `${ACCOUNT_LABELS[account.id] ?? account.profile?.name ?? account.id} · ${org}`,
        status: r.status,
        mode: r.status === "Professional verification required" ? "onboarding" : null,
      });
      continue;
    }
    for (const c of account.contexts) {
      const r = routeProfessional(a, account.id, c.key);
      const mode: Mode | null =
        r.status === "Active"
          ? (ADMIN_PERMISSIONS as readonly string[]).includes(c.permission)
            ? "admin"
            : "work"
          : r.status === "Entitlement workspace"
            ? "entitlement"
            : null;
      const who = account.profile?.name ? `${account.profile.name}, ` : "";
      const pear = c.key.startsWith("pear-") ? " (PEAR-MC)" : "";
      out.push({
        value: account.id + "::" + c.key,
        account: account.id,
        context: c.key,
        label: `${who}${c.title}${pear} · ${c.org}`,
        status: r.status,
        mode,
      });
    }
  }
  return out;
}

/** The bugs this port fixes, listed for the hand over. */
export const ACCESS_BUGS_FIXED = [
  "accept() set 'Accepted' on the invitation object the screen had kept since validation; the prototype re-read storage before every write, so that object was stale and the stored invitation stayed 'Issued' (it could be accepted twice, overwriting the application). accept() now updates the stored invitation.",
] as const;
