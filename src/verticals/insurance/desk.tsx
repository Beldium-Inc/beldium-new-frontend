import { Link } from "@tanstack/react-router";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downloadJson } from "@/shared/sectors/finance/workspace";
import {
  ALERT_STATUSES,
  ALERT_TYPES,
  APPLICANT_CLASSIFICATIONS,
  APPLICATION_TABS,
  CATEGORIES,
  CATEGORY_ROLE,
  DESK_ROLES,
  EVIDENCE_STATUSES,
  FINDINGS,
  OUTCOMES,
  POSITIVE,
  canEdit,
  canVerifyEvidence,
  categoriesFor,
  eligibilityRecord,
  evidenceFor,
  inApplicationTab,
  readyForDecision,
  type Alert,
  type Category,
  type DeskCase,
  type EvidenceStatus,
  type Finding,
  type Outcome,
} from "@/shared/sectors/insurance/compliance-domain";
import {
  assignCase,
  createAlert,
  decideAppeal,
  declareConflict,
  issueDecision,
  markIncomplete,
  raiseRequest,
  recordAssessment,
  recordEvidence,
  resolveRequest,
  setDeskRole,
  updateAlert,
  useDesk,
  viewEvidence,
} from "@/shared/sectors/insurance/store";
import {
  ActionDialog,
  DataTable,
  Definitions,
  PageTitle,
  Panel,
  Stat,
  StatusPill,
  TabBar,
  WorkingAs,
  report,
} from "@/shared/sectors/insurance/ui";

// The insurance compliance desk on the compliance site, ported from the
// Insurance Compliance Hub v4 prototype (dist/app.js). Regulators see the same
// screens read only. Back end list items 82 to 91.

export const ASSESSMENT_TABS = [
  "All assessments",
  ...CATEGORIES,
  "Final decision dossiers",
] as const;
export const INSTITUTION_TABS = [
  "All institutions",
  "Approved",
  "Conditionally approved",
  "Restricted",
  "Suspended",
  "Professional register",
] as const;
export const MONITORING_TABS = ["All alerts", ...ALERT_TYPES, "Appeals"] as const;
export const DESK_SETTINGS_TABS = [
  "Compliance personnel",
  "Institutional classifications",
  "Document requirements",
  "Assessment methodology",
  "Approval workflow",
  "Jurisdiction rules",
  "Audit history",
] as const;
export const CASE_TABS = [
  "Application",
  "Evidence",
  "Assessments",
  "Information requests",
  "Decision",
  "Eligibility record",
  "Audit history",
] as const;

type Seat = "partner" | "regulator";
const base = (seat: Seat) => `/insurance/${seat}`;

function RoleBar() {
  const db = useDesk();
  return (
    <WorkingAs
      value={db.role}
      options={DESK_ROLES}
      onChange={setDeskRole}
      note="Practice only. Once the API exists, your role comes from your approved appointment record."
    />
  );
}

const caseName = (cases: DeskCase[], id: string) => cases.find((c) => c.id === id)?.name ?? id;

function CaseLink({ seat, c, label = "Review" }: { seat: Seat; c: DeskCase; label?: string }) {
  return (
    <Button asChild size="sm" variant="outline">
      <Link
        to={
          seat === "partner"
            ? "/insurance/partner/applications/$id"
            : "/insurance/regulator/institutions/$id"
        }
        params={{ id: c.id }}
      >
        {seat === "regulator" ? "View" : label}
      </Link>
    </Button>
  );
}

// ---------------------------------------------------------------------------

