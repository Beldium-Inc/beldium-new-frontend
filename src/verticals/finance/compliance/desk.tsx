import { SITES } from "@/lib/deployment/map";
import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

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
import { CATALOG_CLASSES, requirements } from "@/shared/sectors/finance/evidence";
import {
  DataTable,
  Facts,
  Notice,
  Panel,
  Pill,
  PracticeBanner,
  Progress,
  Row,
  StatGrid,
  StatTile,
  TabBar,
  downloadText,
  refuse,
  toCsv,
  today,
  useFormDialog,
} from "@/shared/sectors/finance/kit";
import {
  CATS,
  DECISIONS,
  EVIDENCE_OUTCOMES,
  INTAKE_CLASSES,
  MONITOR_EVENTS,
  OWNERS,
  REGULATORS,
  RISKS,
  ROLES,
  WEIGHT_NAMES,
  can,
  capacity,
  coverage,
  gate,
  makeCase,
  reviews,
  verified,
  type Case,
  type CaseEvidence,
  type Permission,
  type ReviewerRole,
} from "./domain";
import { changeDesk, resetDesk, useDesk, type DeskDb } from "./store";

// The Finance Compliance desk (app-brand-v7.js): overview, registers, a case
// with seven tabs, monitoring and settings. Regulators get the same screens
// read only. The seat decides the paths: /finance/partner or /finance/regulator.

export type Seat = "partner" | "regulator";

const base = (seat: Seat) => (seat === "partner" ? "/finance/partner" : "/finance/regulator");

function allowed(db: DeskDb, seat: Seat, a: Permission) {
  if (seat === "regulator" || db.role === "Compliance Auditor") return false;
  if (!can(db.role, a)) return false;
  if (a === "decision")
    return ["Head of Finance Compliance", "Senior Compliance Approver"].includes(db.role);
  if (a === "settings") return db.role === "Head of Finance Compliance";
  return true;
}

/** Only the cases this role is appointed to (the external specialist has one). */
function visible(db: DeskDb) {
  return db.role === "Authorised External Specialist"
    ? db.cases.filter((c) => c.id === "BCC-2606")
    : db.cases;
}

