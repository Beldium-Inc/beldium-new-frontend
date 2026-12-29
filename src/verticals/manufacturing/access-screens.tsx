import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import {
  AUTHORITIES,
  CLASSIFICATIONS,
  PRELIMINARY_OUTCOMES,
  PROTECTIVE_ACTIONS,
  RECOMMENDATIONS,
  REVIEW_GATES,
  REVIEW_STAGE,
  STAGES,
  STAGE_FIELDS,
  accessAdmin,
  approveOptions,
  dossierComplete,
  isHead,
  stageDefault,
  validAccess,
  type Account,
  type Classification,
} from "@/shared/sectors/manufacturing/access";
import {
  APPROVER,
  COMPETENCY_OFFICER,
  HEAD,
  ROLES,
  type Role,
} from "@/shared/sectors/manufacturing/domain";
import {
  acceptInvitation,
  approveProfessional,
  createAssignment,
  decideInstitution,
  goToStage,
  issueInvitation,
  protectProfessional,
  recommendInstitution,
  recommendProfessional,
  requestEntitlement,
  requestRenewal,
  resumeEvidence,
  reviewAccessRequest,
  revokeInvitation,
  saveStage,
  submitAccessRequest,
  submitInstitution,
  submitMine,
  useAccess,
  useActing,
  useDesk,
  withdrawMine,
  type Result,
} from "@/shared/sectors/manufacturing/store";
import { OutOfScope, RoleBar, pickTab } from "./desk";
import {
  ActionDialog,
  DataTable,
  Definitions,
  Notice,
  PageTitle,
  Panel,
  StatusPill,
  TabBar,
  report,
} from "@/shared/sectors/manufacturing/ui";

// Professional access for manufacturing compliance personnel, ported from
// dist/access.js. The prototype's sign in, passwords and codes are left out:
// people sign in with their real Beldium account. Back end list items 94 to 97.

export const ACCESS_TABS = [
  "Applications",
  "Access requests",
  "Invitations",
  "External institutions",
  "Eligibility records",
  "Assignments",
  "Audit history",
] as const;

const ROLE_OPTIONS = [...ROLES];

// ---------------------------------------------------------------------------
// Professional access management (Head, competency officer, approver)

