import { Link } from "@tanstack/react-router";
import * as React from "react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { approvalLimit, bankAllowed } from "./access";
import {
  AUTHORITY,
  CEILING,
  amount,
  available,
  banks,
  financial,
  institutional,
  stage,
  type ActionData,
  type Case,
  type Finding,
} from "./model";
import {
  deskAction,
  receiveApplication,
  resetPractice,
  usePractice,
  useActing,
  visibleCases,
  visibleEvents,
  type Acting,
  type Seat,
} from "./store";
import {
  ActionDialog,
  ActivityList,
  DataTable,
  Definitions,
  Notice,
  Panel,
  Stat,
  StatusPill,
  TabBar,
  report,
  type DialogField,
} from "./ui";

// The Marketplace Compliance Hub desk on the compliance site, ported from the
// prototype's dist/app.js (Beldium Marketplace Compliance Hub v3). Beldium
// compliance personnel (operator seat) and registered financial institutions
// (assessor seat) share the six destinations; each sees only its own
// division's sub-sections, cases and findings. Back end list items 123 onward.

const DESK = "/marketplace/desk";

/** Sub-sections per destination: [Beldium personnel, financial institutions] (app.js sections). */
export const SECTIONS = {
  Applications: [
    [
      "All applications",
      "New submissions",
      "Intake",
      "Incomplete applications",
      "Assigned applications",
      "Information requests",
      "Pending decisions",
      "Completed applications",
    ],
    [
      "Assessment referrals",
      "New assignments",
      "Accepted assignments",
      "Financial evidence requests",
      "Pending assessments",
      "Completed assessments",
    ],
  ],
  Assessments: [
    [...institutional, "Final assessment dossiers"],
    [...financial, "Purchasing capacity recommendations", "Financial approval"],
  ],
  Institutions: [
    [
      "Buyer institution register",
      "Approved buyers",
      "Conditional buyers",
      "Restricted buyers",
      "Suspended buyers",
      "Buyer Eligibility Records",
      "Financial institution register",
      "Purchasing Capacity Records",
      "Marketplace Participation Records",
      "Institutional history",
    ],
    ["Authorised buyer portfolio", "Purchasing Capacity Records", "Financial institution profile"],
  ],
  Monitoring: [
    [
      "Institutional monitoring",
      "Regulatory monitoring",
      "Representative authority monitoring",
      "Purchasing capacity utilisation",
      "Transaction financial readiness",
      "Corrective actions",
      "Reassessments",
      "Restrictions",
      "Suspensions",
      "Reinstatements",
      "Appeals",
    ],
    [
      "Financial monitoring",
      "Purchasing capacity utilisation",
      "Financial assessment expiry",
      "Transaction financial readiness",
      "Corrective actions",
      "Reassessments",
      "Restrictions",
      "Suspensions",
      "Reinstatements",
    ],
  ],
  Settings: [
    [
      "Personal profile",
      "Delegated authority",
      "Jurisdictional requirements",
      "Evidence requirements",
      "Security",
      "Integration settings",
      "Audit records",
    ],
    [
      "Personal profile",
      "Institutional profile",
      "Delegated authority",
      "Assessment methodologies",
      "Security",
      "Integration settings",
      "Audit records",
    ],
  ],
} as const satisfies Record<string, readonly [readonly string[], readonly string[]]>;

export type Section = keyof typeof SECTIONS;

function tabsFor(section: Section, internal: boolean): readonly string[] {
  return SECTIONS[section][internal ? 0 : 1];
}

/** Reads a ?tab= value, falling back to the first tab the list allows. */
function pickTab(tab: string | undefined, tabs: readonly string[]): string {
  return tab && tabs.includes(tab) ? tab : (tabs[0] ?? "");
}

/** Register filters per sub-section (app.js filtered()). */
const RULES: Record<string, (c: Case) => boolean> = {
  "New submissions": (c) => c.intake === "Submitted",
  Intake: (c) => c.intake === "Submitted" || c.intake === "Incomplete",
  "Incomplete applications": (c) => c.intake === "Incomplete",
  "Assigned applications": (c) => c.intake === "Accepted",
  "Information requests": (c) => c.requests.some((r) => r.division === "Institutional"),
  "Pending decisions": (c) => stage(c) === "Institutional approval pending",
  "Completed applications": (c) => Boolean(c.ber),
  "New assignments": (c) => !c.accepted,
  "Accepted assignments": (c) => Boolean(c.accepted),
  "Financial evidence requests": (c) => c.requests.some((r) => r.division === "Financial"),
  "Pending assessments": (c) => !c.pcr,
  "Completed assessments": (c) => Boolean(c.pcr),
  "Approved buyers": (c) => c.ber?.status === "Approved",
  "Conditional buyers": (c) => c.conditions.some((x) => !x.resolved),
  "Restricted buyers": (c) => c.ber?.status === "Suspended" || c.pcr?.status === "Suspended",
  "Suspended buyers": (c) => stage(c) === "Suspended",
  "Buyer Eligibility Records": (c) => Boolean(c.ber),
  "Purchasing Capacity Records": (c) => Boolean(c.pcr),
  "Marketplace Participation Records": (c) => Boolean(c.mpr),
  "Financial approval": (c) => Boolean(c.recommended),
  "Financial assessment expiry": (c) => Boolean(c.pcr),
  "Transaction financial readiness": (c) => c.exposure.length > 0,
  Appeals: (c) => c.ber?.status === "Suspended" || c.ber?.status === "Declined",
};

