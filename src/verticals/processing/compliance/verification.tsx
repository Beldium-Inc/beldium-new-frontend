import { SITES } from "@/lib/deployment/map";
import * as React from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader, Panel } from "@/shared/sectors/processing/bpc";
import {
  DECISIONS,
  EVIDENCE_GROUPS,
  allMethods,
  applicableRequirements,
  fmt,
  now,
  rid,
  statusFor,
  type Decision,
  type DecisionRecord,
  type DecisionScope,
  type PracticeDb,
  type VerificationRecord,
} from "@/shared/sectors/processing/practice/data";
import { audit, mutate } from "@/shared/sectors/processing/practice/store";
import {
  DataTable,
  Loading,
  Notice,
  PracticeBanner,
  SelectField,
  StatusPill,
  TextAreaField,
  TextField,
} from "@/shared/sectors/processing/practice/ui";
import { useReviewer, type ReviewerContext } from "./reviewer";
import { ReviewerSwitcher } from "./reviewer-switcher";

const ACTIONS: { action: string; outcome: VerificationRecord["outcome"] }[] = [
  {
    action: "Examine evidence / record issuing-authority check",
    outcome: "Consistent with source",
  },
  { action: "Mark discrepancy", outcome: "Discrepancy" },
  { action: "Record technical finding", outcome: "Technical finding" },
  { action: "Escalate to specialist reviewer", outcome: "Escalated" },
];

const METHODS = [
  "Manual document examination",
  "Issuing-authority check (manual)",
  "Site evidence cross-reference",
  "Specialist technical review",
];

/**
 * The verification engine: requirement by requirement evidence review,
 * information requests, and scoped decisions for organisation, facility and
 * activity. Practice data until the processing API holds these records.
 */
export function VerificationScreen() {
  const { account } = useSearch({ strict: false }) as { account?: string };
  const ctx = useReviewer();
  if (!ctx) return <Loading />;
  const app = account ? ctx.db.applications[account] : undefined;
  return (
    <div className="space-y-5">
      {account && app && app.status !== "Draft" ? (
        <Engine ctx={ctx} accountId={account} />
      ) : (
        <Picker ctx={ctx} />
      )}
    </div>
  );
}

function Picker({ ctx }: { ctx: ReviewerContext }) {
  const apps = Object.entries(ctx.db.applications).filter(([, a]) => a.status !== "Draft");
  return (
    <>
      <PageHeader
        eyebrow="Verification engine"
        title="Select an application to verify"
        description="Structured evidence verification, findings, information requests and decisions."
      />
      <PracticeBanner>
        Operator applications here are held in this browser. A processing company registering on
        {SITES.processing.host} does not appear here until the processing API stores operator
        applications; the sample company Ilesa Mineral Processing Ltd is here to work on.
      </PracticeBanner>
      <ReviewerSwitcher ctx={ctx} />
      <DataTable
        head={["Reference", "Organization", "Status", "Assigned reviewer", ""]}
        empty="No submitted applications."
        rows={apps.map(([id, a]) => [
          <span key="r" className="font-mono text-xs">
            {a.reference}
          </span>,
          a.organization["company"],
          <StatusPill key="s" status={a.status} />,
          a.assignedOfficer || "Unassigned",
          <Link
            key="l"
            to="/processing/verification"
            search={{ account: id }}
            className="font-semibold text-primary"
          >
            Open
          </Link>,
        ])}
      />
      <PracticeActivity db={ctx.db} />
    </>
  );
}