export function ReviewerSwitch({ seat }: { seat: Seat }) {
  const db = useDesk();
  if (seat === "regulator") return null;
  return (
    <div className="hidden items-center gap-2 md:flex">
      <Label htmlFor="desk-role" className="text-xs text-muted-foreground">
        Acting as
      </Label>
      <Select
        value={db.role}
        onValueChange={(r) => changeDesk((d) => void (d.role = r as ReviewerRole))}
      >
        <SelectTrigger id="desk-role" className="h-11 w-64 rounded-xl text-left">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ROLES.map((r) => (
            <SelectItem key={r} value={r}>
              {r}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function DeskBanner({ seat }: { seat: Seat }) {
  return (
    <PracticeBanner>
      {seat === "regulator"
        ? "These sample cases show what the finance register will hold. You see them read only. Records stay in this browser until the finance service is live."
        : `These are sample cases. Use "Acting as" to try each reviewer role and its limits. Records stay in this browser on this site until the finance service is live, so applications made on ${SITES.finance.host} do not appear here yet.`}
    </PracticeBanner>
  );
}

function exportRegister(cs: Case[]) {
  downloadText(
    "beldium-finance-compliance-register.csv",
    toCsv([
      ["caseId", "name", "classification", "jurisdiction", "status", "risk"],
      ...cs.map((c) => [c.id, c.name, c.classification, c.jurisdiction, c.status, c.risk]),
    ]),
    "text/csv",
  );
  toast.success("Register exported");
}

function CaseTable({ seat, cases }: { seat: Seat; cases: Case[] }) {
  const navigate = useNavigate();
  const open = (c: Case) =>
    navigate({
      to: seat === "partner" ? "/finance/partner/cases/$id" : "/finance/regulator/cases/$id",
      params: { id: c.id },
    });
  return (
    <DataTable
      heads={[
        "Institution / case",
        "Classification",
        "Jurisdiction",
        "Status",
        "Evidence",
        "Risk",
        "",
      ]}
      rows={cases.map((c) => [
        <div key="a">
          <p className="font-medium">{c.name}</p>
          <p className="text-xs text-muted-foreground">
            {c.id} · {c.applicationId}
          </p>
        </div>,
        c.classification,
        c.jurisdiction,
        <Pill key="s">{c.status}</Pill>,
        <div key="e" className="w-28 space-y-1">
          <p className="text-xs">{coverage(c)}% verified</p>
          <Progress value={coverage(c)} />
        </div>,
        <Pill key="r">{c.risk}</Pill>,
        <Button key="o" size="sm" variant="outline" onClick={() => open(c)}>
          Open
        </Button>,
      ])}
      empty="No cases match."
    />
  );
}

export function DeskOverview({ seat }: { seat: Seat }) {
  const db = useDesk();
  const navigate = useNavigate();
  const cs = visible(db);
  const count = (s: string) => cs.filter((c) => c.status === s).length;
  const go = (filter: string) =>
    navigate({
      to: `${base(seat)}/applications` as "/finance/partner/applications",
      search: { filter },
    });
  const role = db.role;
  const ri = ROLES.indexOf(role);
  const tasks = cs.filter((c) =>
    role === "Senior Compliance Approver"
      ? c.assessments.every((a) => a.status === "Complete")
      : role === "Compliance Monitoring Officer"
        ? c.monitor.length > 0
        : ri >= 2 && ri <= 9
          ? c.assessments.some((a, i) => OWNERS[i]?.includes(ri) && a.status !== "Complete")
          : c.status !== "Fully verified",
  );
  return (
    <div className="space-y-6">
      <DeskBanner seat={seat} />
      <StatGrid>
        <StatTile
          label="Registered institutions"
          value={cs.length}
          hint="View records"
          onClick={() => go("All")}
        />
        <StatTile
          label="Awaiting review"
          value={count("Submitted") + count("Under preliminary review")}
          hint="View records"
          onClick={() => go("Awaiting")}
        />
        <StatTile
          label="Under assessment"
          value={count("Under detailed assessment")}
          hint="View records"
          onClick={() => go("Under detailed assessment")}
        />
        <StatTile
          label="Fully verified"
          value={count("Fully verified")}
          hint="View records"
          onClick={() => go("Fully verified")}
        />
        <StatTile
          label="Conditional approvals"
          value={count("Conditionally approved")}
          hint="View records"
          onClick={() => go("Conditionally approved")}
        />
        <StatTile
          label="High risk"
          value={cs.filter((c) => c.risk === "High").length}
          hint="View records"
          onClick={() => go("High")}
        />
        <StatTile
          label="Open conditions"
          value={cs.reduce(
            (a, c) => a + c.conditions.filter((x) => x.status !== "Resolved").length,
            0,
          )}
          hint="View records"
          onClick={() => go("Conditions")}
        />
        <StatTile
          label="Monitoring alerts"
          value={cs.reduce((a, c) => a + c.monitor.filter((x) => x.status === "Open").length, 0)}
          hint="View monitoring"
          onClick={() =>
            navigate({ to: `${base(seat)}/monitoring` as "/finance/partner/monitoring" })
          }
        />
      </StatGrid>
      <div className="grid gap-6 lg:grid-cols-2">
        {seat === "partner" ? (
          <Panel title="Your action centre" description={`${role} · cases that need you`}>
            {tasks.slice(0, 6).map((c) => (
              <Row key={c.id} title={c.name} sub={c.classification}>
                <Pill>{c.status}</Pill>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    navigate({ to: "/finance/partner/cases/$id", params: { id: c.id } })
                  }
                >
                  Review
                </Button>
              </Row>
            ))}
            {!tasks.length ? (
              <p className="text-sm text-muted-foreground">Nothing waiting for your role.</p>
            ) : null}
          </Panel>
        ) : null}
        <Panel title="Institution risk distribution">
          <div className="space-y-3">
            {RISKS.map((r) => {
              const n = cs.filter((c) => c.risk === r).length;
              return (
                <div key={r} className="grid grid-cols-[150px_1fr_24px] items-center gap-3 text-sm">
                  <span>{r}</span>
                  <Progress value={(100 * n) / Math.max(1, cs.length)} />
                  <span className="text-right font-semibold">{n}</span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
      <Panel
        title="Recent applications"
        flush
        actions={
          <Button asChild size="sm" variant="outline">
            <Link
              to={`${base(seat)}/applications` as "/finance/partner/applications"}
              search={{ filter: "All" }}
            >
              View all
            </Link>
          </Button>
        }
      >
        <CaseTable seat={seat} cases={cs.slice(0, 5)} />
      </Panel>
    </div>
  );
}

const FILTERS = [
  "All",
  "Awaiting",
  "Submitted",
  "Under preliminary review",
  "Under detailed assessment",
  "Additional information required",
  "Conditionally approved",
  "Fully verified",
  "Restricted",
  "Suspended",
  "Rejected",
  "High",
  "Conditions",
];

export function CaseRegister({ seat, page, filter }: { seat: Seat; page: string; filter: string }) {
  const db = useDesk();
  const navigate = useNavigate();
  const dialog = useFormDialog();
  const [query, setQuery] = React.useState("");
  const cs = visible(db).filter(
    (c) =>
      [c.name, c.classification, c.id, c.jurisdiction]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (filter === "All" ||
        c.status === filter ||
        c.risk === filter ||
        (filter === "Awaiting" && ["Submitted", "Under preliminary review"].includes(c.status)) ||
        (filter === "Conditions" && c.conditions.some((x) => x.status !== "Resolved"))),
  );
  const intake = () => {
    if (!allowed(db, seat, "intake"))
      return refuse("Only the Head of Finance Compliance or intake officers receive applications");
    dialog.open({
      title: "Receive an institution application",
      description: `In the live service, applications from ${SITES.finance.host} arrive here by themselves.`,
      fields: [
        { name: "name", label: "Institution or professional name", wide: true },
        {
          name: "applicationId",
          label: "Originating application ID",
          value: `BFH-APP-${Date.now()}`,
        },
        {
          name: "institutionId",
          label: "Institution or subject ID",
          value: `BFH-INST-${Date.now()}`,
        },
        {
          name: "classification",
          label: "Classification",
          type: "select",
          options: INTAKE_CLASSES,
          wide: true,
        },
        { name: "jurisdiction", label: "Jurisdiction", value: "Nigeria" },
        { name: "mandate", label: "Proposed mandate", value: "Inventory finance" },
      ],
      submitLabel: "Create case",
      done: "Compliance case created",
      onSubmit: (v) => {
        if (db.cases.some((c) => c.applicationId === v.applicationId))
          return "That application ID already has a case";
        const [kind, classification] = v.classification.split(" | ") as [
          "Institution" | "Professional",
          string,
        ];
        const id = `BCC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        const n = makeCase({ ...v, kind, classification, id });
        return changeDesk((d) => void d.cases.unshift(n), {
          action: "Application received",
          detail: n.applicationId,
          caseId: id,
          event: "Independent compliance case created",
        });
      },
    });
  };
  const setFilter = (f: string) =>
    navigate({
      to: `${base(seat)}/${page.toLowerCase()}` as "/finance/partner/applications",
      search: { filter: f },
    });
  return (
    <div className="space-y-6">
      <DeskBanner seat={seat} />
      <Panel
        title={`${cs.length} records`}
        flush
        actions={
          <>
            <Button size="sm" variant="outline" onClick={() => exportRegister(cs)}>
              Export CSV
            </Button>
            {seat === "partner" && page === "Applications" ? (
              <Button size="sm" onClick={intake}>
                Receive application
              </Button>
            ) : null}
          </>
        }
      >
        <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row">
          <Input
            type="search"
            aria-label="Search cases"
            placeholder="Search institution, classification, jurisdiction or case"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="sm:max-w-md"
          />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger aria-label="Filter" className="sm:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FILTERS.map((x) => (
                <SelectItem key={x} value={x}>
                  {x}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <CaseTable seat={seat} cases={cs} />
      </Panel>
      {dialog.element}
    </div>
  );
}

export const CASE_TABS = [
  "Summary",
  "Evidence",
  "Assessments",
  "Requests and conditions",
  "Eligibility",
  "Monitoring",
  "Audit",
] as const;
export type CaseTab = (typeof CASE_TABS)[number];

export function CasePage({ seat, id, tab }: { seat: Seat; id: string; tab: CaseTab }) {
  const db = useDesk();
  const navigate = useNavigate();
  const dialog = useFormDialog();
  const c = visible(db).find((x) => x.id === id);
  if (!c)
    return (
      <div className="space-y-4">
        <Notice tone="warning">This case is outside your appointment, or it does not exist.</Notice>
        <Button asChild variant="outline">
          <Link
            to={`${base(seat)}/applications` as "/finance/partner/applications"}
            search={{ filter: "All" }}
          >
            Back to applications
          </Link>
        </Button>
      </div>
    );
  const role = db.role;
  const ok = (a: Permission) => allowed(db, seat, a);
  const conflicted = c.conflict.includes(role);
  const setTab = (t: CaseTab) =>
    navigate({
      to: seat === "partner" ? "/finance/partner/cases/$id" : "/finance/regulator/cases/$id",
      params: { id },
      search: { tab: t },
    });
  const edit = (action: string, detail: string, fn: (x: Case) => string | void, event?: string) =>
    changeDesk(
      (d) => {
        const x = d.cases.find((y) => y.id === id);
        if (!x) return "Case not found";
        return fn(x);
      },
      { action, detail, caseId: id, ...(event ? { event } : {}) },
    );

  const assign = () =>
    dialog.open({
      title: "Preliminary review and assignment",
      fields: [
        {
          name: "assigned",
          label: "Assigned officer",
          type: "select",
          options: ROLES.slice(1, 10),
          value: ROLES[1],
        },
        { name: "deadline", label: "Review deadline", type: "date", value: c.deadline },
        { name: "reason", label: "Finding", type: "textarea" },
      ],
      submitLabel: "Accept for assessment",
      done: "Case accepted and assigned",
      onSubmit: (v) =>
        edit("Case accepted and assigned", v.reason, (x) => {
          x.assigned = v.assigned;
          x.deadline = v.deadline;
          x.status = "Under detailed assessment";
        }),
    });

  const returnCase = () =>
    dialog.open({
      title: "Return for correction",
      fields: [{ name: "reason", label: "Reason", type: "textarea" }],
      submitLabel: "Return application",
      done: "Application returned",
      onSubmit: (v) =>
        edit(
          "Returned application",
          v.reason,
          (x) => void (x.status = "Additional information required"),
          v.reason,
        ),
    });

  const recuse = () =>
    dialog.open({
      title: "Declare a conflict and step aside",
      fields: [{ name: "reason", label: "Conflict or recusal reason", type: "textarea" }],
      submitLabel: "Step aside",
      done: "You have stepped aside from this case",
      onSubmit: (v) => edit("Recusal", v.reason, (x) => void x.conflict.push(role)),
    });

  const inspect = (e: CaseEvidence) =>
    dialog.open({
      title: e.name,
      description: e.description,
      body: (
        <div className="space-y-4">
          <Facts
            items={{
              "Requirement ID": e.requirementId,
              Issuer: e.issuer,
              Expiry: e.expiry,
              "Review discipline": e.review,
              Status: <Pill>{e.status}</Pill>,
              Version: e.version,
              File: e.status === "Missing" ? "No file submitted" : e.fileName,
              "Reviewer comments": e.comments ?? "",
            }}
          />
          {e.history.length ? (
            <div>
              <p className="text-sm font-semibold">Earlier versions</p>
              {e.history.map((h) => (
                <p key={h.version} className="text-xs text-muted-foreground">
                  v{h.version} · {h.status} · {h.fileName}
                </p>
              ))}
            </div>
          ) : null}
          <Notice>Practice record: no file is stored, so there is nothing to open yet.</Notice>
        </div>
      ),
      fields:
        reviews(role, e) && !conflicted && seat === "partner" && role !== "Compliance Auditor"
          ? [
              {
                name: "status",
                label: "Your outcome",
                type: "select",
                options: EVIDENCE_OUTCOMES,
                value: e.status === "Missing" ? "Under review" : e.status,
              },
              { name: "comments", label: "Rationale or source checked", type: "textarea" },
            ]
          : undefined,
      submitLabel: "Record review",
      done: "Evidence review recorded",
      onSubmit:
        reviews(role, e) && !conflicted && seat === "partner" && role !== "Compliance Auditor"
          ? (v) => {
              if (v.status === "Verified" && (e.status === "Missing" || e.expiry < today()))
                return "Missing or expired evidence can't be verified";
              return edit(
                "Evidence review",
                `${e.requirementId} · ${v.status} · ${v.comments}`,
                (x) => {
                  const y = x.evidence.find((q) => q.id === e.id);
                  if (y)
                    Object.assign(y, { status: v.status, comments: v.comments, reviewer: role });
                },
              );
            }
          : undefined,
    });

  const replace = (e: CaseEvidence) => {
    if (!ok("replace"))
      return refuse("Only the Head or intake officers enter a replacement for the applicant");
    dialog.open({
      title: `Replacement for ${e.name}`,
      fields: [
        { name: "name", label: "Replacement file name", value: "replacement.pdf" },
        { name: "issuer", label: "Issuer", value: e.issuer },
        { name: "expiry", label: "Expiry", type: "date", value: e.expiry },
      ],
      submitLabel: "Submit replacement",
      done: "Replacement recorded for review",
      onSubmit: (v) =>
        edit("Replacement evidence submitted", e.requirementId, (x) => {
          const y = x.evidence.find((q) => q.id === e.id);
          if (!y) return;
          y.history.push({ version: y.version, status: y.status, fileName: y.fileName });
          Object.assign(y, {
            version: y.version + 1,
            status: "Submitted",
            fileName: v.name,
            issuer: v.issuer,
            expiry: v.expiry,
            comments: "",
          });
        }),
    });
  };

  const assess = (i: number) => {
    const a = c.assessments[i];
    if (!a || seat !== "partner" || !OWNERS[i]?.includes(ROLES.indexOf(role)) || conflicted)
      return refuse("This category is assigned to another reviewer role");
    dialog.open({
      title: CATS[i] ?? a.name,
      fields: [
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["Pending", "Complete"],
          value: a.status,
        },
        {
          name: "finding",
          label: "Finding and recommendation, from the evidence",
          type: "textarea",
          value: a.finding,
        },
        { name: "score", label: "Score (0 to 100)", type: "number", value: a.score },
        { name: "risk", label: "Case risk", type: "select", options: RISKS, value: c.risk },
      ],
      submitLabel: "Record finding",
      done: "Assessment recorded",
      onSubmit: (v) => {
        if (+v.score < 0 || +v.score > 100) return "The score must be between 0 and 100";
        return edit("Assessment finding", `${CATS[i]} · ${v.finding}`, (x) => {
          Object.assign(x.assessments[i] ?? {}, {
            status: v.status,
            finding: v.finding,
            score: +v.score,
            reviewer: role,
          });
          x.risk = v.risk;
        });
      },
    });
  };

  const financeCalc = () => {
    if (!ok("finance"))
      return refuse("The financial due diligence analyst runs the capacity calculator");
    dialog.open({
      title: "Financial capacity (millions)",
      fields: (["assets", "liabilities", "liquidity", "committed", "obligations"] as const).map(
        (k) => ({
          name: k,
          label: k.charAt(0).toUpperCase() + k.slice(1),
          type: "number" as const,
          value: c.finance[k],
        }),
      ),
      submitLabel: "Save",
      done: "Financial capacity updated",
      onSubmit: (v) => {
        const n = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, +x]));
        if (Object.values(n).some((x) => x < 0)) return "Values can't be negative";
        return edit("Financial capacity updated", "", (x) => void Object.assign(x.finance, n));
      },
    });
  };

  const issue = (kind: "request" | "condition") => {
    if (!ok("request")) return refuse("Your role can't issue requests or conditions");
    dialog.open({
      title: kind === "request" ? "Issue an information request" : "Add a compliance condition",
      fields: [
        { name: "reason", label: "Deficiency and required action", type: "textarea" },
        {
          name: "evidenceId",
          label: "Evidence requirement",
          type: "select",
          options: c.evidence.map((e) => e.id),
          value: c.evidence[0]?.id,
          wide: true,
        },
        { name: "deadline", label: "Response deadline", type: "date", value: c.deadline },
      ],
      submitLabel: "Issue",
      done: kind === "request" ? "Request issued" : "Condition added",
      onSubmit: (v) =>
        edit(
          kind === "request" ? "Information request issued" : "Condition issued",
          v.reason,
          (x) =>
            void (kind === "request" ? x.requests : x.conditions).push({
              id: `${kind === "request" ? "REQ" : "COND"}-${Date.now()}`,
              reason: v.reason,
              evidenceId: v.evidenceId,
              deadline: v.deadline,
              status: "Open",
              issuedBy: role,
            }),
          v.reason,
        ),
    });
  };

  const openItem = (kind: "request" | "condition", itemId: string) => {
    const list = kind === "request" ? c.requests : c.conditions;
    const it = list.find((x) => x.id === itemId);
    if (!it) return;
    const asApplicant = ok("replace");
    const asReviewer = ok("request") && !asApplicant;
    dialog.open({
      title: it.id,
      description: "An answer or a replacement document is never a resolution on its own.",
      body: (
        <Facts
          items={{
            Reason: it.reason,
            Evidence: it.evidenceId,
            Deadline: it.deadline,
            Status: <Pill>{it.status}</Pill>,
            Response: it.response ?? "Awaiting response",
            "Issued by": it.issuedBy ?? "",
          }}
        />
      ),
      fields: asApplicant
        ? [
            {
              name: "response",
              label: "Applicant response (entered for the applicant)",
              type: "textarea",
            },
          ]
        : asReviewer
          ? [
              {
                name: "status",
                label: "Resolution",
                type: "select",
                options: ["Resolved", "Rejected", "Open"],
                value: it.status === "Response submitted" ? "Resolved" : it.status,
              },
              { name: "reason", label: "Review rationale", type: "textarea" },
            ]
          : undefined,
      submitLabel: asApplicant ? "Submit response" : "Record resolution",
      done: asApplicant ? "Response recorded" : "Resolution recorded",
      onSubmit:
        asApplicant || asReviewer
          ? (v) =>
              edit(
                asApplicant ? "Response received" : "Independent resolution",
                `${it.id} · ${v.reason ?? ""}`,
                (x) => {
                  const y = (kind === "request" ? x.requests : x.conditions).find(
                    (q) => q.id === itemId,
                  );
                  if (!y) return;
                  if (asApplicant) {
                    y.response = v.response;
                    y.status = "Response submitted";
                    return "";
                  }
                  const ev = x.evidence.find((q) => q.id === y.evidenceId);
                  if (
                    v.status === "Resolved" &&
                    (!y.response || !ev || !verified(ev) || !reviews(role, ev))
                  )
                    return "Resolving needs the applicant's response and the linked evidence verified by a reviewer of that discipline";
                  y.status = v.status;
                  return "";
                },
              )
          : undefined,
    });
  };

  const decide = () => {
    if (!ok("decision"))
      return refuse(
        "Only the Head or a Senior Compliance Approver with final decision authority can decide",
      );
    dialog.open({
      title: "Independent compliance decision",
      description: `Supported deployable capital: ${capacity(c)} million. Mandatory evidence and assessment rules apply.`,
      fields: [
        { name: "status", label: "Decision", type: "select", options: DECISIONS, value: c.status },
        {
          name: "scope",
          label: "Approved scope and restrictions",
          type: "textarea",
          value: c.mandate,
        },
        {
          name: "single",
          label: "Single transaction exposure (USD millions)",
          type: "number",
          value: 0,
        },
        { name: "aggregate", label: "Aggregate exposure (USD millions)", type: "number", value: 0 },
        { name: "review", label: "Next review date", type: "date", value: "2027-06-24" },
        { name: "reason", label: "Decision rationale", type: "textarea" },
      ],
      submitLabel: "Issue versioned record",
      done: "Eligibility record issued",
      onSubmit: (v) => {
        const err = gate(c, role, v.status, +v.single, +v.aggregate, v.reason);
        if (err) return err;
        return edit(
          "Independent decision issued",
          `${v.status} · ${v.reason}`,
          (x) => {
            x.records.push({
              id: `${x.kind === "Professional" ? "PER" : "IER"}-${x.id}`,
              version: x.records.length + 1,
              status: v.status,
              scope: v.scope,
              single: +v.single,
              aggregate: +v.aggregate,
              risk: x.risk,
              effective: today(),
              review: v.review,
              decisionMaker: role,
              reason: v.reason,
              conditions: x.conditions
                .filter((q) => q.status !== "Resolved")
                .map((q) => q.id)
                .join(", "),
            });
            x.status = v.status;
          },
          "Eligibility updated",
        );
      },
    });
  };

  const newMonitor = () => {
    if (!ok("monitor"))
      return refuse(
        "Only the Head, Senior Approver or Monitoring Officer record monitoring events",
      );
    dialog.open({
      title: "New monitoring event",
      fields: [
        {
          name: "type",
          label: "Event",
          type: "select",
          options: MONITOR_EVENTS,
          value: MONITOR_EVENTS[0],
        },
        { name: "note", label: "Alert or note", type: "textarea" },
      ],
      submitLabel: "Create event",
      done: "Monitoring event created",
      onSubmit: (v) =>
        edit(
          "Monitoring alert",
          v.type,
          (x) => void x.monitor.push({ type: v.type, note: v.note, date: today(), status: "Open" }),
          v.note,
        ),
    });
  };

  const reassess = (i: number) => {
    if (!ok("monitor"))
      return refuse("Only the Head, Senior Approver or Monitoring Officer start a reassessment");
    edit(
      "Reassessment started",
      c.monitor[i]?.type ?? "",
      (x) => {
        const m = x.monitor[i];
        if (m) m.status = "Reassessment initiated";
        x.status = "Under detailed assessment";
        x.assessments.forEach((a) => (a.status = "Pending"));
      },
      "Independent reassessment required",
    );
    toast.success("Reassessment started");
  };

  const evidenceShown = c.evidence.filter((e) =>
    role === "Authorised External Specialist"
      ? ["Risk and assurance", "Document verification"].includes(e.review)
      : true,
  );
  const record = c.records.at(-1);

  return (
    <div className="space-y-6">
      <DeskBanner seat={seat} />
      <div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {c.id} · {c.applicationId} · {c.classification} · {c.jurisdiction}
        </p>
        <h1 className="text-2xl font-semibold">{c.name}</h1>
        <div className="mt-2 flex flex-wrap gap-2">
          <Pill>{c.status}</Pill>
          <Pill>{c.risk}</Pill>
          <Pill tone="info">{`${coverage(c)}% evidence verified`}</Pill>
          <Pill tone="neutral">{`Review by ${c.deadline}`}</Pill>
          {conflicted ? <Pill tone="danger">You stepped aside</Pill> : null}
        </div>
      </div>
      <TabBar items={CASE_TABS} value={tab} onChange={setTab} />

      {tab === "Summary" && (
        <>
          <Panel
            title="Application dossier"
            actions={
              seat === "partner" ? (
                <>
                  <Button
                    size="sm"
                    onClick={() =>
                      ok("intake") ? assign() : refuse("Intake officers and the Head assign cases")
                    }
                  >
                    Accept and assign
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      ok("intake")
                        ? returnCase()
                        : refuse("Intake officers and the Head return cases")
                    }
                  >
                    Return for correction
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      role === "Compliance Auditor"
                        ? refuse("Auditors don't review cases")
                        : recuse()
                    }
                  >
                    Declare a conflict
                  </Button>
                </>
              ) : null
            }
          >
            <Facts
              items={{
                "Legal name": c.name,
                Classification: c.classification,
                Jurisdiction: c.jurisdiction,
                "Originating application": c.applicationId,
                "Subject reference": c.institutionId,
                "Assigned officer": c.assigned,
                Submitted: c.submitted,
                "Proposed mandate": c.mandate,
                Completeness: `${Math.round((100 * c.evidence.filter((e) => e.status !== "Missing").length) / Math.max(1, c.evidence.length))}%`,
                "Case deadline": c.deadline,
              }}
            />
          </Panel>
          <Panel title="Assessment progress">
            {c.assessments.map((a) => (
              <Row key={a.name} title={a.name} sub={a.reviewer}>
                <Pill>{a.status}</Pill>
              </Row>
            ))}
          </Panel>
        </>
      )}

      {tab === "Evidence" && (
        <Panel
          title={`Supporting evidence · ${evidenceShown.length} requirements`}
          description="Schema beldium.finance.evidence.v1 · proposed Beldium baseline, reviewed per jurisdiction"
          flush
          actions={
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                downloadText(
                  `${c.id}-evidence.json`,
                  JSON.stringify(evidenceShown, null, 2),
                  "application/json",
                )
              }
            >
              Export evidence
            </Button>
          }
        >
          <DataTable
            heads={["Requirement", "Review discipline", "Status", "Version", ""]}
            rows={evidenceShown.map((e) => [
              <div key="a">
                <p className="font-medium">{e.name}</p>
                <p className="text-xs text-muted-foreground">
                  {e.group} · {e.requirementId}
                </p>
              </div>,
              e.review,
              <Pill key="s">{e.status}</Pill>,
              `v${e.version}`,
              <div key="b" className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => inspect(e)}>
                  Inspect
                </Button>
                {seat === "partner" && ok("replace") ? (
                  <Button size="sm" variant="ghost" onClick={() => replace(e)}>
                    Replace
                  </Button>
                ) : null}
              </div>,
            ])}
          />
        </Panel>
      )}

      {tab === "Assessments" && (
        <Panel
          title="Independent assessment categories"
          description="Scores support judgement. A mandatory gap overrides any score."
        >
          {c.assessments.map((a, i) => (
            <div key={a.name} className="border-b py-4 last:border-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{a.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Reviewer: {a.reviewer} · Score {a.score}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Pill>{a.status}</Pill>
                  {seat === "partner" ? (
                    <Button size="sm" variant="outline" onClick={() => assess(i)}>
                      Record finding
                    </Button>
                  ) : null}
                </div>
              </div>
              <p className="mt-2 text-sm">{a.finding || "No finding recorded."}</p>
              {i === 1 ? (
                <div className="mt-3 space-y-3">
                  <Notice>
                    Sample {c.finance.currency} millions · {c.finance.period}. Net assets{" "}
                    {c.finance.assets - c.finance.liabilities} · supported deployable capital{" "}
                    {capacity(c)}. Assets or AUM alone are not deployable capital.
                  </Notice>
                  {seat === "partner" ? (
                    <Button size="sm" variant="outline" onClick={financeCalc}>
                      Financial capacity calculator
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
        </Panel>
      )}

      {tab === "Requests and conditions" && (
        <>
          {(["request", "condition"] as const).map((kind) => (
            <Panel
              key={kind}
              title={kind === "request" ? "Information requests" : "Compliance conditions"}
              actions={
                seat === "partner" ? (
                  <Button
                    size="sm"
                    variant={kind === "request" ? "default" : "outline"}
                    onClick={() => issue(kind)}
                  >
                    {kind === "request" ? "Issue request" : "Add condition"}
                  </Button>
                ) : null
              }
            >
              {(kind === "request" ? c.requests : c.conditions).map((x) => (
                <Row
                  key={x.id}
                  title={`${x.id} · ${x.reason}`}
                  sub={`${x.deadline} · ${x.response || "Awaiting response"}`}
                >
                  <Pill>{x.status}</Pill>
                  <Button size="sm" variant="outline" onClick={() => openItem(kind, x.id)}>
                    Open
                  </Button>
                </Row>
              ))}
              {!(kind === "request" ? c.requests : c.conditions).length ? (
                <p className="text-sm text-muted-foreground">None.</p>
              ) : null}
            </Panel>
          ))}
        </>
      )}

      {tab === "Eligibility" && (
        <>
          <Panel
            title={
              c.kind === "Professional"
                ? "Professional eligibility record"
                : "Institutional eligibility record"
            }
            actions={
              <>
                {record ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      downloadText(
                        `${record.id}-v${record.version}.json`,
                        JSON.stringify(record, null, 2),
                        "application/json",
                      )
                    }
                  >
                    Export record
                  </Button>
                ) : null}
                {seat === "partner" ? (
                  <Button size="sm" onClick={decide}>
                    Independent decision
                  </Button>
                ) : null}
              </>
            }
          >
            <div className="space-y-4">
              {record ? (
                <Facts
                  items={{
                    Record: `${record.id} v${record.version}`,
                    Status: <Pill>{record.status}</Pill>,
                    Scope: record.scope,
                    "Single exposure": `USD ${record.single} million`,
                    "Aggregate exposure": `USD ${record.aggregate} million`,
                    Effective: record.effective,
                    "Next review": record.review,
                    "Decision maker": record.decisionMaker,
                    Reason: record.reason,
                    "Open conditions": record.conditions || "None",
                  }}
                />
              ) : (
                <p className="text-sm text-muted-foreground">
                  No record issued yet. An independent decision is needed.
                </p>
              )}
              <Notice>
                Finance Hub access:{" "}
                {record?.status === "Fully verified"
                  ? "within the approved scope and limits only."
                  : record?.status === "Conditionally approved"
                    ? "only the activities this record allows."
                    : "no new financing. Existing obligations, repayments and reconciliation keep working."}
              </Notice>
            </div>
          </Panel>
          <Panel title="Version history" flush>
            <DataTable
              heads={["Version", "Status", "Effective", "Decision maker"]}
              rows={[...c.records]
                .reverse()
                .map((r) => [
                  r.version,
                  <Pill key="s">{r.status}</Pill>,
                  r.effective,
                  r.decisionMaker,
                ])}
              empty="No versions yet."
            />
          </Panel>
        </>
      )}

      {tab === "Monitoring" && (
        <Panel
          title="Monitoring events"
          actions={
            seat === "partner" ? (
              <Button size="sm" onClick={newMonitor}>
                New monitoring event
              </Button>
            ) : null
          }
        >
          {c.monitor.map((m, i) => (
            <Row key={`${m.type}-${i}`} title={m.type} sub={`${m.note} · ${m.date}`}>
              <Pill>{m.status}</Pill>
              {seat === "partner" ? (
                <Button size="sm" variant="outline" onClick={() => reassess(i)}>
                  Start reassessment
                </Button>
              ) : null}
            </Row>
          ))}
          {!c.monitor.length ? (
            <p className="text-sm text-muted-foreground">No monitoring events.</p>
          ) : null}
        </Panel>
      )}

      {tab === "Audit" && <AuditTable rows={c.audit} />}
      {dialog.element}
    </div>
  );
}

function AuditTable({ rows }: { rows: DeskDb["audit"] }) {
  return (
    <Panel title="Audit history" description="Append only once the finance service is live" flush>
      <DataTable
        heads={["Time", "Who", "Action", "Details"]}
        rows={rows.map((e) => [
          e.at.replace("T", " ").slice(0, 16),
          <div key="w">
            {e.actor}
            <p className="text-xs text-muted-foreground">{e.role}</p>
          </div>,
          e.action,
          e.detail,
        ])}
        empty="No audit events yet."
      />
    </Panel>
  );
}

export function DeskMonitoring({ seat }: { seat: Seat }) {
  const db = useDesk();
  const navigate = useNavigate();
  const cs = visible(db);
  const open = (c: Case) =>
    navigate({
      to: seat === "partner" ? "/finance/partner/cases/$id" : "/finance/regulator/cases/$id",
      params: { id: c.id },
      search: { tab: "Monitoring" },
    });
  return (
    <div className="space-y-6">
      <DeskBanner seat={seat} />
      <Panel title="Priority monitoring events" flush>
        <DataTable
          heads={["Institution", "Event", "Date", "Status", ""]}
          rows={cs.flatMap((c) =>
            c.monitor.map((m) => [
              c.name,
              m.type,
              m.date,
              <Pill key="s">{m.status}</Pill>,
              <Button key="o" size="sm" variant="outline" onClick={() => open(c)}>
                Open
              </Button>,
            ]),
          )}
          empty="No monitoring events."
        />
      </Panel>
      <Panel title="Upcoming eligibility reviews" flush>
        <DataTable
          heads={["Institution", "Status", "Next review", ""]}
          rows={cs
            .filter((c) => c.records.length)
            .map((c) => [
              c.name,
              <Pill key="s">{c.status}</Pill>,
              c.records.at(-1)?.review ?? "",
              <Button key="o" size="sm" variant="outline" onClick={() => open(c)}>
                Open
              </Button>,
            ])}
          empty="No issued records yet."
        />
      </Panel>
    </div>
  );
}

export const DESK_SETTINGS = [
  "Integration",
  "Methodology",
  "Regulatory authorities",
  "Document requirements",
  "Audit history",
] as const;
export type DeskSetting = (typeof DESK_SETTINGS)[number];

export function DeskSettings({ tab }: { tab: DeskSetting }) {
  const db = useDesk();
  const navigate = useNavigate();
  const dialog = useFormDialog();
  const setTab = (t: DeskSetting) =>
    navigate({ to: "/finance/partner/settings", search: { tab: t } });
  const editWeights = () => {
    if (!allowed(db, "partner", "settings"))
      return refuse("Only the Head of Finance Compliance changes the methodology");
    dialog.open({
      title: "Assessment weights",
      description: "The weights must add up to 100. Each save is a new version.",
      fields: WEIGHT_NAMES.map((n, i) => ({
        name: `w${i}`,
        label: n,
        type: "number" as const,
        value: db.weights[i],
      })),
      submitLabel: "Save methodology",
      done: "Methodology saved as a new version",
      onSubmit: (v) => {
        const w = WEIGHT_NAMES.map((_, i) => +(v[`w${i}`] ?? 0));
        if (w.some((x) => x < 0) || w.reduce((a, b) => a + b, 0) !== 100)
          return "The weights must add up to 100";
        return changeDesk(
          (d) => {
            d.weights = w;
            d.methodology += 1;
          },
          { action: "Methodology versioned", detail: `Version ${db.methodology + 1}` },
        );
      },
    });
  };
  return (
    <div className="space-y-6">
      <DeskBanner seat="partner" />
      <TabBar items={DESK_SETTINGS} value={tab} onChange={setTab} />
      {tab === "Integration" && (
        <Panel
          title="Finance Hub evidence contract"
          description="Schema beldium.finance.evidence.v1"
        >
          <div className="space-y-4 text-sm">
            <p>
              Both finance hubs use the same evidence catalogue with stable requirement IDs. In the
              live service, an application submitted on {SITES.finance.host} opens a case here, and
              each decision here updates what the institution may do there.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  downloadText(
                    "finance-compliance-events.json",
                    JSON.stringify(db.events, null, 2),
                    "application/json",
                  )
                }
              >
                Export integration events
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  dialog.open({
                    title: "Reset the practice cases",
                    description: "This puts every sample case back to its starting point.",
                    submitLabel: "Reset",
                    done: "Practice cases reset",
                    onSubmit: () => void resetDesk(),
                  })
                }
              >
                Reset practice cases
              </Button>
            </div>
          </div>
        </Panel>
      )}
      {tab === "Methodology" && (
        <Panel
          title={`Assessment methodology · version ${db.methodology}`}
          actions={
            <Button size="sm" onClick={editWeights}>
              Edit weights
            </Button>
          }
        >
          <Facts items={Object.fromEntries(WEIGHT_NAMES.map((n, i) => [n, `${db.weights[i]}%`]))} />
        </Panel>
      )}
      {tab === "Regulatory authorities" && (
        <Panel title="Reference list" description="Not a verified register" flush>
          <DataTable
            heads={["Authority", "Jurisdiction"]}
            rows={REGULATORS.map(([a, j]) => [a, j])}
          />
        </Panel>
      )}
      {tab === "Document requirements" && <RequirementCatalogue />}
      {tab === "Audit history" && <AuditTable rows={db.audit} />}
      {dialog.element}
    </div>
  );
}

function RequirementCatalogue() {
  const [kind, setKind] = React.useState<"Institution" | "Professional">("Institution");
  const [cls, setCls] = React.useState<string>(CATALOG_CLASSES.Institution[0] ?? "");
  const reqs = requirements(cls, kind);
  return (
    <Panel
      title="Evidence required by classification"
      description={`${reqs.length} requirements`}
      flush
    >
      <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row">
        <Select
          value={kind}
          onValueChange={(k) => {
            const next = k as "Institution" | "Professional";
            setKind(next);
            setCls(CATALOG_CLASSES[next][0] ?? "");
          }}
        >
          <SelectTrigger aria-label="Subject kind" className="sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Institution">Institution</SelectItem>
            <SelectItem value="Professional">Professional</SelectItem>
          </SelectContent>
        </Select>
        <Select value={cls} onValueChange={setCls}>
          <SelectTrigger aria-label="Classification" className="sm:w-80">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATALOG_CLASSES[kind].map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <DataTable
        heads={["Requirement", "Group", "Review discipline"]}
        rows={reqs.map((r) => [
          <div key="r">
            <p className="font-medium">{r.label}</p>
            <p className="text-xs text-muted-foreground">{r.description}</p>
          </div>,
          r.group,
          r.review,
        ])}
      />
    </Panel>
  );
}
