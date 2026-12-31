import { Link } from "@tanstack/react-router";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  allowedNav,
  inScope,
  validAccess,
  type Account,
} from "@/shared/sectors/manufacturing/access";
import {
  APPLICATION_TAB_STATUSES,
  CAPACITY_LABELS,
  DECISION_OUTCOMES,
  DOSSIER,
  HEAD,
  INSTITUTION_TAB_REGISTER,
  OUTCOMES,
  SECTIONS,
  TX_AUTHORITIES,
  TX_FACILITIES,
  TX_MATERIALS,
  availableInput,
  effectiveInput,
  num,
  type Capacity,
  type Rec,
  type RegisterKey,
} from "@/shared/sectors/manufacturing/domain";
import {
  checkReadiness,
  createMonitoring,
  issueEligibilityDecision,
  issueInvitation,
  markNotificationsRead,
  receiveApplication,
  recordOutcome,
  requestEvidence,
  resetPractice,
  saveCapacity,
  saveConfig,
  setActingAs,
  submitAppeal,
  syncEvents,
  useAccess,
  useActing,
  useDesk,
} from "@/shared/sectors/manufacturing/store";
import {
  ActionDialog,
  DataTable,
  Definitions,
  Notice,
  PageTitle,
  Panel,
  Stat,
  StatusPill,
  TabBar,
  WorkingAs,
  report,
} from "@/shared/sectors/manufacturing/ui";

// The manufacturing compliance desk on the compliance site, ported from the
// Manufacturing Compliance Hub v3 prototype (dist/app.js and dist/access.js).
// Regulators see the same registers read only. Back end list items 92 onward.

export type Seat = "partner" | "regulator";

export const REGULATOR_INSTITUTION_TABS = [
  "Manufacturing Eligibility Records",
  "Institutional register",
  "Manufacturing facility register",
  "Production line register",
  "Manufacturing capability register",
  "Restricted institutions",
] as const;
export const REGULATOR_MONITORING_TABS = [
  "Institutional monitoring",
  "Corrective actions",
  "Restrictions and suspensions",
  "Expiring documentation",
  "Appeals and reinstatement",
] as const;

/** Reads a ?tab= value, falling back to the first tab the list allows. */
export function pickTab(tab: string | undefined, tabs: readonly string[]): string {
  return tab && tabs.includes(tab) ? tab : (tabs[0] ?? "");
}

/** The tabs of a section the acting professional may open. */
export function useSectionTabs(section: keyof typeof SECTIONS): readonly string[] {
  const acting = useActing();
  return allowedNav(acting)[section] ?? [];
}

function accountLabel(a: Account): string {
  const role = a.externalAdmin ? "External institution administrator" : a.role;
  const note = a.status === "Conditionally approved" ? " (supervised)" : "";
  return `${a.name}${a.mine ? " (you)" : ""} · ${role}${note}`;
}

/** Practice only: the professional the signed-in person works as. */
export function RoleBar() {
  const db = useAccess();
  const options = db.accounts
    .filter((a) => validAccess(a))
    .map((a) => ({ value: a.id, label: accountLabel(a) }));
  return (
    <WorkingAs
      value={db.actingAs}
      options={options}
      onChange={setActingAs}
      note="Practice only. Once the API exists, your role and scope come from your approved professional record."
    />
  );
}