function PracticeActivity({ db }: { db: PracticeDb }) {
  return (
    <Panel className="p-5">
      <h2 className="font-semibold">Recent verification activity</h2>
      <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
        {db.audit.slice(0, 12).map((e) => (
          <li key={e.id}>
            {fmt(e.at)} · <span className="text-foreground">{e.actor}</span> ({e.role}) · {e.action}{" "}
            · {e.target} · {e.detail}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Engine({ ctx, accountId }: { ctx: ReviewerContext; accountId: string }) {
  const { db, reviewer, readOnly, canDecide } = ctx;
  const app = db.applications[accountId]!;
  const reqs = applicableRequirements(allMethods(app)).filter(
    (r) => app.compliance[r.id] !== "Not applicable",
  );
  const [selected, setSelected] = React.useState(reqs[0]?.id ?? "");
  const req = reqs.find((r) => r.id === selected);
  const ev = req ? app.evidence[req.id] : undefined;
  const records = db.verifications.filter((v) => v.accountId === accountId);
  const recordsFor = (id: string) => records.filter((v) => v.requirementId === id);
  const inScope = req ? reviewer.scope.includes(req.group) && !readOnly : false;

  const [form, setForm] = React.useState({
    action: ACTIONS[0]!.action,
    source: "",
    method: METHODS[0]!,
    findings: "",
  });
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");

  function record(kind: "action" | "clarify" | "replace") {
    if (!req || !inScope) return;
    if (!form.findings.trim()) return setError("Record findings before saving.");
    if (kind === "action" && !form.source.trim())
      return setError("Record the verification source.");
    setError("");
    const outcome: VerificationRecord["outcome"] =
      kind === "clarify"
        ? "Clarification requested"
        : kind === "replace"
          ? "Replacement requested"
          : (ACTIONS.find((a) => a.action === form.action)?.outcome ?? "Technical finding");
    mutate((d) => {
      const a = d.applications[accountId];
      if (!a) return;
      const vr: VerificationRecord = {
        id: rid("BPC-VER"),
        accountId,
        appRef: a.reference,
        org: a.organization["company"] ?? "",
        facility: ev?.facility || "Organization-wide",
        requirementId: req.id,
        requirement: req.label,
        evidenceRef: ev?.reference || "—",
        evidenceVersion: ev?.version ?? 0,
        source: form.source || "—",
        method: form.method,
        action:
          kind === "action"
            ? form.action
            : kind === "clarify"
              ? "Request clarification"
              : "Request replacement evidence",
        officer: reviewer.name,
        at: now(),
        findings: form.findings.trim(),
        outcome,
      };
      d.verifications.unshift(vr);
      if (kind !== "action") {
        d.requests.unshift({
          id: rid("BPC-IR"),
          accountId,
          appRef: a.reference,
          requirementId: req.id,
          requirement: req.label,
          message: form.findings.trim(),
          officer: reviewer.name,
          at: now(),
          status: "Open",
        });
        a.status = "Information Requested";
      } else if (a.status === "Submitted" || a.status === "Resubmitted") {
        a.status = "Under Review";
      }
      a.assignedOfficer ||= reviewer.name;
      audit(
        d,
        reviewer.name,
        reviewer.role,
        `Verification: ${vr.action}`,
        vr.id,
        `${req.label}: ${outcome}`,
      );
    });
    setForm({ ...form, findings: "", source: "" });
    setMessage("Verification record saved.");
  }

  const facilityName =
    app.facilities.find((f) => f.ref === ev?.facility)?.name ?? "Organization-wide";

  return (
    <>
      <PageHeader
        eyebrow={`Verification engine · ${app.reference}`}
        title={app.organization["company"] ?? ""}
        description={`${app.orgRef} · ${app.organization["state"] ?? ""} · Assigned reviewer: ${app.assignedOfficer || "Unassigned"}`}
        actions={
          <>
            <StatusPill status={app.status} />
            <Button asChild variant="outline" size="sm">
              <Link to="/processing/verification">All applications</Link>
            </Button>
          </>
        }
      />
      <PracticeBanner />
      <Notice>
        A submitted document is not a verified document. Declared capacity is not verified capacity.
        External checks are manual: there is no live government, licensing or environmental registry
        integration.
      </Notice>
      <ReviewerSwitcher ctx={ctx} />

      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <Panel className="p-3">
          {EVIDENCE_GROUPS.map((g) => {
            const items = reqs.filter((r) => r.group === g);
            if (!items.length) return null;
            const scoped = reviewer.scope.includes(g);
            return (
              <div key={g} className="mb-3">
                <p className="flex items-center gap-1 px-2 text-[11px] font-semibold text-muted-foreground uppercase">
                  {!scoped ? <Lock className="size-3" /> : null}
                  {g}
                </p>
                {items.map((r) => {
                  const last = recordsFor(r.id)[0];
                  return (
                    <button
                      key={r.id}
                      onClick={() => {
                        setSelected(r.id);
                        setMessage("");
                        setError("");
                      }}
                      className={cn(
                        "mt-1 w-full rounded-xl px-2 py-2 text-left text-sm",
                        selected === r.id ? "bg-accent font-semibold" : "hover:bg-muted",
                      )}
                    >
                      <span className="block">{r.label}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {last
                          ? last.outcome
                          : app.evidence[r.id]?.complete
                            ? "Submitted, not verified"
                            : "Missing evidence"}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </Panel>

        {req ? (
          <div className="space-y-4">
            <Panel className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] text-muted-foreground uppercase">{req.group}</p>
                  <h2 className="font-display text-lg font-semibold">{req.label}</h2>
                </div>
                <StatusPill
                  status={
                    recordsFor(req.id)[0]?.outcome ?? (ev?.complete ? "Submitted" : "Missing")
                  }
                />
              </div>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                {(
                  [
                    ["Processing organization", app.organization["company"]],
                    ["Facility", facilityName],
                    ["Applicant declaration", app.compliance[req.id] || "—"],
                    ["Evidence reference", ev?.reference || "—"],
                    [
                      "Evidence file (name only)",
                      ev?.filename ? `${ev.filename} · v${ev.version}` : "—",
                    ],
                    ["Issuing authority", ev?.authority || req.authority || "—"],
                    ["Issue date", ev?.issue || "—"],
                    ["Expiry", ev?.expiry || "None declared"],
                    ["Declared scope", app.facilities.map((f) => f.methods.join("/")).join("; ")],
                  ] as [string, string | undefined][]
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[11px] text-muted-foreground">{k}</dt>
                    <dd className="break-words">{v}</dd>
                  </div>
                ))}
              </dl>
              {ev?.history.length ? (
                <p className="mt-3 text-[11px] text-muted-foreground">
                  Earlier versions preserved:{" "}
                  {ev.history.map((h) => `v${h.version} ${h.filename}`).join(" · ")}
                </p>
              ) : null}
            </Panel>

            <Panel className="p-5">
              <h3 className="font-semibold">Record verification</h3>
              {!inScope ? (
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock className="size-4" />{" "}
                  {readOnly
                    ? "Oversight role. Read-only."
                    : "Outside your assigned verification scope. Read-only."}
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <SelectField
                      label="Verification action"
                      value={form.action}
                      onChange={(v) => setForm({ ...form, action: v })}
                      options={ACTIONS.map((a) => a.action)}
                    />
                    <SelectField
                      label="Verification method"
                      value={form.method}
                      onChange={(v) => setForm({ ...form, method: v })}
                      options={METHODS}
                    />
                    <TextField
                      label="Verification source"
                      value={form.source}
                      onChange={(v) => setForm({ ...form, source: v })}
                      placeholder="e.g. CAC public search printout (manual)"
                      className="sm:col-span-2"
                    />
                  </div>
                  <TextAreaField
                    label="Findings"
                    value={form.findings}
                    onChange={(v) => setForm({ ...form, findings: v })}
                  />
                  {error ? (
                    <p role="alert" className="text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}
                  {message ? (
                    <p role="status" className="text-sm text-success-foreground">
                      {message}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => record("action")}>Save verification record</Button>
                    <Button variant="outline" onClick={() => record("clarify")}>
                      Request clarification
                    </Button>
                    <Button variant="outline" onClick={() => record("replace")}>
                      Request replacement evidence
                    </Button>
                  </div>
                </div>
              )}
            </Panel>

            <Panel className="p-5">
              <h3 className="font-semibold">Verification records for this requirement</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {recordsFor(req.id).length ? (
                  recordsFor(req.id).map((v) => (
                    <li key={v.id} className="rounded-xl border border-border p-3">
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-mono text-xs">{v.id}</span>
                        <StatusPill status={v.outcome} />
                      </div>
                      <p className="mt-1">{v.findings}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {v.action} · Source: {v.source} · Method: {v.method} · Evidence{" "}
                        {v.evidenceRef} v{v.evidenceVersion} · {v.officer} · {fmt(v.at)}
                      </p>
                    </li>
                  ))
                ) : (
                  <li className="text-muted-foreground">
                    No verification recorded. Applicant evidence remains unverified.
                  </li>
                )}
              </ul>
            </Panel>
          </div>
        ) : (
          <Panel className="p-5">
            <p className="text-sm text-muted-foreground">No applicable requirements.</p>
          </Panel>
        )}
      </div>

      <DecisionPanel
        ctx={ctx}
        accountId={accountId}
        canDecide={canDecide}
        hasRecords={records.length > 0}
      />
    </>
  );
}

type Subject = { scope: DecisionScope; subject: string; label: string };

function DecisionPanel({
  ctx,
  accountId,
  canDecide,
  hasRecords,
}: {
  ctx: ReviewerContext;
  accountId: string;
  canDecide: boolean;
  hasRecords: boolean;
}) {
  const { db, reviewer, readOnly } = ctx;
  const app = db.applications[accountId]!;
  const subjects: Subject[] = [
    {
      scope: "Organization",
      subject: app.orgRef,
      label: `Organization · ${app.organization["company"] ?? ""}`,
    },
    ...app.facilities.map((f) => ({
      scope: "Facility" as const,
      subject: f.ref,
      label: `Facility · ${f.name}`,
    })),
    ...allMethods(app).map((m) => ({
      scope: "Activity" as const,
      subject: m,
      label: `Activity · ${m}`,
    })),
  ];
  const [f, setF] = React.useState({
    subject: subjects[0]!.label,
    decision: "" as Decision | "",
    findings: "",
    conditions: "",
    nextReview: "",
  });
  const [error, setError] = React.useState("");
  // Recommendations not yet overtaken by a later final decision on the same subject.
  const pending = app.decisions.filter(
    (d) =>
      !d.final &&
      !app.decisions.some(
        (x) => x.final && x.scope === d.scope && x.subject === d.subject && x.at > d.at,
      ),
  );

  function save(finalize: boolean, from?: DecisionRecord) {
    const s = from
      ? subjects.find((x) => x.subject === from.subject && x.scope === from.scope)
      : subjects.find((x) => x.label === f.subject);
    if (!s) return;
    const decision = from ? from.recommended : f.decision;
    const findings = from ? from.findings : f.findings.trim();
    if (!decision) return setError("Select a decision.");
    if (!hasRecords)
      return setError(
        "Decisions require recorded verification findings. Record at least one verification first.",
      );
    if (!findings) return setError("Decisions require recorded findings.");
    setError("");
    mutate((d) => {
      const a = d.applications[accountId];
      if (!a) return;
      const rec: DecisionRecord = {
        id: rid("BPC-DEC"),
        scope: s.scope,
        subject: s.subject,
        decision: finalize ? decision : "Recommendation",
        recommended: decision,
        officer: reviewer.name,
        authority: reviewer.role,
        at: now(),
        findings,
        conditions: from ? from.conditions : f.conditions,
        nextReview: from ? from.nextReview : f.nextReview,
        evidence: d.verifications
          .filter((v) => v.accountId === accountId)
          .slice(0, 5)
          .map((v) => v.id),
        final: finalize,
      };
      a.decisions.unshift(rec);
      if (finalize) a.status = "Decision Recorded";
      else if (a.status !== "Information Requested") a.status = "Verification Completed";
      audit(
        d,
        reviewer.name,
        reviewer.role,
        finalize ? "Authorized decision issued" : "Decision recommended",
        `${a.reference} · ${s.label}`,
        `${decision}${from ? ` (approving recommendation by ${from.officer})` : ""}`,
      );
    });
    setF({ ...f, decision: "", findings: "", conditions: "", nextReview: "" });
  }

  return (
    <Panel className="p-5">
      <h2 className="font-display text-lg font-semibold">
        Decision: organization, facility and activity scopes
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {readOnly
          ? "Oversight role: decisions are shown read-only."
          : canDecide
            ? "You hold delegated decision authority."
            : "Your role may recommend decisions only; a Senior Compliance Reviewer or Compliance Supervisor must finalize."}{" "}
        No blanket eligibility across facilities, minerals or activities.
      </p>
      {!readOnly ? (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <SelectField
              label="Decision scope"
              value={f.subject}
              onChange={(v) => setF({ ...f, subject: v })}
              options={subjects.map((s) => s.label)}
            />
            <SelectField
              label="Decision"
              value={f.decision}
              onChange={(v) => setF({ ...f, decision: v as Decision })}
              options={DECISIONS}
            />
            <TextAreaField
              label="Findings (required)"
              rows={2}
              value={f.findings}
              onChange={(v) => setF({ ...f, findings: v })}
              className="sm:col-span-2"
            />
            <TextField
              label="Conditions / corrective actions"
              value={f.conditions}
              onChange={(v) => setF({ ...f, conditions: v })}
            />
            <TextField
              label="Next review date"
              type="date"
              value={f.nextReview}
              onChange={(v) => setF({ ...f, nextReview: v })}
            />
          </div>
          {error ? (
            <p role="alert" className="mt-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            {canDecide ? (
              <Button onClick={() => save(true)}>Issue authorized decision</Button>
            ) : null}
            <Button variant={canDecide ? "outline" : "default"} onClick={() => save(false)}>
              Recommend decision
            </Button>
          </div>
        </>
      ) : null}

      {canDecide && pending.length ? (
        <div className="mt-5">
          <h3 className="text-sm font-semibold">Recommendations awaiting senior approval</h3>
          <ul className="mt-2 space-y-2">
            {pending.map((p) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border p-3 text-sm"
              >
                <span>
                  {p.scope} <strong>{p.subject}</strong> → {p.recommended}{" "}
                  <span className="text-[11px] text-muted-foreground">by {p.officer}</span>
                </span>
                <Button size="sm" onClick={() => save(true, p)}>
                  Approve &amp; finalize
                </Button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <h3 className="mt-5 text-sm font-semibold">Current scoped status</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {subjects.map((s) => (
          <span key={s.label} className="rounded-full border border-border px-3 py-1 text-xs">
            {s.label}: <strong>{statusFor(app, s.scope, s.subject)}</strong>
          </span>
        ))}
      </div>
      <h3 className="mt-5 text-sm font-semibold">Decision history (preserved)</h3>
      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
        {app.decisions.length ? (
          app.decisions.map((d) => (
            <li key={d.id}>
              {fmt(d.at)} · {d.scope} {d.subject} ·{" "}
              {d.final ? d.decision : `Recommended ${d.recommended}`} · {d.officer} ({d.authority})
              {d.conditions ? ` · Conditions: ${d.conditions}` : ""}
            </li>
          ))
        ) : (
          <li>No decisions yet.</li>
        )}
      </ul>
    </Panel>
  );
}