export function AccessManagement({ tab }: { tab: string }) {
  const db = useAccess();
  const acting = useActing();
  if (!accessAdmin(acting))
    return (
      <>
        <RoleBar />
        <OutOfScope />
      </>
    );
  const active = pickTab(tab, ACCESS_TABS);
  const head = isHead(acting);
  const name = (id: string) => db.accounts.find((a) => a.id === id)?.name ?? id;
  let table: React.ReactNode;
  if (active === "Applications")
    table = (
      <DataTable
        headers={["Professional", "Role", "Institution", "Status", ""]}
        rows={db.accounts
          .filter((a) => !a.externalAdmin)
          .map((a) => [
            <div key="n">
              <p className="font-medium">
                {a.name}
                {a.mine ? " (you)" : ""}
              </p>
              <p className="text-xs text-muted-foreground">{a.id}</p>
            </div>,
            a.role,
            a.institution || "Not supplied",
            <StatusPill key="s" status={a.status} />,
            <ProfessionalDialog key="o" account={a} acting={acting!} />,
          ])}
      />
    );
  else if (active === "Access requests")
    table = (
      <DataTable
        headers={["Request", "Proposed role", "Institution", "Status", ""]}
        empty="No access requests."
        rows={db.requests.map((r) => [
          <div key="n">
            <p className="font-medium">{r.name}</p>
            <p className="text-xs text-muted-foreground">
              {r.id} · {r.email}
            </p>
          </div>,
          r.role,
          r.institution,
          <StatusPill key="s" status={r.status} />,
          head && r.status === "Pending preliminary review" ? (
            <ActionDialog
              key="a"
              trigger="Review"
              variant="outline"
              title={`Preliminary review: ${r.name}`}
              description={`${r.classification} · ${r.discipline} · ${r.industry} years in manufacturing, ${r.inspection} in assessment. ${r.reason}`}
              submitLabel="Record preliminary decision"
              fields={[
                {
                  kind: "select",
                  key: "outcome",
                  label: "Preliminary decision",
                  options: [...PRELIMINARY_OUTCOMES],
                },
                { kind: "textarea", key: "reason", label: "Reason" },
              ]}
              onSubmit={(v) => reviewAccessRequest(r.id, v["outcome"] ?? "", v["reason"] ?? "")}
            />
          ) : (
            ""
          ),
        ])}
      />
    );
  else if (active === "Invitations")
    table = (
      <DataTable
        headers={["Invitation", "Proposed role", "Institution", "Status", ""]}
        empty="No invitations."
        rows={db.invitations.map((i) => [
          <div key="n">
            <p className="font-medium">{i.name}</p>
            <p className="text-xs text-muted-foreground">
              {i.id} · {i.email} · code {i.token} · expires {i.expiry}
            </p>
          </div>,
          i.role,
          i.institution,
          <StatusPill key="s" status={i.status} />,
          head && i.status === "Issued" ? (
            <Button
              key="r"
              size="sm"
              variant="outline"
              onClick={() => report(revokeInvitation(i.id))}
            >
              Revoke
            </Button>
          ) : (
            ""
          ),
        ])}
      />
    );
  else if (active === "External institutions")
    table = (
      <DataTable
        headers={["Institution", "Scope", "Status", ""]}
        empty="No external institutions."
        rows={db.institutions.map((x) => [
          <div key="n">
            <p className="font-medium">{x.name}</p>
            <p className="text-xs text-muted-foreground">
              {x.id} · {x.email} · {x.jurisdiction}
            </p>
          </div>,
          `${x.scope} · ${x.accreditation}`,
          <StatusPill key="s" status={x.status} />,
          head && x.status === "Pending assessment" ? (
            <ActionDialog
              key="a"
              trigger="Recommend"
              variant="outline"
              title={`Recommend ${x.name}`}
              submitLabel="Recommend institution approval"
              fields={[
                {
                  kind: "check",
                  key: "verified",
                  label: "Institutional identity, accreditation scope and independence verified.",
                },
                { kind: "textarea", key: "reason", label: "Independent findings" },
              ]}
              onSubmit={(v) =>
                recommendInstitution(x.id, v["verified"] === "yes", v["reason"] ?? "")
              }
            />
          ) : acting!.role === APPROVER && x.status === "Awaiting independent approval" ? (
            <ActionDialog
              key="a"
              trigger="Decide"
              variant="outline"
              title={`Decision: ${x.name}`}
              submitLabel="Issue institutional decision"
              fields={[
                {
                  kind: "select",
                  key: "outcome",
                  label: "Decision",
                  options: ["Approved", "Declined"],
                },
                { kind: "textarea", key: "reason", label: "Decision rationale" },
              ]}
              onSubmit={(v) =>
                decideInstitution(
                  x.id,
                  v["outcome"] === "Approved" ? "Approved" : "Declined",
                  v["reason"] ?? "",
                )
              }
            />
          ) : (
            ""
          ),
        ])}
      />
    );
  else if (active === "Eligibility records")
    table = (
      <DataTable
        headers={["Record", "Professional", "Authority", "Valid until", "Status"]}
        empty="No Professional Eligibility and Authority Records yet."
        rows={db.records.map((r) => [
          <div key="n">
            <p className="font-medium">{r.id}</p>
            <p className="text-xs text-muted-foreground">
              Version {r.version} · approved by {name(r.approver)}
            </p>
          </div>,
          `${r.name} · ${r.scope}`,
          `${r.authority} · ${r.jurisdiction}`,
          r.validUntil,
          <StatusPill key="s" status={r.status} />,
        ])}
      />
    );
  else if (active === "Assignments")
    table = (
      <DataTable
        headers={["Assignment", "Professional", "Facility", "Scope", "Status"]}
        rows={db.assignments.map((x) => [
          x.id,
          name(x.person),
          x.facility,
          `${x.category} · ${x.jurisdiction} · ${x.process} · ${x.material}`,
          <StatusPill key="s" status={x.status} />,
        ])}
      />
    );
  else
    table = (
      <DataTable
        headers={["When", "Action", "Target", "By", "Reason"]}
        empty="No access history yet."
        rows={db.history.map((h) => [
          new Date(h.time).toLocaleString("en-GB"),
          h.action,
          h.target,
          name(h.actor),
          h.reason,
        ])}
      />
    );
  return (
    <>
      <RoleBar />
      <PageTitle
        title="Professional access management"
        subtitle="Independent eligibility, nominations, invitations and assignment controls."
        actions={
          head && (
            <>
              <InviteDialog />
              {active === "Assignments" && <AssignmentDialog />}
            </>
          )
        }
      />
      <TabBar to="/manufacturing/partner/access" tabs={ACCESS_TABS} active={active} />
      <Panel title={active} bodyClassName="px-0 py-0">
        {table}
      </Panel>
    </>
  );
}