export function OutOfScope() {
  return (
    <Panel title="Outside your authorised scope">
      <p className="text-sm text-muted-foreground">
        This part of the workspace is not delegated to the professional you are working as. Pick
        another person above, or open My professional access to see your own status.
      </p>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Registers

const FIELD_LABELS: Partial<Record<keyof Rec, string>> = {
  scope: "Scope",
  location: "Location",
  type: "Classification",
  risk: "Risk",
  owner: "Assigned to",
  date: "Date",
  detail: "Detail",
  requirement: "Requirement",
  finding: "Latest finding",
  evidence: "Linked evidence",
  version: "Version",
  issuer: "Issuer",
  issued: "Issued",
  expiry: "Expiry",
  due: "Due",
  actor: "Recorded by",
};

function RecordDialog({
  record,
  registerKey,
  readOnly,
  open,
  onOpenChange,
}: {
  record: Rec;
  registerKey: RegisterKey;
  readOnly: boolean;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const options = OUTCOMES[registerKey] ?? [];
  const [outcome, setOutcome] = React.useState<string>(options[0] ?? "");
  const [reason, setReason] = React.useState("");
  const [due, setDue] = React.useState("");
  const [evidenceReason, setEvidenceReason] = React.useState("");
  const items = (Object.keys(FIELD_LABELS) as (keyof Rec)[])
    .filter((k) => record[k] !== undefined && record[k] !== "")
    .map((k) => [FIELD_LABELS[k]!, String(record[k])] as [string, React.ReactNode]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{record.name}</DialogTitle>
          <DialogDescription>
            {record.id} · practice record · <StatusPill status={record.status} />
          </DialogDescription>
        </DialogHeader>
        <Definitions items={items} />
        {!readOnly && options.length > 0 && (
          <form
            className="space-y-4 border-t border-border pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (report(recordOutcome(registerKey, record.id, outcome, reason))) {
                setReason("");
                onOpenChange(false);
              }
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="mfg-outcome">Independent workflow outcome</Label>
              <Select value={outcome} onValueChange={setOutcome}>
                <SelectTrigger id="mfg-outcome">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {options.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mfg-reason">Findings, evidence reference and rationale</Label>
              <Textarea
                id="mfg-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="submit" size="sm">
                Save workflow outcome
              </Button>
            </DialogFooter>
          </form>
        )}
        {!readOnly && registerKey === "applications" && (
          <form
            className="space-y-4 border-t border-border pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (report(requestEvidence(record.id, evidenceReason, due))) {
                setEvidenceReason("");
                onOpenChange(false);
              }
            }}
          >
            <p className="text-sm font-semibold">Request additional evidence</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="mfg-ev-reason">Required evidence and reason</Label>
                <Textarea
                  id="mfg-ev-reason"
                  value={evidenceReason}
                  onChange={(e) => setEvidenceReason(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mfg-ev-due">Response deadline</Label>
                <Input
                  id="mfg-ev-due"
                  type="date"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" size="sm" variant="outline">
                Issue request
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** A searchable, filterable register (app.js listing and table). */
export function Register({
  title,
  description,
  items,
  registerKey,
  readOnly = false,
  scoped = true,
  actions,
}: {
  title: string;
  description?: string;
  items: Rec[];
  registerKey: RegisterKey;
  readOnly?: boolean;
  /** Filter rows to the acting professional's scope (partner seat). */
  scoped?: boolean;
  actions?: React.ReactNode;
}) {
  const acting = useActing();
  const db = useDesk();
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("All");
  const [openId, setOpenId] = React.useState<string | null>(null);
  const visible = scoped
    ? items.filter((x) => inScope(acting, registerKey, x, db.assessments))
    : items;
  const statuses = ["All", ...new Set(visible.map((x) => x.status))];
  const list = visible.filter(
    (x) =>
      (filter === "All" || x.status === filter) &&
      JSON.stringify(x).toLowerCase().includes(search.toLowerCase()),
  );
  const open = list.find((x) => x.id === openId) ?? visible.find((x) => x.id === openId);
  return (
    <Panel title={title} description={description} actions={actions} bodyClassName="px-0 py-0">
      <div className="flex flex-wrap gap-3 border-b border-border px-5 py-3">
        <Input
          aria-label="Search records"
          placeholder="Search records"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 w-full sm:w-64"
        />
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger aria-label="Filter status" className="h-9 w-full sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <DataTable
        headers={["Record", "Scope / location", "Status", "Risk / assignment", ""]}
        empty="No records match this view."
        rows={list.map((x) => [
          <div key="n">
            <p className="font-medium">{x.name}</p>
            <p className="text-xs text-muted-foreground">{x.id}</p>
          </div>,
          x.scope ?? x.location ?? x.type ?? "Manufacturing compliance",
          <StatusPill key="s" status={x.status} />,
          x.risk ?? x.owner ?? x.actor ?? "",
          <Button key="o" size="sm" variant="outline" onClick={() => setOpenId(x.id)}>
            Open
          </Button>,
        ])}
      />
      {open && (
        <RecordDialog
          key={open.id}
          record={open}
          registerKey={registerKey}
          readOnly={readOnly}
          open={!!openId}
          onOpenChange={(v) => !v && setOpenId(null)}
        />
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Overview

export function DeskOverview({ seat }: { seat: Seat }) {
  const db = useDesk();
  const acting = useActing();
  if (seat === "regulator") return <RegulatorOverview />;
  if (acting?.externalAdmin) return <InstitutionAdminOverview acting={acting} />;
  if (!validAccess(acting))
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  if (acting.role === "Internal Auditor")
    return (
      <>
        <RoleBar />
        <PageTitle
          title="Read-only audit workspace"
          subtitle="Your authorised audit scope is limited to audit records."
        />
        <Register title="Audit records" items={db.audit} registerKey="audit" readOnly />
      </>
    );
  if (acting.role !== HEAD) return <AssignedResponsibilities acting={acting} />;

  const b = "/manufacturing/partner";
  const verified = db.assessments.filter((x) => x.status === "Verified").length;
  return (
    <>
      <RoleBar />
      <PageTitle
        title="Compliance overview"
        subtitle="Independent manufacturing assessment, eligibility and industrial risk."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Institutional applications"
          value={db.applications.length}
          hint="Application intake"
          to={`${b}/applications`}
        />
        <Stat
          label="Pending assessments"
          value={db.assessments.filter((x) => x.status === "Under review").length}
          hint="Specialist workstreams"
          to={`${b}/assessments`}
        />
        <Stat
          label="Manufacturing facilities"
          value={db.facilities.length}
          hint="Independent inspections"
          to={`${b}/institutions`}
          search={{ tab: "Manufacturing facility register" }}
        />
        <Stat
          label="Eligibility decisions"
          value={db.decisions.length}
          hint="Scope-specific records"
          to={`${b}/institutions`}
          search={{ tab: "Manufacturing Eligibility Records" }}
        />
        <Stat
          label="Professional personnel"
          value={db.personnel.length}
          hint="Competency and authority"
          to={`${b}/institutions`}
          search={{ tab: "Professional personnel register" }}
        />
        <Stat
          label="Active restrictions"
          value={db.monitoring.filter((x) => x.status === "Restricted").length}
          hint="Affected activities only"
          to={`${b}/monitoring`}
          search={{ tab: "Restrictions and suspensions" }}
        />
        <Stat
          label="Available input capacity"
          value={`${num(availableInput(db.capacity))} MT`}
          hint="Monthly · input, not output"
          to={`${b}/assessments`}
          search={{ tab: "Production capacity assessment" }}
        />
        <Stat
          label="Corrective actions"
          value={db.corrective.filter((x) => x.status !== "Closed").length}
          hint="Independent closure required"
          to={`${b}/monitoring`}
          search={{ tab: "Corrective actions" }}
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Assessment progress">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Verified workstreams</span>
              <span className="font-medium">
                {verified} / {db.assessments.length}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary"
                style={{ width: `${(verified / Math.max(1, db.assessments.length)) * 100}%` }}
              />
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Restricted workstreams</span>
              <span className="font-medium">
                {db.assessments.filter((x) => x.status === "Restricted").length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Awaiting review</span>
              <span className="font-medium">
                {db.assessments.filter((x) => x.status === "Under review").length}
              </span>
            </div>
            <Button asChild size="sm">
              <Link
                to="/manufacturing/partner/assessments"
                search={{ tab: "Consolidated assessment dossiers" }}
              >
                View assessment dossiers
              </Link>
            </Button>
          </div>
        </Panel>
        <Panel title="Compliance alerts" actions={<NotificationsDialog />}>
          <ul className="space-y-3">
            {db.monitoring.slice(0, 3).map((x) => (
              <li key={x.id} className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{x.name}</p>
                  <p className="text-xs text-muted-foreground">{x.scope}</p>
                </div>
                <StatusPill status={x.status} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Register title="Recent applications" items={db.applications} registerKey="applications" />
    </>
  );
}

function NotificationsDialog() {
  const db = useDesk();
  const [open, setOpen] = React.useState(false);
  const unread = db.notifications.filter((n) => !n.read).length;
  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Notifications{unread ? ` (${unread})` : ""}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Notifications</DialogTitle>
          </DialogHeader>
          <ul className="space-y-3">
            {db.notifications.map((n, i) => (
              <li key={i} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                <div>
                  <p className="text-sm font-medium">{n.name}</p>
                  <p className="text-xs text-muted-foreground">{n.detail}</p>
                </div>
                <StatusPill status={n.read ? "Read" : "New"} />
              </li>
            ))}
          </ul>
          <DialogFooter>
            <Button
              size="sm"
              onClick={() => {
                markNotificationsRead();
                setOpen(false);
              }}
            >
              Mark all as read
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function AssignedResponsibilities({ acting }: { acting: Account }) {
  const db = useDesk();
  return (
    <>
      <RoleBar />
      <PageTitle
        title="Assigned responsibilities"
        subtitle="Your approved scope and assigned cases."
      />
      <Panel title="Professional eligibility">
        <Definitions
          items={[
            ["Role", acting.role],
            ["Institution", acting.institution],
            ["Jurisdiction", acting.jurisdiction],
            ["Process", acting.process],
            ["Material", acting.material],
            ["Eligibility", <StatusPill key="s" status={acting.status} />],
          ]}
        />
        {acting.status === "Conditionally approved" && (
          <div className="mt-4">
            <Notice>
              Supervised assessment. You can read your assigned records, but an independent approval
              is needed before you record an outcome.
            </Notice>
          </div>
        )}
      </Panel>
      <Register title="Authorised assessments" items={db.assessments} registerKey="assessments" />
    </>
  );
}

function InstitutionAdminOverview({ acting }: { acting: Account }) {
  const access = useAccess();
  const x = access.institutions.find((y) => y.id === acting.institutionId);
  return (
    <>
      <RoleBar />
      <PageTitle
        title="External assessment institution"
        subtitle="Institutional eligibility does not approve nominated inspectors automatically."
      />
      <Panel
        title={x?.name ?? acting.institution}
        actions={
          <ActionDialog
            trigger="Nominate professional"
            title="Nominate a professional"
            description="The nominee gets an invitation to apply. Their own eligibility is assessed independently."
            submitLabel="Create invitation"
            fields={[
              { kind: "text", key: "name", label: "Professional name" },
              { kind: "text", key: "email", label: "Professional email" },
              { kind: "text", key: "jurisdiction", label: "Jurisdiction", initial: "Nigeria" },
              {
                kind: "text",
                key: "scope",
                label: "Competency scope",
                initial: "Facility inspection",
              },
              { kind: "date", key: "expiry", label: "Invitation expiry", initial: "2030-12-31" },
            ]}
            onSubmit={(v) =>
              issueInvitation({
                name: v["name"] ?? "",
                email: v["email"] ?? "",
                institution: acting.institution,
                classification: "External assessment institution",
                role: "Industrial Facility Inspector",
                jurisdiction: v["jurisdiction"] ?? "",
                scope: v["scope"] ?? "",
                authority: "Technical recommendation only",
                expiry: v["expiry"] ?? "",
              })
            }
          />
        }
      >
        <Definitions
          items={[
            ["Eligibility", x ? <StatusPill key="s" status={x.status} /> : "Not found"],
            ["Approved scope", x?.scope],
            ["Jurisdiction", x?.jurisdiction],
            ["Accreditation", x?.accreditation],
          ]}
        />
      </Panel>
      <Panel title="Professional nominations" bodyClassName="px-0 py-0">
        <DataTable
          headers={["Name", "Email", "Invitation code", "Status"]}
          empty="No nominations yet."
          rows={access.invitations
            .filter((i) => i.institution === acting.institution)
            .map((i) => [i.name, i.email, i.token, <StatusPill key="s" status={i.status} />])}
        />
      </Panel>
      <Panel title="Assigned personnel" bodyClassName="px-0 py-0">
        <DataTable
          headers={["Name", "Role", "Status"]}
          empty="No personnel yet."
          rows={access.accounts
            .filter((a) => a.institution === acting.institution && !a.externalAdmin)
            .map((a) => [a.name, a.role, <StatusPill key="s" status={a.status} />])}
        />
      </Panel>
    </>
  );
}

function RegulatorOverview() {
  const db = useDesk();
  const b = "/manufacturing/regulator";
  return (
    <>
      <PageTitle
        title="Manufacturing oversight"
        subtitle="Read only: eligibility records, restrictions and monitoring."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Eligibility records"
          value={db.decisions.length}
          to={`${b}/institutions`}
          search={{ tab: "Manufacturing Eligibility Records" }}
        />
        <Stat
          label="Institutions on record"
          value={db.applications.length}
          to={`${b}/institutions`}
          search={{ tab: "Institutional register" }}
        />
        <Stat
          label="Active restrictions"
          value={db.monitoring.filter((x) => x.status === "Restricted").length}
          to={`${b}/monitoring`}
          search={{ tab: "Restrictions and suspensions" }}
        />
        <Stat
          label="Open corrective actions"
          value={db.corrective.filter((x) => x.status !== "Closed").length}
          to={`${b}/monitoring`}
          search={{ tab: "Corrective actions" }}
        />
      </div>
      <Register
        title="Manufacturing Eligibility Records"
        items={db.decisions}
        registerKey="decisions"
        readOnly
        scoped={false}
      />
    </>
  );
}

// ---------------------------------------------------------------------------
// Applications

export function DeskApplications({ tab }: { tab: string }) {
  const db = useDesk();
  const tabs = useSectionTabs("Applications");
  if (!tabs.length)
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  const active = pickTab(tab, tabs);
  const statuses = APPLICATION_TAB_STATUSES[active];
  const showRequests = active === "Additional information requests" && db.requests.length > 0;
  return (
    <>
      <RoleBar />
      <TabBar to="/manufacturing/partner/applications" tabs={tabs} active={active} />
      <PageTitle
        title={active}
        subtitle="Applications received from the Manufacturing Hub. Completeness does not establish eligibility."
        actions={
          <ActionDialog
            trigger="Receive practice application"
            title="Receive a practice application"
            description="Stands in for a submission from the Manufacturing Hub, which is not built yet."
            submitLabel="Receive application"
            fields={[
              { kind: "text", key: "name", label: "Institution name" },
              { kind: "text", key: "location", label: "Jurisdiction / location" },
              { kind: "text", key: "type", label: "Manufacturing classification" },
            ]}
            onSubmit={(v) =>
              receiveApplication({
                name: v["name"] ?? "",
                location: v["location"] ?? "",
                type: v["type"] ?? "",
              })
            }
          />
        }
      />
      {showRequests ? (
        <Register title={active} items={db.requests} registerKey="requests" />
      ) : (
        <Register
          title={active}
          items={db.applications.filter((x) => !statuses || statuses.includes(x.status))}
          registerKey="applications"
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Assessments

export function DeskAssessments({ tab }: { tab: string }) {
  const db = useDesk();
  const tabs = useSectionTabs("Assessments");
  if (!tabs.length)
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  const active = pickTab(tab, tabs);
  let body: React.ReactNode;
  if (active === "Production capacity assessment") body = <CapacityPage />;
  else if (active === "Consolidated assessment dossiers" || active === "Independent approvals")
    body = <DecisionPage title={active} />;
  else
    body = (
      <>
        <PageTitle
          title={active}
          subtitle={
            active === "Commercial readiness"
              ? "Independent finance and insurance referrals; no automatic purchasing authority."
              : "Review evidence, record findings and submit independent specialist recommendations."
          }
          actions={active === "Commercial readiness" ? <TransactionDialog /> : undefined}
        />
        <Register
          title={active}
          items={db.assessments.filter((x) => x.name === active)}
          registerKey="assessments"
        />
        <Register
          title="Linked evidence"
          description="Evidence packs for this assessment area."
          items={db.evidence.filter((e) =>
            db.assessments.some((a) => a.name === active && a.evidence === e.id),
          )}
          registerKey="evidence"
        />
      </>
    );
  return (
    <>
      <RoleBar />
      <TabBar to="/manufacturing/partner/assessments" tabs={tabs} active={active} />
      {body}
    </>
  );
}

function CapacityPage({ readOnly = false }: { readOnly?: boolean }) {
  const db = useDesk();
  const c = db.capacity;
  return (
    <>
      <PageTitle
        title="Production capacity assessment"
        subtitle="Installed, effective and available input capacity, kept apart from manufactured output."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Declared installed input" value={`${num(c.installed)} MT`} hint="Monthly" />
        <Stat label="Demonstrated input" value={`${num(c.demonstrated)} MT`} hint="Monthly" />
        <Stat
          label="Independent effective input"
          value={`${num(effectiveInput(c))} MT`}
          hint="Shared constraint applied"
        />
        <Stat label="Available input" value={`${num(availableInput(c))} MT`} hint="Monthly" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Capacity reconciliation" actions={!readOnly && <CapacityDialog />}>
          <Definitions
            items={[
              ["Shared equipment maximum", `${num(c.shared)} MT`],
              ["Existing commitments", `${num(c.committed)} MT`],
              ["Temporary reservations", `${num(c.reserved)} MT`],
              ["Commercial availability", `${num(availableInput(c))} MT`],
              ["Separate assessed output capacity", `${num(c.output)} MT/month`],
            ]}
          />
          <div className="mt-4">
            <Notice>
              Lines A1 and A2 share EQ-001. The effective total cannot exceed the shared equipment
              constraint, so line capacities are never added together.
            </Notice>
          </div>
        </Panel>
        <Panel
          title="Transaction readiness"
          description="Checks compatible material, verified facility and line, delegated authority, quality and independent financial and insurance readiness."
          actions={!readOnly && <TransactionDialog />}
        >
          <p className="text-sm text-muted-foreground">
            Available input is min(effective, shared) less commitments and reservations, never below
            zero.
          </p>
        </Panel>
      </div>
      <Register
        title="Production line dependencies"
        items={db.lines}
        registerKey="lines"
        readOnly={readOnly}
        scoped={!readOnly}
      />
    </>
  );
}

function CapacityDialog() {
  const db = useDesk();
  const [open, setOpen] = React.useState(false);
  const [values, setValues] = React.useState<Record<keyof Capacity, string>>(
    () =>
      Object.fromEntries(Object.entries(db.capacity).map(([k, v]) => [k, String(v)])) as Record<
        keyof Capacity,
        string
      >,
  );
  const [reason, setReason] = React.useState("");
  return (
    <>
      <Button
        size="sm"
        onClick={() => {
          setValues(
            Object.fromEntries(
              Object.entries(db.capacity).map(([k, v]) => [k, String(v)]),
            ) as Record<keyof Capacity, string>,
          );
          setReason("");
          setOpen(true);
        }}
      >
        Review capacity record
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Capacity assessment</DialogTitle>
            <DialogDescription>
              Effective input cannot exceed installed, demonstrated or shared capacity, and
              commitments plus reservations cannot exceed effective input.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const next = Object.fromEntries(
                Object.entries(values).map(([k, v]) => [k, Number(v)]),
              ) as Capacity;
              if (report(saveCapacity(next, reason))) setOpen(false);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {(Object.keys(CAPACITY_LABELS) as (keyof Capacity)[]).map((k) => (
                <div key={k} className="space-y-2">
                  <Label htmlFor={`mfg-cap-${k}`}>{CAPACITY_LABELS[k]}</Label>
                  <Input
                    id={`mfg-cap-${k}`}
                    type="number"
                    min={0}
                    value={values[k]}
                    onChange={(e) => setValues((p) => ({ ...p, [k]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor="mfg-cap-reason">Independent evidence and rationale</Label>
              <Textarea
                id="mfg-cap-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save capacity assessment</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function TransactionDialog() {
  const [open, setOpen] = React.useState(false);
  const [facility, setFacility] = React.useState<string>(TX_FACILITIES[0].id);
  const [material, setMaterial] = React.useState<string>(TX_MATERIALS[0]);
  const [quantity, setQuantity] = React.useState("1000");
  const [authority, setAuthority] = React.useState<string>(TX_AUTHORITIES[0]);
  const [checks, setChecks] = React.useState({ quality: false, finance: false, insurance: false });
  const [faults, setFaults] = React.useState<string[] | null>(null);
  const checkLabels = {
    quality: "Applicable quality evidence confirmed",
    finance: "Independent financial readiness confirmed",
    insurance: "Independent insurance readiness confirmed",
  } as const;
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setFaults(null);
          setOpen(true);
        }}
      >
        Validate transaction
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Transaction readiness assessment</DialogTitle>
            <DialogDescription>
              A practice check of the gates a manufacturing transaction must pass. Nothing is
              booked.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setFaults(
                checkReadiness({
                  facility,
                  material,
                  quantity: Number(quantity),
                  authority,
                  ...checks,
                }),
              );
            }}
          >
            <PickOne
              label="Facility"
              value={facility}
              onChange={setFacility}
              options={TX_FACILITIES.map((f) => ({ value: f.id, label: f.label }))}
            />
            <PickOne
              label="Input classification"
              value={material}
              onChange={setMaterial}
              options={TX_MATERIALS.map((m) => ({ value: m, label: m }))}
            />
            <PickOne
              label="Delegated authority"
              value={authority}
              onChange={setAuthority}
              options={TX_AUTHORITIES.map((m) => ({ value: m, label: m }))}
            />
            <div className="space-y-2">
              <Label htmlFor="mfg-tx-qty">Requested monthly input (MT)</Label>
              <Input
                id="mfg-tx-qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            {(Object.keys(checkLabels) as (keyof typeof checkLabels)[]).map((k) => (
              <div key={k} className="flex items-center gap-3">
                <Checkbox
                  id={`mfg-tx-${k}`}
                  checked={checks[k]}
                  onCheckedChange={(v) => setChecks((p) => ({ ...p, [k]: v === true }))}
                />
                <Label htmlFor={`mfg-tx-${k}`} className="font-normal">
                  {checkLabels[k]}
                </Label>
              </div>
            ))}
            {faults && (
              <Notice tone={faults.length ? "danger" : "neutral"}>
                <p className="font-semibold">
                  {faults.length ? "Not ready" : "Ready for a practice transaction"}
                </p>
                {faults.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {faults.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
              </Notice>
            )}
            <DialogFooter>
              <Button type="submit">Validate readiness</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function PickOne({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = `mfg-pick-${label.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function DecisionPage({ title, readOnly = false }: { title: string; readOnly?: boolean }) {
  const db = useDesk();
  return (
    <>
      <PageTitle
        title={title}
        subtitle="Consolidate specialist findings and issue independent, scope-specific eligibility decisions."
        actions={
          !readOnly && (
            <ActionDialog
              trigger="Review eligibility"
              title="Independent eligibility decision"
              description={`Decision scope: North facility, verified lines A1 and A2 and lithium concentrate capability only. East line B excluded. Not a statutory licence or mineral purchasing authority. Once the manufacturing service is live, this step asks for your second factor again.`}
              submitLabel="Issue eligibility record"
              fields={[
                {
                  kind: "select",
                  key: "outcome",
                  label: "Outcome",
                  options: [...DECISION_OUTCOMES],
                },
                { kind: "textarea", key: "reason", label: "Independent decision rationale" },
                {
                  kind: "check",
                  key: "confirm",
                  label: "I hold independent delegated approval authority for this case.",
                },
              ]}
              onSubmit={(v) =>
                issueEligibilityDecision(
                  v["outcome"] ?? "",
                  v["reason"] ?? "",
                  v["confirm"] === "yes",
                )
              }
            />
          )
        }
      />
      <Panel title={`Dossier ${DOSSIER.application}`}>
        <Definitions
          items={[
            ["Institution", DOSSIER.institution],
            ["Approved facility candidate", DOSSIER.approvedScope],
            ["Restricted scope", DOSSIER.restrictedScope],
            ["Effective input capacity", `${num(effectiveInput(db.capacity))} MT/month`],
            ["Purchasing eligibility", "Separate Marketplace Compliance assessment required"],
          ]}
        />
        <div className="mt-4">
          <Notice>
            Only independently verified scope may be activated. Restricted areas stay excluded.
            {!readOnly &&
              " Approved and Conditionally approved wait until every check passes. Restricted, Deferred and Declined can be given at any point, with a written rationale."}
          </Notice>
        </div>
      </Panel>
      <Register
        title="Manufacturing Eligibility Records"
        items={db.decisions}
        registerKey="decisions"
        readOnly
        scoped={!readOnly}
      />
      {!readOnly && (
        <Register title="Specialist workstreams" items={db.assessments} registerKey="assessments" />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Institutions

export function DeskInstitutions({ seat, tab }: { seat: Seat; tab: string }) {
  const db = useDesk();
  const partnerTabs = useSectionTabs("Institutions");
  const regulator = seat === "regulator";
  const tabs = regulator ? REGULATOR_INSTITUTION_TABS : partnerTabs;
  if (!tabs.length)
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  const active = pickTab(tab, tabs);
  let body: React.ReactNode;
  if (active === "Manufacturing capacity register") body = <CapacityPage readOnly={regulator} />;
  else if (
    active === "Manufacturing Eligibility Records" ||
    active === "Historical eligibility decisions"
  )
    body = (
      <DecisionPage
        title={active}
        readOnly={regulator || active === "Historical eligibility decisions"}
      />
    );
  else {
    const key = INSTITUTION_TAB_REGISTER[active] ?? "applications";
    let records = db[key];
    if (active === "Approved institutions")
      records = records.filter((x) => x.status === "Approved");
    if (active === "Conditionally approved institutions")
      records = records.filter((x) => x.status === "Conditionally approved");
    if (active === "Restricted institutions")
      records = records.filter((x) => x.status === "Restricted");
    body = (
      <>
        <PageTitle title={active} subtitle="Manufacturing assessment records and approved scope." />
        <Register
          title={active}
          items={records}
          registerKey={key}
          readOnly={regulator}
          scoped={!regulator}
        />
      </>
    );
  }
  return (
    <>
      {!regulator && <RoleBar />}
      <TabBar to={`/manufacturing/${seat}/institutions`} tabs={tabs} active={active} />
      {body}
    </>
  );
}

// ---------------------------------------------------------------------------
// Monitoring

export function DeskMonitoring({ seat, tab }: { seat: Seat; tab: string }) {
  const db = useDesk();
  const partnerTabs = useSectionTabs("Monitoring");
  const regulator = seat === "regulator";
  const tabs = regulator ? REGULATOR_MONITORING_TABS : partnerTabs;
  if (!tabs.length)
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  const active = pickTab(tab, tabs);
  const monitoringFields = [
    { kind: "text" as const, key: "name", label: "Title" },
    { kind: "text" as const, key: "scope", label: "Affected record / scope" },
    {
      kind: "select" as const,
      key: "risk",
      label: "Risk",
      options: ["Low risk", "Medium risk", "High risk"],
    },
    { kind: "textarea" as const, key: "detail", label: "Findings and required action" },
  ];
  const create = (key: "monitoring" | "corrective") => (v: Record<string, string>) =>
    createMonitoring(key, {
      name: v["name"] ?? "",
      scope: v["scope"] ?? "",
      risk: v["risk"] ?? "",
      detail: v["detail"] ?? "",
    });
  let body: React.ReactNode;
  if (active === "Production capacity monitoring") body = <CapacityPage readOnly={regulator} />;
  else if (active === "Corrective actions")
    body = (
      <>
        <PageTitle
          title="Corrective actions"
          subtitle="Deficiencies, remediation evidence, independent review and closure."
          actions={
            !regulator && (
              <ActionDialog
                trigger="Create corrective action"
                title="Record a corrective action"
                submitLabel="Save record"
                fields={monitoringFields}
                onSubmit={create("corrective")}
              />
            )
          }
        />
        <Register
          title="Corrective actions"
          items={db.corrective}
          registerKey="corrective"
          readOnly={regulator}
          scoped={!regulator}
        />
      </>
    );
  else if (active === "Appeals and reinstatement")
    body = (
      <>
        <PageTitle
          title="Appeals and reinstatement"
          subtitle="Independent reconsideration and authorised reinstatement."
          actions={
            !regulator && (
              <ActionDialog
                trigger="Submit appeal"
                title="Independent reconsideration"
                submitLabel="Submit reconsideration"
                fields={[
                  { kind: "text", key: "scope", label: "Decision or restriction reference" },
                  { kind: "textarea", key: "detail", label: "Grounds and evidence" },
                ]}
                onSubmit={(v) => submitAppeal(v["scope"] ?? "", v["detail"] ?? "")}
              />
            )
          }
        />
        <Register
          title="Appeals"
          items={db.appeals}
          registerKey="appeals"
          readOnly={regulator}
          scoped={!regulator}
        />
      </>
    );
  else {
    const records =
      active === "Restrictions and suspensions"
        ? db.monitoring.filter((x) => x.status === "Restricted")
        : active === "Expiring documentation"
          ? db.monitoring.filter((x) => x.status === "Expiring")
          : db.monitoring;
    body = (
      <>
        <PageTitle
          title={active}
          subtitle="Changes, deficiencies, expiry and independent restrictions."
          actions={
            !regulator && (
              <ActionDialog
                trigger="Record monitoring event"
                title="Record a monitoring event"
                submitLabel="Save record"
                fields={monitoringFields}
                onSubmit={create("monitoring")}
              />
            )
          }
        />
        <Register
          title={active}
          items={records}
          registerKey="monitoring"
          readOnly={regulator}
          scoped={!regulator}
        />
      </>
    );
  }
  return (
    <>
      {!regulator && <RoleBar />}
      <TabBar to={`/manufacturing/${seat}/monitoring`} tabs={tabs} active={active} />
      {body}
    </>
  );
}

// ---------------------------------------------------------------------------
// Settings

const PERSONAL_TABS = [
  "Personal profile",
  "Professional qualifications",
  "Institutional appointments",
  "Professional eligibility",
  "Supporting evidence",
  "Delegated authority",
  "Security",
];

export function DeskSettings({ tab }: { tab: string }) {
  const db = useDesk();
  const access = useAccess();
  const acting = useActing();
  const tabs = useSectionTabs("Settings");
  if (!tabs.length || !acting)
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  const active = pickTab(tab, tabs);
  let body: React.ReactNode;
  if (active === "Audit records")
    body = (
      <>
        <PageTitle
          title="Audit records"
          subtitle="Practice audit trail. The API must keep a tamper-resistant audit on the server."
        />
        <Register
          title="Audit records"
          items={db.audit}
          registerKey="audit"
          readOnly
          scoped={false}
        />
      </>
    );
  else if (active === "Integration management")
    body = (
      <>
        <PageTitle
          title="Integration management"
          subtitle="Practice event outbox; no other Beldium environment is connected."
          actions={
            <Button size="sm" onClick={() => report(syncEvents())}>
              Mark events synchronised
            </Button>
          }
        />
        <Register
          title="Integration events"
          items={db.events}
          registerKey="events"
          readOnly
          scoped={false}
        />
      </>
    );
  else if (active === "Evidence requirement libraries")
    body = (
      <>
        <PageTitle title={active} subtitle="Evidence requirement and provenance register." />
        <Register title="Evidence register" items={db.evidence} registerKey="evidence" />
      </>
    );
  else if (active === "Notifications")
    body = (
      <>
        <PageTitle
          title="Notifications"
          subtitle="Review notifications and mark them read."
          actions={<NotificationsDialog />}
        />
        <Panel title="Notification preferences">
          <p className="text-sm text-muted-foreground">
            Application, assessment, eligibility, monitoring and restriction alerts are on. Delivery
            settings come with the API.
          </p>
        </Panel>
      </>
    );
  else if (active === "Assigned assessments")
    body = (
      <>
        <PageTitle
          title="Assigned assessments"
          subtitle="Approved assignments within your competency and jurisdiction."
        />
        <Panel title="Assignments" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Assignment", "Facility", "Category", "Status"]}
            empty="No facility assignments recorded for you."
            rows={access.assignments
              .filter((x) => x.person === acting.id)
              .map((x) => [x.id, x.facility, x.category, <StatusPill key="s" status={x.status} />])}
          />
        </Panel>
      </>
    );
  else if (PERSONAL_TABS.includes(active)) {
    const rec = access.records.find((r) => r.person === acting.id);
    body = (
      <>
        <PageTitle
          title={active}
          subtitle="Your independently approved profile and delegated scope."
        />
        <Panel
          title="Professional record"
          actions={
            <Button asChild size="sm" variant="outline">
              <Link to="/manufacturing/partner/professional">View my professional access</Link>
            </Button>
          }
        >
          <Definitions
            items={[
              ["Identity", acting.id],
              ["Name", acting.name],
              ["Institution", acting.institution],
              ["Professional role", acting.role],
              ["Eligibility", <StatusPill key="s" status={acting.status} />],
              ["Jurisdiction", acting.jurisdiction],
              ["Manufacturing process", acting.process],
              ["Material scope", acting.material],
              ["Authority", rec?.authority ?? "Practice role; no live authority"],
              ["Valid until", rec?.validUntil ?? acting.validUntil ?? "Practice"],
            ]}
          />
        </Panel>
        {active === "Security" && (
          <Panel title="Two step sign in">
            <p className="text-sm text-muted-foreground">
              Set up or change your authenticator app on the{" "}
              <Link to="/manufacturing/security" className="font-medium text-brand underline">
                Security page
              </Link>
              .
            </p>
          </Panel>
        )}
      </>
    );
  } else
    body = (
      <>
        <PageTitle
          title={active}
          subtitle="Governance configuration notes. Enforcement comes from the API."
        />
        <ConfigPanel tab={active} value={db.config[active] ?? ""} />
      </>
    );
  return (
    <>
      <RoleBar />
      <TabBar to="/manufacturing/partner/settings" tabs={tabs} active={active} />
      {body}
      {acting.role === HEAD && (
        <Panel title="Practice data">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Put every practice record in this browser back to its starting state.
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                resetPractice();
                report({ ok: true, message: "Practice data reset" });
              }}
            >
              Reset practice data
            </Button>
          </div>
        </Panel>
      )}
    </>
  );
}

function ConfigPanel({ tab, value }: { tab: string; value: string }) {
  const [text, setText] = React.useState(value);
  React.useEffect(() => setText(value), [value, tab]);
  return (
    <Panel title={tab}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          report(saveConfig(tab, text));
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="mfg-config">Configuration notes and criteria</Label>
          <Textarea
            id="mfg-config"
            value={text}
            placeholder="Policy, scope, jurisdiction or workflow requirements"
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <Button type="submit" size="sm">
          Save configuration
        </Button>
      </form>
    </Panel>
  );
}
