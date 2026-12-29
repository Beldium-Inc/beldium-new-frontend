import { useNavigate } from "@tanstack/react-router";
import * as React from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { cn } from "@/lib/utils";
import {
  ENTITLEMENT_FIELDS,
  ENTITLEMENT_OUTCOMES,
  routeProfessional,
  stagesFor,
  verification,
  type AccessApplication,
} from "./access";
import { STAFF, amount, banks } from "./model";
import {
  checkInvitation,
  decideEntitlement,
  issueInvitation,
  linkInvitation,
  registerInvitation,
  requestEntitlement,
  reviewApplication,
  saveOnboarding,
  useActing,
  usePractice,
  type Acting,
  type InvitationCheck,
  type Seat,
} from "./store";
import {
  ActionDialog,
  DataTable,
  Definitions,
  Notice,
  Panel,
  StatusPill,
  TabBar,
  report,
  type DialogField,
} from "./ui";

// Professional access on the Marketplace Compliance Hub, ported from the
// prototype's dist/access-ui.mjs. There is no practice sign-in: the Working as
// picker chooses the identity, and invitations, onboarding, independent
// verification, PEAR-MC decisions and bank assessment entitlement all happen
// here. Demo passwords and codes are not ported; privileged decisions take a
// simulated step-up confirmation.

const TO = "/marketplace/desk/access";

function tabsFor(acting: Acting): string[] {
  const permission = acting.context?.permission ?? "";
  const tabs: string[] = [];
  if (acting.mode === "admin") tabs.push("Administration");
  if (acting.mode === "entitlement" || (acting.mode === "admin" && permission === "govern"))
    tabs.push("Entitlement");
  tabs.push("My access", "Accept invitation");
  if (acting.mode === "admin") tabs.push("Access audit");
  return tabs;
}