export function DeskOverview({ seat }: { seat: Seat }) {
  const db = useDesk();
  const cases = db.cases;
  const b = base(seat);
  const regulator = seat === "regulator";
  return (
    <>
      {!regulator && <RoleBar />}
      <PageTitle
        title={regulator ? "Insurance oversight" : "Compliance overview"}
        subtitle={
          regulator
            ? "Read only: eligibility register, monitoring and decisions."
            : "Independent institutional assurance, assessment and monitoring."
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {!regulator && (
          <>
            <Stat
              label="New applications"
              value={cases.filter((c) => c.status === "Submitted").length}
              to={`${b}/applications`}
              search={{ tab: "New submissions" }}
            />
            <Stat
              label="Awaiting intake"
              value={cases.filter((c) => !c.assigned).length}
              to={`${b}/applications`}
              search={{ tab: "Intake review" }}
            />
            <Stat
              label="Active assessments"
              value={cases.filter((c) => !c.decision && c.assigned).length}
              to={`${b}/assessments`}
            />
            <Stat
              label="Open information requests"
              value={cases.reduce(
                (s, c) => s + c.requests.filter((r) => r.status === "Open").length,
                0,
              )}
              to={`${b}/applications`}
              search={{ tab: "Information requests" }}
            />
            <Stat
              label="Ready for decision"
              value={cases.filter((c) => readyForDecision(c) && !c.decision).length}
              to={`${b}/assessments`}
              search={{ tab: "Final decision dossiers" }}
            />
          </>
        )}
        <Stat
          label="Approved institutions"
          value={cases.filter((c) => c.status === "Approved").length}
          to={`${b}/institutions`}
          search={{ tab: "Approved" }}
        />
        <Stat
          label="Restricted institutions"
          value={cases.filter((c) => c.status === "Restricted").length}
          to={`${b}/institutions`}
          search={{ tab: "Restricted" }}
        />
        <Stat
          label="Open monitoring alerts"
          value={db.alerts.filter((a) => a.status !== "Resolved").length}
          to={`${b}/monitoring`}
        />
        <Stat
          label="Pending appeals"
          value={db.appeals.filter((a) => a.status === "Pending").length}
          to={`${b}/monitoring`}
          search={{ tab: "Appeals" }}
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Application pipeline" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Institution", "Classification", "Status", ""]}
            rows={cases.slice(0, 8).map((c) => [
              <span key="n">
                <span className="font-medium">{c.name}</span>
                <span className="block text-xs text-muted-foreground">{c.id}</span>
              </span>,
              c.type,
              <StatusPill key="s" status={c.status} />,
              <CaseLink key="l" seat={seat} c={c} />,
            ])}
          />
        </Panel>
        <Panel title="Priority monitoring" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Risk", "Institution", "Finding"]}
            rows={db.alerts.map((a) => [
              <StatusPill key="r" status={a.risk} />,
              caseName(cases, a.caseId),
              a.title,
            ])}
          />
        </Panel>
      </div>
      {!regulator && (
        <Panel title="Assessment readiness" description="Categories at Pass across all cases.">
          <div className="space-y-2">
            {CATEGORIES.map((cat) => {
              const all = cases.flatMap((c) => c.assess).filter((a) => a.name === cat);
              const passed = all.filter((a) => a.status === "Pass").length;
              const pct = all.length ? Math.round((passed / all.length) * 100) : 0;
              return (
                <div
                  key={cat}
                  className="grid grid-cols-[180px_1fr_40px] items-center gap-3 text-sm"
                >
                  <span>{cat}</span>
                  <div className="h-2 rounded-full bg-secondary">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-right text-xs text-muted-foreground">
                    {passed}/{all.length}
                  </span>
                </div>
              );
            })}
          </div>
        </Panel>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function useFilter() {
  const [q, setQ] = React.useState("");
  const box = (
    <Input
      value={q}
      onChange={(e) => setQ(e.target.value)}
      placeholder="Search institutions or references"
      aria-label="Search institutions or references"
      className="h-9 max-w-xs"
    />
  );
  const match = (o: unknown) => !q || JSON.stringify(o).toLowerCase().includes(q.toLowerCase());
  return { box, match };
}

export function DeskApplications({ tab }: { tab: string }) {
  const db = useDesk();
  const { box, match } = useFilter();
  const cases = db.cases.filter((c) => inApplicationTab(c, tab) && match(c));
  return (
    <>
      <RoleBar />
      <PageTitle
        title="Applications"
        subtitle="Institution and professional applications from the Insurance Hub."
      />
      <TabBar to="/insurance/partner/applications" tabs={APPLICATION_TABS} active={tab} />
      <Panel
        title={tab}
        description={`${cases.length} records`}
        actions={box}
        bodyClassName="px-0 py-0"
      >
        <DataTable
          headers={["Application", "Classification", "Status", "Evidence verified", ""]}
          rows={cases.map((c) => [
            <span key="n">
              <span className="font-medium">{c.name}</span>
              <span className="block text-xs text-muted-foreground">{c.id}</span>
            </span>,
            c.type,
            <StatusPill key="s" status={c.status} />,
            `${c.docs.filter((d) => d.status === "Verified").length}/${c.docs.length}`,
            <CaseLink key="l" seat="partner" c={c} />,
          ])}
        />
      </Panel>
    </>
  );
}

export function DeskAssessments({ tab }: { tab: string }) {
  const db = useDesk();
  const rows =
    tab === "Final decision dossiers"
      ? []
      : db.cases.flatMap((c) =>
          c.assess
            .filter((a) => tab === "All assessments" || a.name === tab)
            .map((a) => [
              <span key="n">
                <span className="font-medium">{c.name}</span>
                <span className="block text-xs text-muted-foreground">{c.id}</span>
              </span>,
              a.name,
              <StatusPill key="s" status={a.status} />,
              a.score ? `${a.score}/100` : "None",
              a.reviewer || "Unassigned",
              <CaseLink key="l" seat="partner" c={c} label="Open" />,
            ]),
        );
  const dossiers = db.cases.filter((c) => !c.decision);
  return (
    <>
      <RoleBar />
      <PageTitle
        title="Assessments"
        subtitle="Specialist reviews, findings and decision dossiers."
      />
      <TabBar to="/insurance/partner/assessments" tabs={ASSESSMENT_TABS} active={tab} />
      <Panel title={tab} bodyClassName="px-0 py-0">
        {tab === "Final decision dossiers" ? (
          <DataTable
            headers={["Application", "Classification", "Ready for decision", ""]}
            rows={dossiers.map((c) => [
              c.name,
              c.type,
              <StatusPill key="s" status={readyForDecision(c) ? "Ready" : "Pending"} />,
              <CaseLink key="l" seat="partner" c={c} />,
            ])}
          />
        ) : (
          <DataTable
            headers={["Institution", "Category", "Finding", "Score", "Reviewer", ""]}
            rows={rows}
          />
        )}
      </Panel>
    </>
  );
}

export function DeskInstitutions({ seat, tab }: { seat: Seat; tab: string }) {
  const db = useDesk();
  const { box, match } = useFilter();
  const cases = db.cases.filter(
    (c) =>
      match(c) &&
      (tab === "All institutions"
        ? !!c.decision
        : tab === "Professional register"
          ? /professional|adjusting|surveying/.test(c.type)
          : c.status === tab),
  );
  return (
    <>
      {seat === "partner" && <RoleBar />}
      <PageTitle title="Institutions" subtitle="Eligibility register and decisions." />
      <TabBar to={`${base(seat)}/institutions`} tabs={INSTITUTION_TABS} active={tab} />
      <Panel title={tab} actions={box} bodyClassName="px-0 py-0">
        <DataTable
          headers={["Institution", "Classification", "Status", "Approved activities", ""]}
          rows={cases.map((c) => [
            c.name,
            c.type,
            <StatusPill key="s" status={c.status} />,
            c.decision?.scope.join(", ") || "None",
            <CaseLink key="l" seat={seat} c={c} label="View record" />,
          ])}
        />
      </Panel>
    </>
  );
}

export function DeskMonitoring({ seat, tab }: { seat: Seat; tab: string }) {
  const db = useDesk();
  const regulator = seat === "regulator";
  const monitor = !regulator && db.role === "Compliance Monitoring Officer";
  const appeals = !regulator && db.role === "Appeals Review Officer";
  return (
    <>
      {!regulator && <RoleBar />}
      <PageTitle
        title="Monitoring"
        subtitle="Alerts, corrective actions and appeals. Existing policies stay valid when new business is restricted."
        actions={
          !regulator && tab !== "Appeals" ? (
            <ActionDialog
              trigger="Create alert"
              title="Create a monitoring alert"
              fields={[
                {
                  kind: "select",
                  key: "caseId",
                  label: "Institution case",
                  options: db.cases.map((c) => c.id),
                },
                { kind: "select", key: "type", label: "Category", options: ALERT_TYPES },
                { kind: "text", key: "title", label: "Finding" },
                {
                  kind: "select",
                  key: "risk",
                  label: "Priority",
                  options: ["Low", "Medium", "High", "Critical"],
                },
                { kind: "textarea", key: "action", label: "Corrective action" },
              ]}
              disabled={!monitor}
              onSubmit={(v) =>
                createAlert({
                  caseId: v["caseId"]!,
                  type: v["type"]!,
                  title: v["title"] ?? "",
                  risk: v["risk"] as Alert["risk"],
                  action: v["action"] ?? "",
                })
              }
            />
          ) : undefined
        }
      />
      <TabBar to={`${base(seat)}/monitoring`} tabs={MONITORING_TABS} active={tab} />
      {tab === "Appeals" ? (
        <Panel
          title="Appeals"
          description="Only an Appeals Review Officer independent of the original decision decides. The original decision is always kept."
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Reference", "Institution", "Grounds", "Status", ""]}
            rows={db.appeals.map((ap) => [
              ap.id,
              caseName(db.cases, ap.caseId),
              ap.reason,
              <StatusPill key="s" status={ap.status} />,
              regulator ? (
                ap.finding || "None yet"
              ) : (
                <ActionDialog
                  key="d"
                  trigger="Decide appeal"
                  variant="outline"
                  title="Independent appeal review"
                  fields={[
                    {
                      kind: "check",
                      key: "noConflict",
                      label: "I was not part of the original decision and have no conflict.",
                    },
                    {
                      kind: "select",
                      key: "finding",
                      label: "Finding",
                      options: ["Upheld", "Remanded for reassessment"],
                    },
                    { kind: "textarea", key: "reason", label: "Reasons" },
                  ]}
                  disabled={!appeals || ap.status !== "Pending"}
                  onSubmit={(v) =>
                    decideAppeal(ap.id, {
                      finding: v["finding"] as "Upheld" | "Remanded for reassessment",
                      reason: v["reason"] ?? "",
                      noConflict: v["noConflict"] === "yes",
                    })
                  }
                />
              ),
            ])}
          />
        </Panel>
      ) : (
        <Panel title={tab} bodyClassName="px-0 py-0">
          <DataTable
            headers={["Priority", "Institution", "Finding", "Status", "Action"]}
            rows={db.alerts
              .filter((a) => tab === "All alerts" || a.type === tab)
              .map((a) => [
                <StatusPill key="r" status={a.risk} />,
                caseName(db.cases, a.caseId),
                <span key="t">
                  <span className="font-medium">{a.title}</span>
                  <span className="block text-xs text-muted-foreground">{a.action}</span>
                </span>,
                <StatusPill key="s" status={a.status} />,
                regulator ? (
                  a.type
                ) : (
                  <ActionDialog
                    key="u"
                    trigger="Update"
                    variant="outline"
                    title={a.title}
                    fields={[
                      {
                        kind: "select",
                        key: "status",
                        label: "Monitoring status",
                        options: ALERT_STATUSES,
                        initial: a.status,
                      },
                      {
                        kind: "textarea",
                        key: "action",
                        label: "Finding or corrective action",
                        initial: a.action,
                      },
                    ]}
                    disabled={!monitor}
                    onSubmit={(v) =>
                      updateAlert(a.id, v["status"] as Alert["status"], v["action"] ?? "")
                    }
                  />
                ),
              ])}
          />
        </Panel>
      )}
    </>
  );
}

export function DeskSettings({ tab }: { tab: string }) {
  const db = useDesk();
  return (
    <>
      <RoleBar />
      <PageTitle title="Settings" subtitle="Roles, evidence rules, methodology and audit." />
      <TabBar to="/insurance/partner/settings" tabs={DESK_SETTINGS_TABS} active={tab} />
      {tab === "Compliance personnel" && (
        <Panel
          title="Compliance roles"
          description="Reviewers join by invitation only. After their onboarding is verified, a Senior Compliance Approver issues their appointment record before they can see any case."
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Role", "May do"]}
            rows={DESK_ROLES.map((r) => {
              const category = (Object.keys(CATEGORY_ROLE) as Category[]).find(
                (c) => CATEGORY_ROLE[c] === r,
              );
              const duty =
                r === "Senior Compliance Approver"
                  ? "Independent eligibility decisions"
                  : r === "Appeals Review Officer"
                    ? "Appeals only"
                    : r === "Internal Auditor"
                      ? "Read only"
                      : r === "System Administrator"
                        ? "Invitations and sessions only; no case decisions"
                        : r === "Institutional Intake Officer"
                          ? "Intake, completeness and assignment"
                          : r === "Compliance Monitoring Officer"
                            ? "Monitoring and corrective actions"
                            : category
                              ? `${category} assessment${canVerifyEvidence(r) ? " and evidence findings" : ""}`
                              : "Oversight; no self approval";
              return [r, duty];
            })}
          />
        </Panel>
      )}
      {tab === "Institutional classifications" && (
        <Panel title="Classifications" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Classification", "Assessments", "Evidence items"]}
            rows={APPLICANT_CLASSIFICATIONS.map((c) => [
              c,
              categoriesFor(c).join(", "),
              evidenceFor(c).length,
            ])}
          />
        </Panel>
      )}
      {tab === "Document requirements" && (
        <Panel title="Evidence by classification">
          <div className="space-y-2">
            {APPLICANT_CLASSIFICATIONS.map((c) => (
              <details key={c} className="rounded-lg border p-3">
                <summary className="cursor-pointer text-sm font-medium">{c}</summary>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-muted-foreground">
                  {evidenceFor(c).map((d) => (
                    <li key={d.name}>{d.name}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Panel>
      )}
      {tab === "Assessment methodology" && (
        <Panel title="Assessment methodology" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Category", "Reviewer", "Method"]}
            rows={CATEGORIES.map((c) => [
              c,
              CATEGORY_ROLE[c],
              "Review evidence, record a reasoned finding and a 0 to 100 score against the rule version. A mandatory fail overrides the score.",
            ])}
          />
        </Panel>
      )}
      {tab === "Approval workflow" && (
        <Panel title="Approval workflow">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm">
            <li>Receipt from the Insurance Hub.</li>
            <li>Intake: completeness check, then accept and assign, or mark incomplete.</li>
            <li>
              Evidence findings and specialist assessments, each after a no-conflict declaration.
            </li>
            <li>Information requests until every one is resolved.</li>
            <li>
              Independent decision by a Senior Compliance Approver, with a second sign-in step.
            </li>
            <li>Eligibility record sent to the Insurance Hub; monitoring starts.</li>
          </ol>
        </Panel>
      )}
      {tab === "Jurisdiction rules" && (
        <Panel title="Jurisdiction rules">
          <Definitions
            items={[
              ["Jurisdiction", "Nigeria"],
              ["Authority reference", "National Insurance Commission (reference only)"],
              ["Rule version", "NG-DRAFT-1"],
              ["Validation", "Not validated: needs legal sign off"],
            ]}
          />
          <p className="mt-4 text-xs text-muted-foreground">
            No statutory capital, solvency or liquidity thresholds are coded. They need legal sign
            off first.
          </p>
        </Panel>
      )}
      {tab === "Audit history" && (
        <Panel title="Audit history" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Time", "Role", "Action", "Reference", "Detail"]}
            rows={db.audit
              .slice(0, 60)
              .map((a) => [new Date(a.time).toLocaleString(), a.actor, a.action, a.ref, a.detail])}
          />
        </Panel>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

export function DeskCasePage({ id, seat, tab }: { id: string; seat: Seat; tab: string }) {
  const db = useDesk();
  const c = db.cases.find((x) => x.id === id);
  if (!c) return <p className="text-sm text-muted-foreground">This case is not on the desk.</p>;
  const regulator = seat === "regulator";
  const role = db.role;
  const editor = !regulator && canEdit(role);
  const caseTo = regulator
    ? "/insurance/regulator/institutions/$id"
    : "/insurance/partner/applications/$id";
  const tabs = regulator
    ? ([
        "Application",
        "Evidence",
        "Assessments",
        "Decision",
        "Eligibility record",
        "Audit history",
      ] as const)
    : CASE_TABS;
  return (
    <>
      {!regulator && <RoleBar />}
      <PageTitle
        title={c.name}
        subtitle={`${c.id} · ${c.type}`}
        actions={
          <>
            <StatusPill status={c.status} />
            <Button asChild size="sm" variant="outline">
              <Link
                to={
                  regulator
                    ? "/insurance/regulator/institutions"
                    : "/insurance/partner/applications"
                }
              >
                Back
              </Link>
            </Button>
          </>
        }
      />
      <div
        role="tablist"
        className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1"
      >
        {tabs.map((t) => (
          <Link
            key={t}
            to={caseTo}
            params={{ id: c.id }}
            search={{ tab: t }}
            role="tab"
            aria-selected={t === tab}
            className={
              t === tab
                ? "whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
                : "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
            }
          >
            {t}
          </Link>
        ))}
      </div>

      {tab === "Application" && (
        <Panel
          title="Application"
          actions={
            !regulator && (
              <>
                <Button
                  size="sm"
                  disabled={role !== "Institutional Intake Officer" || c.assigned}
                  onClick={() => report(assignCase(c.id))}
                >
                  Accept and assign
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={role !== "Institutional Intake Officer"}
                  onClick={() => report(markIncomplete(c.id))}
                >
                  Mark incomplete
                </Button>
                <ActionDialog
                  trigger="Declare conflict"
                  variant="outline"
                  title="Declare a conflict and step back"
                  fields={[{ kind: "textarea", key: "reason", label: "Describe the conflict" }]}
                  disabled={!editor}
                  onSubmit={(v) => declareConflict(c.id, v["reason"] ?? "")}
                />
              </>
            )
          }
        >
          <Definitions
            items={[
              ["Reference", c.id],
              ["Status", <StatusPill key="s" status={c.status} />],
              ["Classification", c.type],
              ["Jurisdiction", c.country],
              ["Submitted", c.submitted],
              ["Proposed activities", c.scope.join(", ")],
              ["Assignment", c.assigned ? "Assigned to specialist teams" : "Awaiting intake"],
              [
                "Evidence verified",
                `${c.docs.filter((d) => d.status === "Verified").length}/${c.docs.length}`,
              ],
              [
                "Assessments recorded",
                `${c.assess.filter((a) => a.status !== "Pending").length}/${c.assess.length}`,
              ],
              ["Conflict", c.conflict ? `Declared: ${c.conflictReason ?? ""}` : "None declared"],
            ]}
          />
        </Panel>
      )}

      {tab === "Evidence" && (
        <Panel
          title="Evidence verification register"
          description="Only the Regulatory Compliance Officer or Corporate Verification Officer records findings. Uploads are never verified automatically."
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Evidence", "Reference", "Version", "Status", ""]}
            rows={c.docs.map((d, i) => [
              <span key="n">
                <span className="font-medium">{d.name}</span>
                <span className="block text-xs text-muted-foreground">{d.note}</span>
              </span>,
              d.ref,
              d.version,
              <StatusPill key="s" status={d.status} />,
              regulator ? null : (
                <ActionDialog
                  key="f"
                  trigger="Record finding"
                  variant="outline"
                  title={d.name}
                  description="Opening this record is logged in the audit history."
                  fields={[
                    {
                      kind: "select",
                      key: "status",
                      label: "Finding",
                      options: EVIDENCE_STATUSES,
                      initial: d.status,
                    },
                    { kind: "textarea", key: "reason", label: "Reason" },
                  ]}
                  disabled={!canVerifyEvidence(role)}
                  onSubmit={(v) => {
                    viewEvidence(c.id, d.name);
                    return recordEvidence(
                      c.id,
                      i,
                      v["status"] as EvidenceStatus,
                      v["reason"] ?? "",
                    );
                  }}
                />
              ),
            ])}
          />
        </Panel>
      )}

      {tab === "Assessments" && (
        <Panel
          title="Assessment dossier"
          description="Each category has one reviewing role. A finding needs a no-conflict declaration, a 0 to 100 score and written reasons."
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Category", "Finding", "Score", "Reviewer", "Notes", ""]}
            rows={c.assess.map((a) => [
              a.name,
              <StatusPill key="s" status={a.status} />,
              a.score || "None",
              a.reviewer || `Needs ${CATEGORY_ROLE[a.name]}`,
              <span key="n" className="text-xs text-muted-foreground">
                {a.note}
              </span>,
              regulator ? null : (
                <ActionDialog
                  key="r"
                  trigger="Record finding"
                  variant="outline"
                  title={`${a.name} assessment`}
                  fields={[
                    {
                      kind: "check",
                      key: "noConflict",
                      label: "I have no material conflict with this institution.",
                    },
                    {
                      kind: "select",
                      key: "finding",
                      label: "Finding",
                      options: FINDINGS,
                      initial: a.status,
                    },
                    {
                      kind: "number",
                      key: "score",
                      label: "Score (0 to 100)",
                      initial: String(a.score || 0),
                    },
                    ...(a.name === "Financial"
                      ? ([
                          {
                            kind: "number",
                            key: "capital",
                            label: "Eligible capital",
                            initial: "100",
                          },
                          {
                            kind: "number",
                            key: "required",
                            label: "Required capital (not a statutory figure)",
                            initial: "80",
                          },
                          { kind: "number", key: "liquid", label: "Liquid assets", initial: "65" },
                          {
                            kind: "number",
                            key: "liabilities",
                            label: "Short-term liabilities",
                            initial: "40",
                          },
                        ] as const)
                      : []),
                    {
                      kind: "textarea",
                      key: "reason",
                      label: "Findings and reasoning",
                      initial: a.note,
                    },
                  ]}
                  disabled={role !== CATEGORY_ROLE[a.name]}
                  onSubmit={(v) =>
                    recordAssessment(c.id, a.name, {
                      finding: v["finding"] as Finding,
                      score: Number(v["score"]),
                      reason: v["reason"] ?? "",
                      noConflict: v["noConflict"] === "yes",
                      financial:
                        a.name === "Financial"
                          ? {
                              capital: Number(v["capital"]),
                              required: Number(v["required"]),
                              liquid: Number(v["liquid"]),
                              liabilities: Number(v["liabilities"]),
                            }
                          : undefined,
                    })
                  }
                />
              ),
            ])}
          />
        </Panel>
      )}

      {tab === "Information requests" && (
        <Panel
          title="Information requests"
          description="An open request blocks a positive decision."
          actions={
            <ActionDialog
              trigger="Raise request"
              title="Request more information"
              fields={[
                { kind: "textarea", key: "text", label: "Evidence or clarification needed" },
              ]}
              disabled={!editor}
              onSubmit={(v) => raiseRequest(c.id, v["text"] ?? "")}
            />
          }
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Request", "Status", ""]}
            rows={c.requests.map((r, i) => [
              <span key="t">
                {r.text}
                {r.resolution && (
                  <span className="block text-xs text-muted-foreground">
                    Resolved: {r.resolution}
                  </span>
                )}
              </span>,
              <StatusPill key="s" status={r.status} />,
              r.status === "Open" ? (
                <ActionDialog
                  key="r"
                  trigger="Resolve"
                  variant="outline"
                  title="Resolve the request"
                  fields={[
                    { kind: "textarea", key: "reason", label: "Reviewed response and reasoning" },
                  ]}
                  disabled={!editor}
                  onSubmit={(v) => resolveRequest(c.id, i, v["reason"] ?? "")}
                />
              ) : null,
            ])}
            empty="No requests on this case."
          />
        </Panel>
      )}

      {tab === "Decision" && (
        <Panel
          title="Independent eligibility decision"
          actions={
            !regulator && (
              <ActionDialog
                trigger="Issue decision"
                title="Independent decision"
                description="A positive outcome needs every mandatory record resolved. Rejection and suspension do not."
                fields={[
                  { kind: "select", key: "outcome", label: "Outcome", options: OUTCOMES },
                  { kind: "multi", key: "scope", label: "Approved activities", options: c.scope },
                  { kind: "textarea", key: "reason", label: "Reasons" },
                  { kind: "textarea", key: "conditions", label: "Conditions or restrictions" },
                  {
                    kind: "check",
                    key: "stepUp",
                    label: "I confirm this decision with my second sign-in step.",
                  },
                ]}
                disabled={role !== "Senior Compliance Approver"}
                onSubmit={(v, m) =>
                  issueDecision(c.id, {
                    outcome: v["outcome"] as Outcome,
                    scope: m["scope"] ?? [],
                    reason: v["reason"] ?? "",
                    conditions: v["conditions"] ?? "",
                    stepUp: v["stepUp"] === "yes",
                  })
                }
              />
            )
          }
        >
          <div className="mb-4 rounded-lg border bg-muted/60 px-4 py-3 text-sm">
            {readyForDecision(c)
              ? "Every mandatory record is resolved. A Senior Compliance Approver can decide."
              : "Positive decisions are locked: resolve the evidence, findings, conflicts and information requests first."}
          </div>
          <Definitions
            items={[
              ["Current status", <StatusPill key="s" status={c.status} />],
              [
                "Evidence verified",
                `${c.docs.filter((d) => d.status === "Verified" || d.status === "Not applicable").length}/${c.docs.length}`,
              ],
              [
                "Assessments resolved",
                `${c.assess.filter((a) => ["Pass", "Restricted", "Conditional"].includes(a.status)).length}/${c.assess.length}`,
              ],
              ["Decision authority", "Senior Compliance Approver"],
              [
                "Latest decision",
                c.decision ? `${c.decision.outcome}: ${c.decision.reason}` : "None yet",
              ],
              ["Earlier decisions", String(c.history.length)],
            ]}
          />
        </Panel>
      )}

      {tab === "Eligibility record" && (
        <Panel
          title="Insurance Eligibility Record"
          description="Participation eligibility on Beldium only. Not a licence, a policy, a capacity guarantee or a claims decision."
          actions={
            c.decision && (
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  downloadJson(`insurance-eligibility-${c.id}.json`, eligibilityRecord(c))
                }
              >
                Export record
              </Button>
            )
          }
        >
          {c.decision ? (
            <Definitions
              items={[
                ["Record", `IER-INS-${c.id.slice(-4)}`],
                ["Status", <StatusPill key="s" status={c.decision.outcome} />],
                ["Approved activities", c.decision.scope.join(", ") || "None"],
                [
                  "Restricted activities",
                  c.scope.filter((s) => !c.decision!.scope.includes(s)).join(", ") || "None",
                ],
                ["Conditions", c.decision.conditions || "None"],
                ["Jurisdiction", c.country],
                ["Decided", new Date(c.decision.date).toLocaleDateString()],
                ["Approver", c.decision.reviewer],
                [
                  "New business",
                  POSITIVE.includes(c.decision.outcome) && c.decision.scope.length
                    ? "Allowed in approved scope"
                    : "Not allowed",
                ],
                ["Existing policies", "Keep servicing"],
              ]}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              No eligibility record has been issued yet.
            </p>
          )}
        </Panel>
      )}

      {tab === "Audit history" && (
        <Panel title="Case audit history" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Time", "Role", "Action", "Detail"]}
            rows={db.audit
              .filter((a) => a.ref === c.id)
              .map((a) => [new Date(a.time).toLocaleString(), a.actor, a.action, a.detail])}
            empty="No actions on this case yet."
          />
        </Panel>
      )}
    </>
  );
}