function InviteDialog() {
  return (
    <ActionDialog
      trigger="Issue invitation"
      title="Issue a professional invitation"
      description="Accepting an invitation lets the person apply. It gives no assessment authority. In practice mode nothing is emailed."
      submitLabel="Create invitation"
      fields={[
        { kind: "text", key: "name", label: "Professional name" },
        { kind: "text", key: "email", label: "Professional email" },
        {
          kind: "text",
          key: "institution",
          label: "Institution",
          initial: "Beldium Manufacturing Compliance",
        },
        {
          kind: "select",
          key: "classification",
          label: "Classification",
          options: [...CLASSIFICATIONS],
        },
        {
          kind: "select",
          key: "role",
          label: "Proposed role",
          options: ROLE_OPTIONS,
          initial: ROLES[5],
        },
        { kind: "text", key: "jurisdiction", label: "Jurisdiction", initial: "Nigeria" },
        { kind: "text", key: "scope", label: "Competency scope", initial: "Facility inspection" },
        {
          kind: "text",
          key: "authority",
          label: "Proposed authority",
          initial: "Technical recommendation only",
        },
        { kind: "date", key: "expiry", label: "Expiry date", initial: "2030-12-31" },
      ]}
      onSubmit={(v) =>
        issueInvitation({
          name: v["name"] ?? "",
          email: v["email"] ?? "",
          institution: v["institution"] ?? "",
          classification: (v["classification"] ?? CLASSIFICATIONS[0]) as Classification,
          role: (v["role"] ?? ROLES[5]) as Role,
          jurisdiction: v["jurisdiction"] ?? "",
          scope: v["scope"] ?? "",
          authority: v["authority"] ?? "",
          expiry: v["expiry"] ?? "",
        })
      }
    />
  );
}

function AssignmentDialog() {
  const db = useAccess();
  const desk = useDesk();
  const people = db.accounts.filter(
    (a) => validAccess(a) && !a.externalAdmin && a.role === "Industrial Facility Inspector",
  );
  return (
    <ActionDialog
      trigger="Create assignment"
      variant="outline"
      title="Create a scoped assessment assignment"
      description="The professional's approved jurisdiction, process and material must match, with no conflict of interest."
      submitLabel="Validate and assign"
      fields={[
        {
          kind: "select",
          key: "person",
          label: "Professional",
          options: people.map((p) => `${p.id} · ${p.name}`),
        },
        {
          kind: "select",
          key: "facility",
          label: "Facility",
          options: desk.facilities.map((f) => f.id),
        },
        { kind: "text", key: "jurisdiction", label: "Jurisdiction", initial: "Nigeria" },
        {
          kind: "text",
          key: "process",
          label: "Process competency",
          initial: "Lithium chemical manufacturing",
        },
        {
          kind: "text",
          key: "material",
          label: "Material competency",
          initial: "Verified lithium concentrate",
        },
        {
          kind: "select",
          key: "conflict",
          label: "Conflict-of-interest check",
          options: ["No conflict", "Conflict identified"],
        },
      ]}
      onSubmit={(v) =>
        createAssignment({
          person: (v["person"] ?? "").split(" · ")[0] ?? "",
          facility: v["facility"] ?? "",
          jurisdiction: v["jurisdiction"] ?? "",
          process: v["process"] ?? "",
          material: v["material"] ?? "",
          conflict: v["conflict"] ?? "",
        })
      }
    />
  );
}