const PERMISSION_LABELS: Record<string, string> = {
  intake: "Intake and completeness, evidence requests and practice buyer responses",
  institutional:
    "Institutional specialist findings on all nine gates, evidence requests, reassessment",
  corporate: "Corporate identity findings only (newly appointed corporate verification officer)",
  ber: "Independent institutional decisions (BER), monitoring findings (BCMR), suspension",
  operations:
    "Bank assignment, participation activation, RFQ reservation, commitment and settlement",
  appeal: "Independent institutional appeal reviews",
  audit: "Read-only internal audit of the assessment register",
  external: "Read-only external audit of one seeded case (IBAR-003)",
  finance: "Accept assignments, financial findings, evidence requests, capacity recommendation",
  "credit-analysis": "Credit assessment findings only (newly appointed credit analyst)",
  pcr: "Independent purchasing capacity decisions (PCR), readiness, FMR, suspension",
  restricted: "No assessment authority while the bank lacks entitlement",
};

/** Shown in place of a desk page the acting person has no buyer assessment work on. */
export function NotDelegated({ acting }: { acting: Acting }) {
  const reason =
    acting.mode === "admin"
      ? "This person administers professional access. Their work is on the Professional access page."
      : acting.mode === "entitlement"
        ? "This institutional administrator has no buyer assessment authority. The bank's assessment entitlement request is on the Professional access page."
        : acting.mode === "onboarding"
          ? "This identity has no verified appointment yet. Accept an invitation and complete professional onboarding on the Professional access page."
          : "No active professional authority. Pick another person above.";
  return (
    <Panel title="Not delegated to this person">
      <p className="text-sm text-muted-foreground">{reason}</p>
      <Button asChild size="sm" variant="outline" className="mt-4">
        <Link to="/marketplace/desk/access">Open Professional access</Link>
      </Button>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Overview

export function DeskOverview({ seat }: { seat: Seat }) {
  const p = usePractice();
  const acting = useActing(seat);
  if (acting.mode !== "work") return <NotDelegated acting={acting} />;
  const cases = visibleCases(p, acting);
  const internal = acting.internal;
  const count = (f: (c: Case) => boolean) => cases.filter(f).length;
  const events = visibleEvents(p, acting);
  const tiles: [string, number, string, string?, string?][] = internal
    ? [
        ["Buyer applications", cases.length, "Marketplace application register", "applications"],
        [
          "New submissions",
          count((c) => c.intake === "Submitted"),
          "Awaiting intake",
          "applications",
          "New submissions",
        ],
        [
          "Institutional decisions",
          count((c) => stage(c) === "Institutional approval pending"),
          "Independent approval queue",
          "applications",
          "Pending decisions",
        ],
        [
          "Financial referrals",
          count((c) => Boolean(c.pcar && !c.pcr)),
          "Assigned or awaiting assignment",
        ],
      ]
    : [
        ["Assigned cases", cases.length, "Institutional portfolio", "applications"],
        [
          "New assignments",
          count((c) => !c.accepted),
          "Awaiting acceptance",
          "applications",
          "New assignments",
        ],
        [
          "Approval pending",
          count((c) => Boolean(c.recommended && !c.pcr)),
          "Independent financial decision",
          "assessments",
          "Financial approval",
        ],
        [
          "Approved capacity",
          count((c) => c.pcr?.status === "Approved"),
          "Purchasing capacity records",
          "institutions",
          "Purchasing Capacity Records",
        ],
      ];
  tiles.push(
    ["Activated buyers", count((c) => stage(c) === "Activated"), "Dual eligibility satisfied"],
    [
      "Evidence requests",
      cases.flatMap((c) => c.requests.filter((r) => r.status === "Open")).length,
      "Open in your division",
    ],
    [
      "Monitoring findings",
      cases.flatMap((c) => c.monitor).length,
      "Recorded for review",
      "monitoring",
    ],
  );
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map(([label, value, hint, to, tab]) => (
          <Stat
            key={label}
            label={label}
            value={value}
            hint={hint}
            {...(to ? { to: `${DESK}/${to}` } : {})}
            {...(tab ? { search: { tab } } : {})}
          />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Panel
          title="Assessment register"
          description={
            internal
              ? "Every buyer institution application from the Marketplace."
              : `Buyer institutions Beldium referred to ${acting.person?.[1] ?? "your bank"}.`
          }
          bodyClassName="p-0"
        >
          <CaseTable cases={cases} internal={internal} />
        </Panel>
        <Panel title="Recent activity">
          <ActivityList events={events.slice(-5).reverse()} roster={acting.roster} />
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Registers

function CaseTable({
  cases,
  internal,
  gate,
  records,
}: {
  cases: Case[];
  internal: boolean;
  gate?: string | undefined;
  records?: "ber" | "pcr" | "mpr" | undefined;
}) {
  const headers = ["Buyer institution", "Jurisdiction"];
  if (records === "ber") headers.push("BER", "Expires");
  if (records === "pcr") headers.push("PCR", "Limits", "Available");
  if (records === "mpr") headers.push("MPR", "References");
  headers.push(gate ? "Finding status" : "Workflow status", "Case");
  const rows = cases.map((c) => {
    const findings = internal ? c.inst : c.fin;
    const row: React.ReactNode[] = [
      <div key="n">
        <p className="font-medium">{c.name}</p>
        <p className="text-xs text-muted-foreground">IBAR-{c.id}</p>
      </div>,
      c.jurisdiction,
    ];
    if (records === "ber")
      row.push(
        c.ber ? `${c.ber.id} · v${c.ber.version} · ${c.ber.status}` : "None",
        c.ber ? c.ber.expires.slice(0, 10) : "",
      );
    if (records === "pcr")
      row.push(
        c.pcr ? `${c.pcr.id} · v${c.pcr.version} · ${c.pcr.status}` : "None",
        c.pcr ? `${amount(c.pcr.aggregate)} aggregate · ${amount(c.pcr.single)} single` : "",
        c.pcr ? amount(available(c)) : "",
      );
    if (records === "mpr")
      row.push(
        c.mpr ? `${c.mpr.id} · v${c.mpr.version} · ${c.mpr.status}` : "None",
        c.mpr ? `BER v${c.mpr.ber} · PCR v${c.mpr.pcr}` : "",
      );
    row.push(
      <StatusPill
        key="s"
        status={
          gate
            ? findings[gate as keyof typeof findings]
              ? "Finding recorded"
              : "Pending review"
            : stage(c)
        }
      />,
      <Button key="o" asChild size="sm" variant="outline">
        <Link
          to="/marketplace/desk/applications/$id"
          params={{ id: c.id }}
          search={gate ? { gate } : {}}
        >
          Open
        </Link>
      </Button>,
    );
    return row;
  });
  return <DataTable headers={headers} rows={rows} empty="No cases in this view." />;
}

/** Applications, Assessments, Institutions and Monitoring registers with their sub-sections. */
export function DeskRegister({
  seat,
  section,
  tab,
}: {
  seat: Seat;
  section: Exclude<Section, "Settings">;
  tab: string;
}) {
  const p = usePractice();
  const acting = useActing(seat);
  const [query, setQuery] = React.useState("");
  if (acting.mode !== "work") return <NotDelegated acting={acting} />;
  const internal = acting.internal;
  const tabs = tabsFor(section, internal);
  const active = pickTab(tab, tabs);
  const to = `${DESK}/${section.toLowerCase()}`;
  const cases = visibleCases(p, acting);
  const rule = RULES[active];
  const q = query.trim().toLowerCase();
  const shown = (rule ? cases.filter(rule) : cases).filter(
    (c) =>
      !q ||
      [c.name, "IBAR-" + c.id, c.jurisdiction, stage(c), c.registration]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  const gates: readonly string[] = internal ? institutional : financial;
  const gate = section === "Assessments" && gates.includes(active) ? active : undefined;
  const records =
    active === "Buyer Eligibility Records"
      ? "ber"
      : active === "Purchasing Capacity Records"
        ? "pcr"
        : active === "Marketplace Participation Records"
          ? "mpr"
          : undefined;
  return (
    <div className="space-y-6">
      <TabBar to={to} tabs={tabs} active={active} />
      {active === "Financial institution register" || active === "Financial institution profile" ? (
        <BankRegister seat={seat} />
      ) : (
        <Panel
          title={active}
          description={
            gate
              ? internal
                ? "Independent specialist finding per case for this gate."
                : "Financial finding per case for this gate."
              : undefined
          }
          actions={
            <div className="w-64">
              <Label htmlFor="mkt-search" className="sr-only">
                Search case, buyer, jurisdiction or status
              </Label>
              <Input
                id="mkt-search"
                type="search"
                placeholder="Search case, buyer, jurisdiction or status"
                className="h-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          }
          bodyClassName="p-0"
        >
          <CaseTable cases={shown} internal={internal} gate={gate} records={records} />
        </Panel>
      )}
      {section === "Applications" && acting.person?.[2] === "intake" && (
        <ReceiveApplication seat={seat} />
      )}
    </div>
  );
}

function BankRegister({ seat }: { seat: Seat }) {
  const p = usePractice();
  const acting = useActing(seat);
  const list = banks.filter((b) => acting.internal || b === acting.person?.[1]);
  return (
    <Panel
      title={acting.internal ? "Financial institution register" : "Financial institution profile"}
      description="Assessment entitlement is held by Finance Compliance (FIER) and decides which banks Beldium may refer buyers to."
      bodyClassName="p-0"
    >
      <DataTable
        headers={["Financial institution", "Entitlement", "Reference", "Approval ceiling"]}
        rows={list.map((b) => {
          const e = p.access.entitlements[b];
          return [
            <span key="b" className="font-medium">
              {b}
            </span>,
            <StatusPill
              key="s"
              status={
                bankAllowed(p.access, b)
                  ? "Assessment entitlement active"
                  : "Assessment entitlement restricted"
              }
            />,
            e ? `${e.financeRef} · v${e.version} · ${e.status}` : "",
            e ? amount(Math.min(e.limit, CEILING)) : "",
          ];
        })}
      />
    </Panel>
  );
}

function ReceiveApplication({ seat }: { seat: Seat }) {
  const [values, setValues] = React.useState({
    id: "004",
    name: "Orchid Vale Industrial Ltd",
    registration: "DEMO-4004",
    jurisdiction: "Singapore",
  });
  const set = (k: keyof typeof values, v: string) => setValues((x) => ({ ...x, [k]: v }));
  return (
    <Panel
      title="Receive a practice Marketplace application"
      description="Simulates a buyer institution application arriving from the Marketplace Hub. Use fictional details and a DEMO- registration."
    >
      <form
        className="grid gap-5 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          report(receiveApplication(seat, values));
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="mkt-rx-id">Application reference</Label>
          <Input id="mkt-rx-id" value={values.id} onChange={(e) => set("id", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="mkt-rx-name">Fictional legal name</Label>
          <Input
            id="mkt-rx-name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="mkt-rx-reg">Fictional company number</Label>
          <Input
            id="mkt-rx-reg"
            value={values.registration}
            onChange={(e) => set("registration", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="mkt-rx-jur">Incorporation jurisdiction</Label>
          <Select value={values.jurisdiction} onValueChange={(v) => set("jurisdiction", v)}>
            <SelectTrigger id="mkt-rx-jur">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["Singapore", "Canada", "United Kingdom"].map((j) => (
                <SelectItem key={j} value={j}>
                  {j}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" size="sm">
            Receive application
          </Button>
        </div>
      </form>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Case view

const reasonField: DialogField = {
  kind: "textarea",
  key: "reason",
  label: "Findings or decision rationale",
};

function inDays(n: number) {
  return new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
}

type Control = {
  key: string;
  title: string;
  description?: string;
  action: string;
  label: string;
  fields: DialogField[];
  stepUp?: boolean;
  variant?: "default" | "outline" | "destructive";
  /** Turns the dialog values into model data. */
  map?: (v: Record<string, string>) => ActionData;
};

function controlsFor(
  c: Case,
  acting: Acting,
  gateTab: string | undefined,
  allowedBanks: string[],
): Control[] {
  const role = acting.person?.[2] ?? "";
  const isBank = !acting.internal;
  const gates: readonly string[] = isBank ? financial : institutional;
  const out: Control[] = [];
  const requests = c.requests.filter(
    (r) => r.division === (isBank ? "Financial" : "Institutional"),
  );
  const openRequests = requests.filter((r) => r.status === "Open").map((r) => r.id);
  const refs = c.exposure.map((r) => r.id);
  const refField: DialogField = {
    kind: "select",
    key: "ref",
    label: "Exposure reference",
    options: refs,
  };
  if (role === "intake")
    out.push({
      key: "intake",
      title: "Intake and completeness",
      action: "intake",
      label: "Save intake decision",
      fields: [
        { kind: "select", key: "outcome", label: "Outcome", options: ["Accepted", "Incomplete"] },
      ],
    });
  if (["intake", "institutional", "finance"].includes(role))
    out.push({
      key: "request",
      title: "Request evidence",
      description: "Sends a practice information request to the buyer through the Marketplace.",
      action: "request",
      label: "Send practice Marketplace request",
      variant: "outline",
      fields: [
        reasonField,
        { kind: "date", key: "deadline", label: "Response deadline", initial: inDays(7) },
      ],
    });
  if (["intake", "finance"].includes(role) && openRequests.length)
    out.push({
      key: "respond",
      title: "Record practice buyer response",
      action: "respond",
      label: "Record response",
      variant: "outline",
      fields: [
        { kind: "select", key: "ref", label: "Information request", options: openRequests },
        reasonField,
      ],
    });
  if (["institutional", "corporate", "finance", "credit-analysis"].includes(role))
    out.push({
      key: "finding",
      title: "Record specialist finding",
      action: isBank ? "financial-finding" : "institutional-finding",
      label: "Save finding",
      fields: [
        {
          kind: "select",
          key: "gate",
          label: "Assessment gate",
          options:
            role === "corporate"
              ? ["Corporate identity"]
              : role === "credit-analysis"
                ? ["Credit assessment"]
                : gateTab && gates.includes(gateTab)
                  ? [gateTab]
                  : [...gates],
        },
        reasonField,
      ],
    });
  if (role === "ber")
    out.push({
      key: "ber",
      title: "Institutional decision",
      description:
        "Issues or declines the Buyer Eligibility Record (BER). Needs independent specialist findings on all nine gates.",
      action: "institutional-decision",
      label: "Issue decision",
      stepUp: true,
      fields: [
        { kind: "select", key: "outcome", label: "Decision", options: ["Approved", "Declined"] },
        reasonField,
      ],
    });
  if (role === "operations") {
    out.push(
      {
        key: "assign",
        title: "Financial institution assignment",
        description: "Refers the buyer (PCAR) to a bank with active assessment entitlement.",
        action: "assign",
        label: "Assign assessment",
        fields: [
          {
            kind: "select",
            key: "bank",
            label: "Assessing institution",
            options: allowedBanks,
          },
        ],
      },
      {
        key: "activate",
        title: "Commercial activation",
        description:
          "Activates the Marketplace Participation Record (MPR) against the current BER and PCR versions.",
        action: "activate",
        label: "Activate participation",
        stepUp: true,
        fields: [],
      },
      {
        key: "reserve",
        title: "RFQ validation and reservation",
        description:
          "Checks dual eligibility, the SMM benchmark, representation and both limits, then reserves capacity (PCRR) for 24 hours.",
        action: "reserve",
        label: "Validate and reserve",
        fields: [
          {
            kind: "number",
            key: "amount",
            label: "All-in USD exposure, including buyer-borne costs",
            initial: "2200000",
          },
          {
            kind: "select",
            key: "benchmark",
            label: "Simulated central SMM applicability",
            options: ["Applicable", "Unavailable"],
          },
          {
            kind: "select",
            key: "authority",
            label: "Representative authority",
            options: ["Confirmed", "Unconfirmed"],
          },
        ],
      },
    );
    for (const [action, label] of [
      ["release", "Release reservation"],
      ["commit", "Commit reservation"],
      ["settle", "Record practice settlement"],
      ["commence", "Check operational commencement"],
    ] as const)
      out.push({
        key: action,
        title: label,
        action,
        label,
        variant: "outline",
        fields: action === "commence" ? [refField] : [refField, reasonField],
      });
  }
  if (role === "finance") {
    if (!c.accepted)
      out.push(
        {
          key: "accept",
          title: "Accept assignment",
          action: "accept",
          label: "Accept assignment",
          fields: [],
        },
        {
          key: "decline",
          title: "Decline assignment",
          description: "Returns the referral to Beldium for reassignment.",
          action: "decline-assignment",
          label: "Decline assignment",
          variant: "destructive",
          fields: [reasonField],
        },
      );
    out.push({
      key: "recommend",
      title: "Purchasing capacity recommendation",
      description:
        "Needs all seven financial findings. Funding source IDs must be unique and not used by another active PCR.",
      action: "recommend",
      label: "Submit recommendation",
      fields: [
        {
          kind: "text",
          key: "sources",
          label: "Unique funding source IDs, comma separated",
          initial: "DEMO-FACILITY-B",
        },
        reasonField,
      ],
    });
  }
  if (role === "pcr") {
    out.push(
      {
        key: "pcr",
        title: "Independent financial decision",
        description: "Issues the Purchasing Capacity Record (PCR).",
        action: "financial-decision",
        label: "Issue purchasing capacity decision",
        stepUp: true,
        fields: [
          { kind: "select", key: "outcome", label: "Decision", options: ["Approved", "Declined"] },
          {
            kind: "number",
            key: "single",
            label: "Single transaction limit (USD)",
            initial: "2000000",
          },
          {
            kind: "number",
            key: "aggregate",
            label: "Aggregate purchasing limit (USD)",
            initial: "5000000",
          },
          reasonField,
        ],
      },
      {
        key: "readiness",
        title: "Transaction financial readiness",
        description:
          "Records the Transaction Financial Readiness Record (TFRR) for a committed exposure.",
        action: "readiness",
        label: "Record readiness",
        stepUp: true,
        fields: [
          refField,
          {
            kind: "select",
            key: "outcome",
            label: "Simulated payment conditions",
            options: ["Outstanding", "Confirmed"],
          },
          reasonField,
        ],
      },
    );
  }
  if (["ber", "pcr"].includes(role))
    out.push(
      {
        key: "monitor",
        title: "Monitoring finding",
        description: role === "ber" ? "Records a BCMR for review." : "Records an FMR for review.",
        action: "monitor",
        label: "Record finding",
        variant: "outline",
        fields: [reasonField],
      },
      {
        key: "suspend",
        title: "Suspend eligibility",
        description:
          role === "ber"
            ? "Suspends the BER and the participation record."
            : "Suspends the PCR and the participation record.",
        action: "suspend",
        label: "Suspend eligibility",
        stepUp: true,
        variant: "destructive",
        fields: [reasonField],
      },
    );
  if (["finance", "institutional"].includes(role))
    out.push({
      key: "reassess",
      title: "Reassessment",
      description:
        role === "finance"
          ? "Clears the financial findings and the recommendation."
          : "Clears the institutional findings and returns the case to assessment.",
      action: "reassess",
      label: "Open reassessment",
      variant: "outline",
      fields: [reasonField],
    });
  if (role === "appeal")
    out.push({
      key: "appeal",
      title: "Independent institutional appeal",
      action: "appeal",
      label: "Record appeal review",
      fields: [reasonField],
    });
  return out;
}

function toData(values: Record<string, string>, stepUp: boolean): ActionData {
  const data: ActionData = { stepUp };
  for (const [k, v] of Object.entries(values)) (data as Record<string, unknown>)[k] = v;
  return data;
}

function EvidenceSheet({
  c,
  gate,
  index,
  internal,
  roster,
  onClose,
}: {
  c: Case;
  gate: string | null;
  index: number;
  internal: boolean;
  roster: Acting["roster"];
  onClose: () => void;
}) {
  const findings: Partial<Record<string, Finding>> = internal ? c.inst : c.fin;
  const f = gate ? findings[gate] : undefined;
  return (
    <Sheet open={gate !== null} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{gate}</SheetTitle>
          <SheetDescription>
            Evidence reference DOC-{c.id}-{index + 1} · Version 1
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-4 text-sm">
          <Definitions
            items={[
              ["Provenance", "Fictional applicant evidence"],
              ["Verification method", "Simulated manual review"],
              [
                "Finding status",
                <StatusPill key="s" status={f ? "Finding recorded" : "Pending"} />,
              ],
              ["Recorded by", f ? (roster[f.actor]?.[0] ?? f.actor) : ""],
            ]}
          />
          <Notice>{f?.finding ?? "Independent finding pending."}</Notice>
          <p className="text-xs text-muted-foreground">
            Practice data. No document is stored or transferred; the live service keeps evidence in
            private storage with short-lived access.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function DeskCase({ seat, id, gate }: { seat: Seat; id: string; gate?: string }) {
  const p = usePractice();
  const acting = useActing(seat);
  const [drawer, setDrawer] = React.useState<{ gate: string; index: number } | null>(null);
  if (acting.mode !== "work") return <NotDelegated acting={acting} />;
  const c = visibleCases(p, acting).find((x) => x.id === id);
  const back = (
    <Button asChild size="sm" variant="ghost" className="gap-2">
      <Link to="/marketplace/desk/applications">
        <ArrowLeft className="size-4" />
        Back to register
      </Link>
    </Button>
  );
  if (!c)
    return (
      <div className="space-y-4">
        {back}
        <Panel title="Case not available">
          <p className="text-sm text-muted-foreground">
            IBAR-{id} is outside the assessment authority of the person you are working as, or it
            does not exist in these practice records.
          </p>
        </Panel>
      </div>
    );
  const internal = acting.internal;
  const gates: readonly string[] = internal ? institutional : financial;
  const findings = internal ? c.inst : c.fin;
  const shownGates = gates
    .map((g, i) => ({ g, i }))
    .filter(({ g }) => !gate || !gates.includes(gate) || g === gate);
  const controls = controlsFor(
    c,
    acting,
    gate,
    banks.filter((b) => bankAllowed(p.access, b)),
  );
  const allowed = new Set(
    Object.entries(AUTHORITY)
      .filter(([, roles]) => roles.includes(acting.person?.[2] ?? ""))
      .map(([a]) => a),
  );
  const pcrCeiling = approvalLimit(p.access, acting.context);
  const requests = c.requests;
  const events = visibleEvents(p, acting).filter((x) => x.case === c.id);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {back}
        <StatusPill status={stage(c)} />
      </div>
      <div>
        <h2 className="font-display text-xl font-semibold">{c.name}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          IBAR-{c.id} · BCAD-{c.id} · {c.registration} · {c.jurisdiction}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Institutional eligibility"
          value={c.ber?.status ?? "Pending"}
          hint={c.ber ? `${c.ber.id} · v${c.ber.version}` : "Independent Beldium decision"}
        />
        <Stat
          label="Purchasing capacity"
          value={c.pcr?.status ?? "Pending"}
          hint={c.pcr ? `${c.pcr.id} · v${c.pcr.version}` : "Independent financial decision"}
        />
        <Stat
          label="Participation"
          value={stage(c)}
          hint={c.mpr ? `${c.mpr.id} · v${c.mpr.version}` : "Dual eligibility required"}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Application and assessment"
          description={`${c.mineral} · ${c.origin} to ${c.jurisdiction} · ${c.quantity.toLocaleString("en-US")} t annually · ${amount(c.requested)} requested capacity`}
        >
          <ul className="divide-y divide-border">
            {shownGates.map(({ g, i }) => (
              <li key={g} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <span className="text-sm font-medium">{g}</span>
                <span className="flex items-center gap-2">
                  <StatusPill
                    status={findings[g as keyof typeof findings] ? "Finding recorded" : "Pending"}
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDrawer({ gate: g, index: i })}
                  >
                    Evidence
                  </Button>
                </span>
              </li>
            ))}
          </ul>
          {internal && (
            <p className="mt-4 text-xs text-muted-foreground">
              Financial findings and financial evidence requests stay with the assessing bank and
              are not shown to Beldium personnel.
            </p>
          )}
          {!internal && (
            <p className="mt-4 text-xs text-muted-foreground">
              Institutional findings stay with Beldium. You see the decision summary only.
            </p>
          )}
        </Panel>

        <Panel
          title="Workflow actions"
          description={
            controls.length
              ? `${acting.person?.[0]} · ${PERMISSION_LABELS[acting.person?.[2] ?? ""] ?? ""}`
              : undefined
          }
        >
          {controls.length === 0 ? (
            <p className="text-sm text-muted-foreground">Read-only assessment access.</p>
          ) : (
            <ul className="divide-y divide-border">
              {controls
                .filter((k) => allowed.has(k.action))
                .map((k) => (
                  <li
                    key={k.key}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{k.title}</p>
                      {k.key === "pcr" ? (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Issues the Purchasing Capacity Record (PCR). Your delegated aggregate
                          ceiling: {amount(pcrCeiling)}.
                        </p>
                      ) : (
                        k.description && (
                          <p className="mt-0.5 text-xs text-muted-foreground">{k.description}</p>
                        )
                      )}
                    </div>
                    <ActionDialog
                      trigger={k.label}
                      title={k.title}
                      {...(k.description ? { description: k.description } : {})}
                      fields={k.fields}
                      submitLabel={k.label}
                      variant={k.variant ?? "default"}
                      stepUp={Boolean(k.stepUp)}
                      disabled={k.fields.some((f) => f.kind === "select" && !f.options.length)}
                      onSubmit={(values, _multi, stepUp) =>
                        deskAction(seat, c.id, k.action, toData(values, stepUp))
                      }
                    />
                  </li>
                ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Evidence requests">
          {requests.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No information requests in your division.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {requests.map((r) => (
                <li key={r.id} className="space-y-1 py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium">{r.reason}</p>
                    <StatusPill status={r.status} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Due {r.deadline}
                    {r.response ? ` · ${r.response}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Purchasing exposure">
          {c.pcr ? (
            <div className="space-y-4">
              <Definitions
                items={[
                  ["Aggregate", amount(c.pcr.aggregate)],
                  ["Single transaction", amount(c.pcr.single)],
                  ["Available", amount(available(c))],
                  ["Expires", c.pcr.expires.slice(0, 10)],
                  ["Assessing bank", c.pcr.bank],
                  ["Funding sources", c.pcr.sources.join(", ")],
                ]}
              />
              <DataTable
                headers={["Exposure (PCRR)", "Amount", "Status"]}
                rows={c.exposure.map((r) => [
                  <span key="i" className="text-xs">
                    {r.id}
                  </span>,
                  amount(r.amount),
                  <StatusPill key="s" status={r.status} />,
                ])}
                empty="No exposure recorded."
              />
              <p className="flex items-center gap-2 text-sm">
                Transaction readiness <StatusPill status={c.ready?.status ?? "Pending"} />
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Independent purchasing capacity decision pending.
            </p>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Monitoring and appeals">
          {c.monitor.length + c.appeals.length === 0 ? (
            <p className="text-sm text-muted-foreground">No findings in your division.</p>
          ) : (
            <ul className="divide-y divide-border">
              {[...c.monitor, ...c.appeals].map((m) => (
                <li
                  key={m.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm">{m.reason}</p>
                    <p className="text-xs text-muted-foreground">{m.id.slice(0, 13)}</p>
                  </div>
                  <StatusPill status={m.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Case activity">
          <ActivityList events={events.slice(-8).reverse()} roster={acting.roster} />
        </Panel>
      </div>

      <EvidenceSheet
        c={c}
        gate={drawer?.gate ?? null}
        index={drawer?.index ?? 0}
        internal={internal}
        roster={acting.roster}
        onClose={() => setDrawer(null)}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Settings

const INTERFACES = [
  ["Shared Identity", "GET", "/v1/me/entitlements"],
  ["Marketplace", "POST", "/v1/buyer-applications"],
  ["Marketplace Compliance", "GET", "/v1/buyers/{buyerId}/eligibility"],
  ["Finance Compliance", "GET", "/v1/financial-institutions/{institutionId}/eligibility"],
  ["Finance Hub", "PUT", "/v1/financial-assessments/{assessmentId}/decision"],
  ["Procurement Engine", "POST", "/v1/exposure/reservations"],
  ["Transaction Execution", "GET", "/v1/transactions/{transactionId}/financial-readiness"],
  ["Marketplace Operations", "GET", "/v1/buyers/{buyerId}/operational-summary"],
  ["Market Intelligence", "GET", "/v1/market-intelligence/aggregates"],
] as const;

export function DeskSettings({ seat, tab }: { seat: Seat; tab: string }) {
  const p = usePractice();
  const acting = useActing(seat);
  if (acting.mode !== "work") return <NotDelegated acting={acting} />;
  const internal = acting.internal;
  const tabs = tabsFor("Settings", internal);
  const active = pickTab(tab, tabs);
  const person = acting.person!;
  const events = visibleEvents(p, acting);
  const ent = p.access.entitlements[person[1]];
  let body: React.ReactNode;
  if (active === "Audit records")
    body = (
      <Panel title="Audit records" description="Practice events on the cases you may see.">
        <ActivityList events={events.slice().reverse()} roster={acting.roster} />
      </Panel>
    );
  else if (active === "Integration settings")
    body = (
      <div className="space-y-6">
        <Panel
          title="Ecosystem contracts"
          description="Proposed production interfaces (contracts.json). Nothing here is connected; events stay in a practice outbox in this browser."
          bodyClassName="p-0"
        >
          <DataTable
            headers={["Service", "Method", "Route"]}
            rows={INTERFACES.map(([s, m, r]) => [
              s,
              m,
              <code key="r" className="text-xs">
                {r}
              </code>,
            ])}
          />
        </Panel>
        <Panel
          title="Event envelope"
          description="eventId, type, source, recordId, recordVersion, schemaVersion, timestamp, correlationId, idempotencyKey. At least once delivery with idempotent consumers, ordered record versions and reconciliation."
        >
          <ActivityList events={events.slice(-10).reverse()} roster={acting.roster} />
        </Panel>
      </div>
    );
  else if (active === "Security")
    body = (
      <Panel title="Session security">
        <p className="text-sm text-muted-foreground">
          Your Beldium sign-in decides this seat. Privileged actions (institutional and financial
          decisions, activation, readiness and suspension) ask for a simulated step-up here; the
          live service will ask the shared identity provider to confirm your identity again.
        </p>
      </Panel>
    );
  else if (active === "Jurisdictional requirements" || active === "Evidence requirements")
    body = (
      <Panel title={active}>
        <p className="text-sm text-muted-foreground">
          Illustrative baseline for lithium concentrate sourced from Nigeria. Review legal entity
          evidence, authority, ownership, trade requirements and commercial purpose for each
          destination. Production jurisdiction rules require approved configuration.
        </p>
      </Panel>
    );
  else if (active === "Assessment methodologies")
    body = (
      <Panel title={active}>
        <p className="text-sm text-muted-foreground">
          DEMO-CAPACITY-v1 · Independent banking, financial statements, working capital, credit,
          trade finance, treasury and risk review.
        </p>
      </Panel>
    );
  else if (active === "Institutional profile")
    body = (
      <Panel title="Institutional profile">
        <Definitions
          items={[
            ["Institution", person[1]],
            ["Assessment entitlement", ent ? `${ent.financeRef} · ${ent.status}` : ""],
            ["Expires", ent?.expires.slice(0, 10) ?? ""],
            ["Entitlement ceiling", ent ? amount(ent.limit) : ""],
            ["Currencies", ent?.currencies.join(", ") ?? ""],
          ]}
        />
      </Panel>
    );
  else if (active === "Delegated authority")
    body = (
      <Panel title="Delegated authority">
        <Definitions
          items={[
            ["Appointment", `${person[0]} · ${person[1]}`],
            ["Authority", PERMISSION_LABELS[person[2]] ?? person[2]],
            ["Context", acting.key],
            [
              "Final approval ceiling",
              person[2] === "pcr" ? amount(approvalLimit(p.access, acting.context)) : "None",
            ],
            ["Appointment expires", acting.context?.expires.slice(0, 10) ?? ""],
          ]}
        />
      </Panel>
    );
  else
    body = (
      <Panel title="Personal profile">
        <Definitions
          items={[
            ["Practice person", person[0]],
            ["Organisation", person[1]],
            ["Membership", acting.context?.membership ?? ""],
            ["Appointment", acting.context?.appointment ?? ""],
            ["Status", "Active practice membership"],
          ]}
        />
      </Panel>
    );
  return (
    <div className="space-y-6">
      <TabBar to={`${DESK}/settings`} tabs={tabs} active={active} />
      {body}
      <Panel
        title="Practice data"
        description="Puts every practice case, bank and professional record back to the starting point (Aster Vale, North Fen, Juniper Ridge)."
      >
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            resetPractice();
            report({ ok: true, message: "Practice data reset." });
          }}
        >
          Reset practice data
        </Button>
      </Panel>
    </div>
  );
}