export function ProfessionalAccess({ seat, tab }: { seat: Seat; tab: string }) {
  const acting = useActing(seat);
  const tabs = tabsFor(acting);
  const active = tab && tabs.includes(tab) ? tab : tabs[0]!;
  return (
    <div className="space-y-6">
      <TabBar to={TO} tabs={tabs} active={active} />
      {active === "Administration" && <Administration seat={seat} />}
      {active === "Entitlement" && <EntitlementPanel seat={seat} />}
      {active === "My access" && <MyAccess seat={seat} />}
      {active === "Accept invitation" && <AcceptInvitation seat={seat} />}
      {active === "Access audit" && <AccessAudit seat={seat} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// My access: status, verified appointments and onboarding

function MyAccess({ seat }: { seat: Seat }) {
  const p = usePractice();
  const acting = useActing(seat);
  const account = p.access.accounts[acting.account];
  const apps = Object.values(p.access.applications).filter((x) => x.id === acting.account);
  const editable = apps.find((x) =>
    ["Draft", "Additional information required"].includes(x.status),
  );
  const [selected, setSelected] = React.useState<string | null>(null);
  const shown = apps.find((x) => x.invite === selected) ?? editable ?? apps.at(-1);
  if (!account) return <Notice>No practice identity is selected.</Notice>;
  const route = routeProfessional(p.access, acting.account, acting.key || null);
  return (
    <div className="space-y-6">
      <Panel
        title="Professional access status"
        description={`${account.profile?.name ?? account.id} · ${account.email} (fictional)`}
        actions={<StatusPill status={route.status} />}
      >
        {account.contexts.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No verified appointment yet. Accept an invitation and complete professional onboarding;
            an approved application issues a PEAR-MC appointment.
          </p>
        ) : (
          <DataTable
            headers={["Verified appointment", "Organisation", "Context", "Status"]}
            rows={account.contexts.map((c) => [
              c.title,
              c.org,
              <code key="k" className="text-xs">
                {c.key}
              </code>,
              <StatusPill key="s" status={routeProfessional(p.access, account.id, c.key).status} />,
            ])}
          />
        )}
        {account.shared && (
          <div className="mt-4">
            <Notice>
              Finance Hub shared membership and appointment evidence ·{" "}
              {account.expiredEvidence
                ? "Qualification expired; provide a replacement reference."
                : "Previously verified; reuse for this assessment appointment."}
            </Notice>
          </div>
        )}
      </Panel>

      {apps.length > 0 && (
        <Panel title="Professional applications" bodyClassName="p-0">
          <DataTable
            headers={["Application", "Appointment", "Status", ""]}
            rows={apps.map((x) => [
              <span key="r" className="font-medium">
                {x.ref}
              </span>,
              `${x.title} · ${x.org}`,
              <StatusPill key="s" status={x.status} />,
              <Button key="v" size="sm" variant="outline" onClick={() => setSelected(x.invite)}>
                View application
              </Button>,
            ])}
          />
        </Panel>
      )}

      {shown && ["Draft", "Additional information required"].includes(shown.status) ? (
        // Keyed on the stage and version, so the form reloads the saved answers.
        <Onboarding key={`${shown.invite}-${shown.index}-${shown.version}`} seat={seat} x={shown} />
      ) : (
        shown && <Tracking x={shown} />
      )}
    </div>
  );
}

function Tracking({ x }: { x: AccessApplication }) {
  return (
    <Panel title={`${x.ref} · independent verification`} actions={<StatusPill status={x.status} />}>
      <ol className="space-y-2">
        {verification.map((g) => (
          <li key={g} className="flex items-center justify-between gap-3 text-sm">
            <span>{g}</span>
            <StatusPill status={x.findings[g] ? "Finding recorded" : "Pending"} />
          </li>
        ))}
        <li className="flex items-center justify-between gap-3 border-t border-border pt-2 text-sm">
          <span>Professional activation</span>
          <StatusPill status={x.status} />
        </li>
      </ol>
      {x.request && (
        <div className="mt-4">
          <Notice>Reviewer request: {x.request}</Notice>
        </div>
      )}
      {x.pear && (
        <div className="mt-4">
          <Definitions
            items={[
              ["PEAR-MC", `${x.pear.id} · version ${x.pear.version}`],
              ["Status", <StatusPill key="s" status={x.pear.status} />],
              ["Decision rationale", x.pear.reason],
              ["Jurisdictions", (x.pear.jurisdictions ?? []).join(", ")],
              ["Final approval limit", amount(x.pear.approvalLimit)],
              ["Next review", x.pear.review.slice(0, 10)],
            ]}
          />
        </div>
      )}
    </Panel>
  );
}

function Onboarding({ seat, x }: { seat: Seat; x: AccessApplication }) {
  const stages = stagesFor(x);
  const [title, ...labels] = stages[x.index]!;
  const saved = x.answers[x.index] ?? {};
  const [values, setValues] = React.useState<Record<string, string>>(saved);
  const evidenceStage = title.includes("documentation");
  const [evidence, setEvidence] = React.useState({
    category: x.org === STAFF ? "Corporate registry competency" : "Financial assessment training",
    issuer: "Demo Qualifications Board",
    filename: "",
  });
  const last = x.index === stages.length - 1;
  const submit = (intent: "previous" | "save" | "advance") =>
    report(
      saveOnboarding(
        seat,
        x.invite,
        values,
        intent,
        evidenceStage && intent !== "previous" ? evidence : null,
      ),
    );
  return (
    <Panel
      title="Professional onboarding"
      description={`Stage ${x.index + 1} of ${stages.length} · ${x.title} · ${x.org}`}
    >
      <div className="grid gap-6 lg:grid-cols-[16rem_1fr]">
        <ol className="space-y-1">
          {stages.map(([label], i) => (
            <li
              key={label}
              aria-current={i === x.index ? "step" : undefined}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs",
                i === x.index ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              <span>
                {i + 1}. {label}
              </span>
              {x.answers[i] && i !== x.index && <span aria-label="saved">Saved</span>}
            </li>
          ))}
        </ol>
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            submit("advance");
          }}
        >
          <h4 className="text-sm font-semibold">{title}</h4>
          {title.includes("authority") && (
            <Notice>
              Proposed scope: Nigeria corridor assessments. Independent recommendation where
              authorised. Final approval limit USD 0.
            </Notice>
          )}
          {x.request && <Notice>Requested information: {x.request}</Notice>}
          <div className="grid gap-5 sm:grid-cols-2">
            {labels.map((label, i) => (
              <div key={label} className="space-y-2 sm:col-span-2">
                <Label htmlFor={`mkt-st-${i}`}>{label}</Label>
                <Input
                  id={`mkt-st-${i}`}
                  value={values["f" + i] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, ["f" + i]: e.target.value }))}
                />
              </div>
            ))}
          </div>
          {evidenceStage && (
            <div className="space-y-4 rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Supply fictional evidence metadata only. No file is uploaded, kept or sent.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="mkt-ev-cat">Document category</Label>
                  <Input
                    id="mkt-ev-cat"
                    value={evidence.category}
                    onChange={(e) => setEvidence((v) => ({ ...v, category: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mkt-ev-iss">Fictional issuer</Label>
                  <Input
                    id="mkt-ev-iss"
                    value={evidence.issuer}
                    onChange={(e) => setEvidence((v) => ({ ...v, issuer: e.target.value }))}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="mkt-ev-file">Fictional file name</Label>
                  <Input
                    id="mkt-ev-file"
                    placeholder="e.g. demo-certificate.pdf"
                    value={evidence.filename}
                    onChange={(e) => setEvidence((v) => ({ ...v, filename: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          )}
          {last && (
            <details className="rounded-lg border p-4 text-sm">
              <summary className="cursor-pointer font-medium">Review saved answers</summary>
              <div className="mt-3 space-y-2">
                {stages.slice(0, -1).map(([label], i) => (
                  <p key={label}>
                    <span className="font-medium">{label}</span>{" "}
                    <span className="text-muted-foreground">
                      {Object.values(x.answers[i] ?? {}).join(" · ") || "Not saved"}
                    </span>
                  </p>
                ))}
              </div>
            </details>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={x.index === 0}
              onClick={() => submit("previous")}
            >
              Back
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={() => submit("save")}>
              Save and resume later
            </Button>
            <Button type="submit" size="sm">
              {last ? "Submit for independent review" : "Continue"}
            </Button>
          </div>
        </form>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Accept invitation

function AcceptInvitation({ seat }: { seat: Seat }) {
  const navigate = useNavigate();
  const toMyAccess = () => navigate({ to: TO, search: { tab: "My access" } });
  const [ref, setRef] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [checked, setChecked] = React.useState<InvitationCheck | null>(null);
  return (
    <div className="space-y-6">
      <Panel
        title="Accept your professional invitation"
        description={
          seat === "operator"
            ? "Enter the invitation reference and its intended fictional email. Practice invitations: DEMO-CORP with newcorp@demo.beldium.test, or DEMO-EXISTING with intake@demo.beldium.test."
            : "Enter the invitation reference and its intended fictional email. Practice invitations: DEMO-CREDIT with creditsupp@demo.beldium.test, or DEMO-RENEW with renewal@demo.beldium.test."
        }
      >
        <form
          className="grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const r = checkInvitation(seat, ref, email);
            setChecked(r);
            if (!r.ok) report({ ok: false, error: r.error });
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="mkt-inv-ref">Invitation reference</Label>
            <Input id="mkt-inv-ref" value={ref} onChange={(e) => setRef(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mkt-inv-email">Invited corporate email</Label>
            <Input
              id="mkt-inv-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="sm">
              Validate invitation
            </Button>
          </div>
        </form>
      </Panel>
      {checked?.ok && checked.exists && (
        <Panel
          title={`Link ${checked.ref} to its existing identity`}
          description={`${checked.title} · ${checked.org}. The invitation links to the identity ${checked.id}; you will work as that identity to complete onboarding.`}
        >
          <Button
            size="sm"
            onClick={() => {
              if (report(linkInvitation(seat, checked.ref, checked.email))) {
                setChecked(null);
                void toMyAccess();
              }
            }}
          >
            Link and continue as {checked.id}
          </Button>
        </Panel>
      )}
      {checked?.ok && !checked.exists && checked.org !== STAFF && (
        <Panel title="Shared Finance Hub personnel registration">
          <p className="text-sm text-muted-foreground">
            Your institution must provision this identity through the shared Finance Hub personnel
            flow before the invitation can be linked.
          </p>
        </Panel>
      )}
      {checked?.ok && !checked.exists && checked.org === STAFF && (
        <Register
          seat={seat}
          check={checked}
          onDone={() => {
            setChecked(null);
            void toMyAccess();
          }}
        />
      )}
    </div>
  );
}

function Register({
  seat,
  check,
  onDone,
}: {
  seat: Seat;
  check: Extract<InvitationCheck, { ok: true }>;
  onDone: () => void;
}) {
  const [v, setV] = React.useState({
    first: "",
    middle: "",
    last: "",
    display: "",
    phone: "",
    country: "",
  });
  const [privacy, setPrivacy] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const field = (k: keyof typeof v, label: string) => (
    <div className="space-y-2">
      <Label htmlFor={`mkt-reg-${k}`}>{label}</Label>
      <Input
        id={`mkt-reg-${k}`}
        value={v[k]}
        onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))}
      />
    </div>
  );
  return (
    <Panel
      title="Create your invited practice identity"
      description={`${check.title} · ${check.email}. Use fictional details. No password is set here: the live service uses the shared Beldium sign-in.`}
    >
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          setConfirming(true);
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {field("first", "Fictional legal first name")}
          {field("middle", "Middle name")}
          {field("last", "Fictional legal surname")}
          {field("display", "Preferred display name")}
          {field("phone", "Fictional telephone number")}
          {field("country", "Country of residence")}
        </div>
        <div className="flex items-start gap-3">
          <Checkbox
            id="mkt-reg-privacy"
            checked={privacy}
            onCheckedChange={(x) => setPrivacy(x === true)}
          />
          <Label htmlFor="mkt-reg-privacy" className="leading-relaxed">
            Privacy acknowledgement
          </Label>
        </div>
        <Button type="submit" size="sm">
          Verify email and enrol MFA
        </Button>
      </form>
      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Simulated email verification and MFA enrolment</AlertDialogTitle>
            <AlertDialogDescription>
              In the live service the shared Beldium identity provider verifies this email address
              and enrols multi-factor authentication. Here both are simulated: nothing is emailed
              and no code is asked for.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setConfirming(false);
                if (
                  report(
                    registerInvitation(seat, check.ref, check.email, {
                      first: v.first,
                      last: v.last,
                      display: v.display,
                      country: v.country,
                      privacy,
                    }),
                  )
                )
                  onDone();
              }}
            >
              Confirm simulated verification
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Administration: invitations and the professional verification register

const rationale: DialogField = { kind: "textarea", key: "reason", label: "Verification rationale" };

function ReviewControls({ seat, x, actor }: { seat: Seat; x: AccessApplication; actor: string }) {
  const run =
    (action: Parameters<typeof reviewApplication>[2]) =>
    (values: Record<string, string>, _m: Record<string, string[]>, stepUp: boolean) =>
      reviewApplication(seat, x.invite, action, { ...values, stepUp });
  const buttons: React.ReactNode[] = [];
  if (
    actor === "verifier" &&
    ["Submitted", "Verification in progress", "Approval pending"].includes(x.status)
  ) {
    buttons.push(
      <ActionDialog
        key="clarify"
        trigger="Request information"
        title="Request information"
        description="Returns the application to the applicant at stage 1."
        fields={[rationale]}
        submitLabel="Request information"
        variant="outline"
        onSubmit={run("clarify")}
      />,
    );
    if (x.status !== "Approval pending")
      buttons.push(
        <ActionDialog
          key="finding"
          trigger="Record independent finding"
          title="Record independent finding"
          fields={[
            { kind: "select", key: "gate", label: "Verification gate", options: [...verification] },
            rationale,
          ]}
          submitLabel="Record finding"
          onSubmit={run("finding")}
        />,
        <ActionDialog
          key="recommend"
          trigger="Recommend approval"
          title="Recommend approval"
          description="Needs findings on all six verification gates."
          fields={[rationale]}
          submitLabel="Recommend approval"
          onSubmit={run("recommend")}
        />,
      );
  }
  if (actor === "governor" && x.status === "Approval pending")
    buttons.push(
      <ActionDialog
        key="approve"
        trigger="Approve and issue PEAR-MC"
        title="Approve and issue PEAR-MC"
        fields={[rationale]}
        submitLabel="Approve"
        stepUp
        onSubmit={run("approve")}
      />,
      <ActionDialog
        key="decline"
        trigger="Decline application"
        title="Decline application"
        fields={[rationale]}
        submitLabel="Decline"
        variant="destructive"
        stepUp
        onSubmit={run("decline")}
      />,
    );
  if (actor === "governor" && x.status === "Approved")
    buttons.push(
      <ActionDialog
        key="suspend"
        trigger="Suspend professional access"
        title="Suspend professional access"
        fields={[rationale]}
        submitLabel="Suspend"
        variant="outline"
        stepUp
        onSubmit={run("suspend")}
      />,
    );
  if (actor === "governor" && x.status === "Suspended")
    buttons.push(
      <ActionDialog
        key="reinstate"
        trigger="Reinstate after review"
        title="Reinstate after review"
        fields={[rationale]}
        submitLabel="Reinstate"
        stepUp
        onSubmit={run("reinstate")}
      />,
    );
  if (actor === "governor" && ["Approved", "Suspended"].includes(x.status))
    buttons.push(
      <ActionDialog
        key="revoke"
        trigger="Revoke professional access"
        title="Revoke professional access"
        fields={[rationale]}
        submitLabel="Revoke"
        variant="destructive"
        stepUp
        onSubmit={run("revoke")}
      />,
    );
  if (!buttons.length) return null;
  return <div className="flex flex-wrap gap-2">{buttons}</div>;
}

function ApplicationDialog({
  seat,
  x,
  actor,
  reviewer,
}: {
  seat: Seat;
  x: AccessApplication;
  actor: string;
  reviewer: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const stages = stagesFor(x);
  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Open
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {x.ref} · {x.title}
            </DialogTitle>
            <DialogDescription>
              {x.org} · version {x.version} · <StatusPill status={x.status} />
            </DialogDescription>
          </DialogHeader>
          {reviewer && (
            <div className="space-y-4 text-sm">
              <p className="text-muted-foreground">
                Findings {Object.keys(x.findings).length} / {verification.length}
              </p>
              {Object.entries(x.answers).map(([index, values]) => (
                <div key={index} className="rounded-lg border p-4">
                  <p className="font-medium">{stages[Number(index)]?.[0]}</p>
                  <p className="mt-1 text-muted-foreground">
                    {Object.values(values).join(" · ") || "Not saved"}
                  </p>
                </div>
              ))}
              {x.evidence.map((f, i) => (
                <p key={i} className="text-muted-foreground">
                  Evidence: {f.category} · {f.issuer} · {f.filename || "Reference supplied"}
                </p>
              ))}
            </div>
          )}
          <div className="border-t border-border pt-4">
            <ReviewControls seat={seat} x={x} actor={actor} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Administration({ seat }: { seat: Seat }) {
  const p = usePractice();
  const acting = useActing(seat);
  const [id, setId] = React.useState("");
  const context = acting.context;
  if (acting.mode !== "admin" || !context) return null;
  const actor = acting.account;
  const reviewer = actor === "verifier" || actor === "governor";
  const list = Object.values(p.access.applications).filter(
    (x) => reviewer || x.org === context.org,
  );
  const invitations = Object.values(p.access.invitations).filter((i) => i.org === context.org);
  return (
    <div className="space-y-6">
      {context.permission === "invite" && (
        <Panel
          title="Issue a practice invitation"
          description={
            context.org === STAFF
              ? "Beldium invitations appoint a Corporate Verification Officer (corporate identity findings only). Nothing is emailed."
              : "Bank invitations appoint a Credit Analyst (credit assessment findings only). Nothing is emailed."
          }
        >
          <form
            className="flex flex-wrap items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (report(issueInvitation(seat, id))) setId("");
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="mkt-issue-id">Fictional account name</Label>
              <Input
                id="mkt-issue-id"
                placeholder="e.g. demo-applicant"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-64"
              />
            </div>
            <Button type="submit" size="sm">
              Issue invitation
            </Button>
          </form>
          <div className="mt-5">
            <DataTable
              headers={["Invitation", "Invited email", "Appointment", "Expires", "Status"]}
              rows={invitations.map((i) => [
                <span key="r" className="font-medium">
                  {i.ref}
                </span>,
                i.email,
                i.title,
                i.expires.slice(0, 10),
                <StatusPill key="s" status={i.status} />,
              ])}
              empty="No invitations for this institution."
            />
          </div>
        </Panel>
      )}
      <Panel
        title="Professional verification register"
        description={
          reviewer
            ? "Independent verification and approval. Nobody may verify or approve their own application."
            : "Applications from your institution's invitations."
        }
        bodyClassName="p-0"
      >
        <DataTable
          headers={["Application", "Applicant", "Appointment", "Status", ""]}
          rows={list.map((x) => [
            <span key="r" className="font-medium">
              {x.ref}
            </span>,
            x.id,
            `${x.title} · ${x.org}`,
            <StatusPill key="s" status={x.status} />,
            <ApplicationDialog key="o" seat={seat} x={x} actor={actor} reviewer={reviewer} />,
          ])}
          empty="No professional applications yet. Accept an invitation and submit onboarding first."
        />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Bank assessment entitlement

function EntitlementPanel({ seat }: { seat: Seat }) {
  const p = usePractice();
  const acting = useActing(seat);
  const org = banks[2];
  const ent = p.access.entitlements[org]!;
  const request = p.access.requests[org];
  const [values, setValues] = React.useState<Record<string, string>>({});
  const canRequest =
    acting.mode === "entitlement" &&
    ["Entitlement required", "Additional information required", "Declined"].includes(ent.status);
  const governor = acting.mode === "admin" && acting.context?.permission === "govern";
  return (
    <div className="space-y-6">
      <Panel
        title="Financial assessment entitlement"
        description={`${org} · Finance Compliance reference ${ent.financeRef}`}
        actions={<StatusPill status={ent.status} />}
      >
        <Definitions
          items={[
            ["Record version", String(ent.version)],
            ["Entitlement ceiling", amount(ent.limit)],
            ["Currencies", ent.currencies.join(", ")],
            ["Request", request ? `${request["ref"]} · ${request["status"]}` : "None submitted"],
            ["Decision rationale", request?.["reason"] ?? ""],
          ]}
        />
        {acting.mode === "entitlement" && (
          <p className="mt-4 text-xs text-muted-foreground">
            The institutional administrator has no buyer assessment authority.
          </p>
        )}
      </Panel>
      {canRequest && (
        <Panel
          title="Submit to practice Finance Compliance"
          description="Request assessment entitlement for your existing institution."
        >
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (report(requestEntitlement(seat, values))) setValues({});
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {ENTITLEMENT_FIELDS.map(([k, label]) => (
                <div key={k} className="space-y-2">
                  <Label htmlFor={`mkt-ent-${k}`}>{label}</Label>
                  <Input
                    id={`mkt-ent-${k}`}
                    value={values[k] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [k]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
            <Button type="submit" size="sm">
              Submit request
            </Button>
          </form>
        </Panel>
      )}
      {governor && (
        <Panel
          title="Finance Compliance authorisation"
          description="Records the independent practice Finance Compliance decision on the bank's assessment entitlement. An active entitlement sets a USD 2,000,000 ceiling."
        >
          {request ? (
            <ActionDialog
              trigger="Record independent entitlement decision"
              title="Record independent entitlement decision"
              fields={[
                {
                  kind: "select",
                  key: "outcome",
                  label: "Outcome",
                  options: [...ENTITLEMENT_OUTCOMES],
                },
                { kind: "textarea", key: "reason", label: "Decision rationale" },
              ]}
              submitLabel="Record decision"
              stepUp
              onSubmit={(v, _m, stepUp) =>
                decideEntitlement(seat, {
                  outcome: v["outcome"] ?? "",
                  reason: v["reason"] ?? "",
                  stepUp,
                })
              }
            />
          ) : (
            <p className="text-sm text-muted-foreground">No entitlement request is pending.</p>
          )}
        </Panel>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Access audit

function AccessAudit({ seat }: { seat: Seat }) {
  const p = usePractice();
  const acting = useActing(seat);
  const events = p.access.events
    .filter((ev) => acting.account === "governor" || ev.actor === acting.account)
    .slice(-30)
    .reverse();
  return (
    <Panel
      title="Access audit"
      description="Practice professional access events."
      bodyClassName="p-0"
    >
      <DataTable
        headers={["Time", "Event", "Record", "Actor", "Change"]}
        rows={events.map((ev) => [
          new Date(ev.time).toLocaleString("en-GB"),
          ev.type,
          ev.record,
          ev.actor,
          ev.previous || ev.updated ? `${ev.previous ?? "None"} → ${ev.updated ?? ""}` : "",
        ])}
        empty="No access events recorded for this person."
      />
    </Panel>
  );
}