/** The professional's dossier, with the review, decision or protective action the actor may take. */
function ProfessionalDialog({ account: x, acting }: { account: Account; acting: Account }) {
  const [open, setOpen] = React.useState(false);
  const canRecommend =
    [HEAD, COMPETENCY_OFFICER].includes(acting.role) &&
    x.id !== acting.id &&
    x.status === "Pending assessment";
  const canApprove =
    acting.role === APPROVER && x.id !== acting.id && x.status === "Awaiting independent approval";
  const canProtect =
    isHead(acting) &&
    x.id !== acting.id &&
    ["Approved", "Conditionally approved", "Suspended", "Expired"].includes(x.status);
  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Open
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{x.name}</DialogTitle>
            <DialogDescription>
              {x.id} · {x.role} · <StatusPill status={x.status} />
            </DialogDescription>
          </DialogHeader>
          <Definitions
            items={[
              ["Classification", x.classification],
              ["Institution", x.institution],
              ["Jurisdiction", x.jurisdiction],
              ["Process", x.process],
              ["Material", x.material],
              ["Application version", String(x.version)],
              ["Recommendation", x.recommendation],
              ["Reviewer", x.reviewer],
              ["Supervisor", x.supervisor],
              ["Valid until", x.validUntil],
              ["Outstanding request", x.request],
            ]}
          />
          <StageReview account={x} />
          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            {canRecommend && (
              <ActionDialog
                trigger="Record recommendation"
                title="Independent recommendation"
                description="Confirm each check against the evidence before recommending. A declared conflict blocks a recommendation."
                submitLabel="Record recommendation"
                fields={[
                  {
                    kind: "multi",
                    key: "gates",
                    label: "Verified independently",
                    options: [...REVIEW_GATES],
                  },
                  {
                    kind: "select",
                    key: "outcome",
                    label: "Recommendation",
                    options: [...RECOMMENDATIONS],
                  },
                  {
                    kind: "textarea",
                    key: "reason",
                    label: "Independent findings / evidence request",
                  },
                ]}
                onSubmit={(v, multi) => {
                  const r = recommendProfessional(
                    x.id,
                    v["outcome"] ?? "",
                    multi["gates"] ?? [],
                    v["reason"] ?? "",
                  );
                  if (r.ok) setOpen(false);
                  return r;
                }}
              />
            )}
            {canApprove && (
              <ActionDialog
                trigger="Issue decision"
                title="Independent professional decision"
                description="The approver cannot be the reviewer or the applicant. A conditional approval needs an approved supervisor."
                submitLabel="Issue decision"
                fields={[
                  {
                    kind: "select",
                    key: "outcome",
                    label: "Independent decision",
                    options: approveOptions(x),
                  },
                  {
                    kind: "select",
                    key: "authority",
                    label: "Authority and limitations",
                    options: [...AUTHORITIES],
                    initial: x.data[14]?.["authority"] ?? AUTHORITIES[0],
                  },
                  {
                    kind: "text",
                    key: "jurisdiction",
                    label: "Approved jurisdiction",
                    initial: x.jurisdiction,
                  },
                  {
                    kind: "date",
                    key: "validUntil",
                    label: "Eligibility valid until",
                    initial: "2030-12-31",
                  },
                  {
                    kind: "text",
                    key: "supervisor",
                    label: "Approved supervisor ID (needed if conditional)",
                  },
                  { kind: "textarea", key: "reason", label: "Independent decision rationale" },
                ]}
                onSubmit={(v) => {
                  const r = approveProfessional(x.id, {
                    outcome: v["outcome"] ?? "",
                    authority: v["authority"] ?? "",
                    jurisdiction: v["jurisdiction"] ?? "",
                    validUntil: v["validUntil"] ?? "",
                    supervisor: v["supervisor"] ?? "",
                    reason: v["reason"] ?? "",
                  });
                  if (r.ok) setOpen(false);
                  return r;
                }}
              />
            )}
            {canProtect && (
              <ActionDialog
                trigger="Protective action"
                variant="outline"
                title="Record a protective action"
                description="Ends this professional's access. Their assignments are flagged for reassignment and kept for the record."
                submitLabel="Record protective action"
                fields={[
                  {
                    kind: "select",
                    key: "outcome",
                    label: "Protective action",
                    options: [...PROTECTIVE_ACTIONS],
                  },
                  { kind: "textarea", key: "reason", label: "Reason or renewal evidence needed" },
                ]}
                onSubmit={(v) => {
                  const r = protectProfessional(x.id, v["outcome"] ?? "", v["reason"] ?? "");
                  if (r.ok) setOpen(false);
                  return r;
                }}
              />
            )}
            {!canRecommend && !canApprove && !canProtect && (
              <p className="text-xs text-muted-foreground">
                No action is open to the professional you are working as on this application.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function StageReview({ account }: { account: Account }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">Professional dossier</p>
      {STAGES.slice(0, REVIEW_STAGE).map((name, i) => {
        const d = account.data[i];
        return (
          <details key={name} className="rounded-lg border px-4 py-2">
            <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm">
              <span>
                {i + 1}. {name}
              </span>
              <StatusPill status={d ? "Submitted" : "Not supplied"} />
            </summary>
            {d && (
              <div className="pt-3">
                <Definitions
                  items={STAGE_FIELDS[i]!.map((f) => [
                    f.label,
                    f.kind === "check" ? (d[f.key] ? "Declared" : "Not declared") : d[f.key],
                  ])}
                />
              </div>
            )}
          </details>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The signed-in person's own professional access

export function MyProfessionalAccess() {
  const db = useAccess();
  const mine = db.accounts.find((a) => a.mine);
  if (!mine) return <Pathways />;
  if (mine.status === "Draft") return <Onboarding account={mine} />;
  return <Tracking account={mine} />;
}

function Pathways() {
  const { user } = useAuth();
  const me = {
    name: [user?.first_name, user?.last_name].filter(Boolean).join(" "),
    email: user?.email ?? "",
  };
  const [path, setPath] = React.useState<string | null>(null);
  const paths = [
    ["invite", "Authorised invitation", "Accept an invitation issued to you, using its code."],
    [
      "entitlement",
      "Existing Beldium professional",
      "Keep your Beldium identity and ask for manufacturing compliance entitlement.",
    ],
    [
      "request",
      "Independent assessor or auditor",
      "Ask for a preliminary review of your qualifications. Gives no access by itself.",
    ],
    [
      "external",
      "External assessment institution",
      "Submit your institution for eligibility review before it nominates professionals.",
    ],
  ] as const;
  return (
    <>
      <PageTitle
        title="My professional access"
        subtitle="Choose the pathway that fits your appointment. Signing in to Beldium does not by itself give manufacturing assessment authority."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {paths.map(([key, title, body]) => (
          <button
            key={key}
            type="button"
            onClick={() => setPath(key)}
            className={cn(
              "card-surface px-5 py-4 text-left transition-colors hover:border-primary/40",
              path === key && "border-primary",
            )}
          >
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{body}</p>
          </button>
        ))}
      </div>
      {path === "invite" && (
        <FormPanel
          title="Accept an invitation"
          description="Practice codes: BEL-MFG-2027 with invite@beldium.example, or BEL-ENG-2027 with engineer@beldium.example."
          submit="Validate invitation"
          fields={[
            ["token", "Invitation code"],
            ["email", "Invited email"],
          ]}
          onSubmit={(v) => acceptInvitation(v["token"] ?? "", v["email"] ?? "", me)}
        />
      )}
      {path === "entitlement" && (
        <FormPanel
          title="Request manufacturing compliance entitlement"
          description="Authority you hold in other sectors does not carry over. You complete the 16 stage professional application next."
          submit="Start entitlement application"
          fields={[
            ["role", "Requested role", ROLE_OPTIONS],
            ["institution", "Institution"],
            ["jurisdiction", "Jurisdiction", undefined, "Nigeria"],
            ["reason", "Sector evidence and reason", "textarea"],
          ]}
          onSubmit={(v) =>
            requestEntitlement(
              {
                role: (v["role"] ?? ROLES[5]) as Role,
                institution: v["institution"] ?? "",
                jurisdiction: v["jurisdiction"] ?? "",
                reason: v["reason"] ?? "",
              },
              me,
            )
          }
        />
      )}
      {path === "request" && (
        <FormPanel
          title="Request professional access"
          description="Goes to the Head of Manufacturing Compliance for preliminary review. If approved, you get an invitation."
          submit="Submit access request"
          fields={[
            ["name", "Name", undefined, me.name],
            ["email", "Email", undefined, me.email],
            ["institution", "Institutional affiliation"],
            ["classification", "Access classification", [...CLASSIFICATIONS]],
            ["role", "Proposed role", ROLE_OPTIONS],
            ["discipline", "Academic discipline"],
            ["industry", "Manufacturing experience (years)"],
            ["inspection", "Assessment experience (years)"],
            ["jurisdiction", "Jurisdiction", undefined, "Nigeria"],
            ["evidence", "CV or licence reference"],
            ["reason", "Professional profile and reason", "textarea"],
          ]}
          onSubmit={(v) =>
            submitAccessRequest({
              name: v["name"] ?? "",
              email: v["email"] ?? "",
              institution: v["institution"] ?? "",
              classification: (v["classification"] ?? CLASSIFICATIONS[0]) as Classification,
              role: (v["role"] ?? ROLES[5]) as Role,
              discipline: v["discipline"] ?? "",
              industry: v["industry"] ?? "",
              inspection: v["inspection"] ?? "",
              jurisdiction: v["jurisdiction"] ?? "",
              evidence: v["evidence"] ?? "",
              reason: v["reason"] ?? "",
            })
          }
        />
      )}
      {path === "external" && (
        <FormPanel
          title="External assessment institution"
          description="Institution eligibility is decided independently. It does not approve the professionals you later nominate."
          submit="Submit institution"
          fields={[
            ["name", "Institution name"],
            ["email", "Institutional email"],
            ["jurisdiction", "Registration jurisdiction", undefined, "Nigeria"],
            ["registration", "Registration document reference"],
            ["accreditation", "Accreditation or authorisation reference"],
            ["expiry", "Accreditation expiry", "date"],
            ["scope", "Assessment mandate"],
            ["technicalScope", "Technical competency scope"],
            ["independence", "Independence, staff competency and supporting evidence", "textarea"],
          ]}
          onSubmit={(v) =>
            submitInstitution({
              name: v["name"] ?? "",
              email: v["email"] ?? "",
              jurisdiction: v["jurisdiction"] ?? "",
              registration: v["registration"] ?? "",
              accreditation: v["accreditation"] ?? "",
              expiry: v["expiry"] ?? "",
              scope: v["scope"] ?? "",
              technicalScope: v["technicalScope"] ?? "",
              independence: v["independence"] ?? "",
            })
          }
        />
      )}
    </>
  );
}

type FormField = [
  key: string,
  label: string,
  kind?: "textarea" | "date" | readonly string[] | undefined,
  initial?: string,
];

function FormPanel({
  title,
  description,
  submit,
  fields,
  onSubmit,
}: {
  title: string;
  description: string;
  submit: string;
  fields: FormField[];
  onSubmit: (v: Record<string, string>) => Result;
}) {
  const [values, setValues] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(
      fields.map(([k, , kind, initial]) => [
        k,
        initial ?? (Array.isArray(kind) ? (kind[0] ?? "") : ""),
      ]),
    ),
  );
  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));
  return (
    <Panel title={title} description={description}>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          report(onSubmit(values));
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(([k, label, kind]) => {
            const id = `mfg-path-${k}`;
            return (
              <div key={k} className={cn("space-y-2", kind === "textarea" && "sm:col-span-2")}>
                <Label htmlFor={id}>{label}</Label>
                {kind === "textarea" ? (
                  <Textarea
                    id={id}
                    value={values[k] ?? ""}
                    onChange={(e) => set(k, e.target.value)}
                  />
                ) : Array.isArray(kind) ? (
                  <Select value={values[k] ?? ""} onValueChange={(v) => set(k, v)}>
                    <SelectTrigger id={id}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {kind.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={id}
                    type={kind === "date" ? "date" : "text"}
                    value={values[k] ?? ""}
                    onChange={(e) => set(k, e.target.value)}
                  />
                )}
              </div>
            );
          })}
        </div>
        <Button type="submit" size="sm">
          {submit}
        </Button>
      </form>
    </Panel>
  );
}

function Onboarding({ account: a }: { account: Account }) {
  const i = Math.min(REVIEW_STAGE, Math.max(0, a.stage));
  const completed = STAGES.filter((_, j) => !!a.data[j]).length;
  return (
    <>
      <PageTitle
        title="Professional onboarding"
        subtitle={`${a.name} · ${a.role}. Saved stages stay in this browser until the API exists.`}
        actions={
          <Button size="sm" variant="outline" onClick={withdrawMine}>
            Withdraw application
          </Button>
        }
      />
      <div className="space-y-2">
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full bg-primary"
            style={{ width: `${Math.round((completed / STAGES.length) * 100)}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Stage {i + 1} of {STAGES.length} · {completed} stages saved
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <ol className="card-surface space-y-1 p-3">
          {STAGES.map((name, j) => {
            const done = !!a.data[j];
            const locked = j > a.stage && !done;
            return (
              <li key={name}>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => goToStage(j)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors",
                    j === i ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                    locked && "cursor-not-allowed opacity-50",
                  )}
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px]">
                    {done ? "✓" : j + 1}
                  </span>
                  <span>{name}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {i === REVIEW_STAGE ? (
          <ReviewStage account={a} />
        ) : (
          <StageForm key={i} account={a} index={i} />
        )}
      </div>
    </>
  );
}

function StageForm({ account: a, index: i }: { account: Account; index: number }) {
  const fields = STAGE_FIELDS[i]!;
  const [values, setValues] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(
      fields
        .filter((f) => f.kind !== "readonly")
        .map((f) => [
          f.key,
          a.data[i]?.[f.key] ??
            (f.kind === "check"
              ? ""
              : stageDefault(a, f.key) || (f.kind === "select" ? (f.options?.[0] ?? "") : "")),
        ]),
    ),
  );
  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));
  const note =
    i === 11
      ? "Evidence references are reference numbers only. File uploads come with the API."
      : i === 2
        ? "Your proposed role comes from your invitation or entitlement request. It is not approved authority."
        : null;
  return (
    <Panel title={STAGES[i]} description={note ?? undefined}>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (report(saveStage(values))) window.scrollTo({ top: 0 });
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((f) => {
            const id = `mfg-stage-${f.key}`;
            if (f.kind === "readonly")
              return (
                <div key={f.key}>
                  <p className="text-xs text-muted-foreground">{f.label}</p>
                  <p className="mt-0.5 text-sm font-medium">{stageDefault(a, f.key)}</p>
                </div>
              );
            if (f.kind === "check")
              return (
                <div key={f.key} className="flex items-start gap-3 sm:col-span-2">
                  <Checkbox
                    id={id}
                    checked={values[f.key] === "yes"}
                    onCheckedChange={(v) => set(f.key, v === true ? "yes" : "")}
                  />
                  <Label htmlFor={id} className="leading-relaxed">
                    {f.label}
                  </Label>
                </div>
              );
            return (
              <div
                key={f.key}
                className={cn("space-y-2", f.kind === "textarea" && "sm:col-span-2")}
              >
                <Label htmlFor={id}>{f.label}</Label>
                {f.kind === "textarea" ? (
                  <Textarea
                    id={id}
                    value={values[f.key] ?? ""}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                ) : f.kind === "select" ? (
                  <Select value={values[f.key] ?? ""} onValueChange={(v) => set(f.key, v)}>
                    <SelectTrigger id={id}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {f.options!.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={id}
                    type={f.kind}
                    value={values[f.key] ?? ""}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          {i > 0 && (
            <Button type="button" size="sm" variant="outline" onClick={() => goToStage(i - 1)}>
              Previous stage
            </Button>
          )}
          <Button type="submit" size="sm">
            Save and continue
          </Button>
        </div>
      </form>
    </Panel>
  );
}

function ReviewStage({ account: a }: { account: Account }) {
  const [confirmed, setConfirmed] = React.useState(false);
  return (
    <Panel
      title="Review and final submission"
      description="Submitted evidence stays unverified until it is independently assessed."
    >
      <div className="space-y-5">
        <StageReview account={a} />
        {!dossierComplete(a) && (
          <Notice tone="danger">Complete every stage before you submit.</Notice>
        )}
        <div className="flex items-start gap-3">
          <Checkbox
            id="mfg-confirm"
            checked={confirmed}
            onCheckedChange={(v) => setConfirmed(v === true)}
          />
          <Label htmlFor="mfg-confirm" className="leading-relaxed">
            The details are accurate and I submit them for independent professional assessment.
          </Label>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => goToStage(REVIEW_STAGE - 1)}
          >
            Previous stage
          </Button>
          <Button size="sm" onClick={() => report(submitMine(confirmed))}>
            Submit for independent review
          </Button>
        </div>
      </div>
    </Panel>
  );
}

function Tracking({ account: a }: { account: Account }) {
  const db = useAccess();
  const rec = db.records.find((r) => r.person === a.id);
  const active = validAccess(a);
  return (
    <>
      <PageTitle
        title="Professional access status"
        subtitle="Independent verification and the scope of your manufacturing compliance entitlement."
      />
      <Panel
        title={a.name}
        actions={
          a.status === "Additional evidence required" ? (
            <Button size="sm" onClick={resumeEvidence}>
              Provide additional evidence
            </Button>
          ) : a.status === "Expired" || a.status === "Suspended" ? (
            <Button size="sm" onClick={requestRenewal}>
              Request renewal or reassessment
            </Button>
          ) : undefined
        }
      >
        <Definitions
          items={[
            ["Application", a.id],
            ["Institution", a.institution],
            ["Proposed role", a.role],
            ["Eligibility", <StatusPill key="s" status={a.status} />],
            [
              "Workspace entitlement",
              active ? "Active, within your approved scope" : "Not granted",
            ],
            ["Application version", String(a.version)],
            ["Jurisdiction", a.jurisdiction],
            ["Outstanding request", a.request || "None"],
            ["Authority record", rec?.id],
            ["Approved authority", rec?.authority],
            ["Valid until", rec?.validUntil],
          ]}
        />
      </Panel>
      <Notice>
        Signing in, accepting an invitation or submitting documents does not by itself establish
        assessment or approval authority. In practice mode, switch the Working as picker on
        Professional access to the Head, the reviewer and the approver to see how your application
        moves.
      </Notice>
    </>
  );
}
