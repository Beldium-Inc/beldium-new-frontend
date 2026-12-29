import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { Building2, CheckCircle2, MailCheck, UserPlus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { HUB } from "./app-shell";
import {
  FIN_AUTHORISE,
  INSTITUTION_ROLES,
  INVITE_ROLES,
  JOIN_ROLES,
  ONB_DOCS,
  ONB_STAGES,
  assessmentTimeline,
  authoriseFinancialData,
  jumpStage,
  money,
  onbAction,
  onbFields,
  onbProgress,
  onbValues,
  saveStage,
  startPathway,
  submitApplication,
  verifyEmail,
  withdrawPathway,
  type FieldDef,
  type HubDb,
  type OnbAct,
  type Pathway,
} from "./domain";
import { FieldInput } from "./hub";
import { act, run, useHub } from "./store";
import { DataTable, Notice, Panel, Row, StatusPill, TabBar, report } from "./ui";

// Institutional onboarding on the Marketplace Hub, ported from
// dist/onboarding.js: the account pathways (new institution, membership of an
// existing one, invitation), the 13 stage application with save and resume,
// and the assessment workspace with its two independent records and the
// dual-gate activation. The real session decides who is signed in; the
// prototype's own sign-in, password and recovery forms are not ported.

export const APPLICATION_TABS = ["Application", "Assessment status"] as const;

export function ApplicationPage({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const o = db.onboarding;
  const current = (APPLICATION_TABS as readonly string[]).includes(tab ?? "")
    ? (tab as (typeof APPLICATION_TABS)[number])
    : o.submittedAt || (o.pathway && o.pathway !== "new")
      ? "Assessment status"
      : "Application";
  return (
    <>
      <TabBar to={`${HUB}/application`} tabs={APPLICATION_TABS} active={current} />
      {current === "Assessment status" ? (
        <StatusWorkspace db={db} />
      ) : !o.pathway ? (
        <PathwayChooser />
      ) : o.pathway !== "new" ? (
        <MembershipRequest db={db} />
      ) : o.submittedAt ? (
        <SubmittedApplication db={db} />
      ) : (
        <Wizard db={db} />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Account pathways (onbAuthPage, onbAccountSubmit)

const PATHWAYS: {
  id: Pathway;
  title: string;
  blurb: string;
  icon: typeof Building2;
  submit: string;
  fields: FieldDef[];
}[] = [
  {
    id: "new",
    title: "Register a buyer institution",
    blurb:
      "Start with your representative details. Your institution is assessed separately; a corporate email does not by itself establish authority to represent it.",
    icon: Building2,
    submit: "Begin onboarding",
    fields: [
      { key: "firstName", label: "First name", kind: "text" },
      { key: "lastName", label: "Last name", kind: "text" },
      { key: "corporateEmail", label: "Corporate email", kind: "email" },
      { key: "phone", label: "Telephone number", kind: "text" },
      { key: "residenceCountry", label: "Country of residence", kind: "text" },
      { key: "designation", label: "Professional designation", kind: "text" },
      {
        key: "proposedRole",
        label: "Proposed institutional role",
        kind: "select",
        options: INSTITUTION_ROLES.filter((r) => r !== "Executive Management"),
      },
    ],
  },
  {
    id: "join",
    title: "Join an existing institution",
    blurb:
      "Request institutional membership. An administrator must approve your role and authority.",
    icon: Users,
    submit: "Request membership",
    fields: [
      { key: "corporateEmail", label: "Corporate email", kind: "email" },
      { key: "legalName", label: "Institution legal name", kind: "text" },
      { key: "registrationNumber", label: "Registration number", kind: "text" },
      { key: "proposedRole", label: "Requested role", kind: "select", options: JOIN_ROLES },
      { key: "reason", label: "Reason for access", kind: "textarea" },
    ],
  },
  {
    id: "invite",
    title: "Accept an invitation",
    blurb:
      "An invitation proposes membership; it does not grant authority beyond the inviter's approved delegation.",
    icon: UserPlus,
    submit: "Accept invitation for review",
    fields: [
      { key: "invitationCode", label: "Invitation code", kind: "text" },
      { key: "corporateEmail", label: "Corporate email", kind: "email" },
      { key: "fullName", label: "Full name", kind: "text" },
      { key: "proposedRole", label: "Proposed role", kind: "select", options: INVITE_ROLES },
    ],
  },
];

function PathwayChooser() {
  const { user } = useAuth();
  const [chosen, setChosen] = React.useState<Pathway>("new");
  const path = PATHWAYS.find((p) => p.id === chosen) ?? PATHWAYS[0]!;
  const fromSession: Record<string, string> = {
    firstName: user?.first_name ?? "",
    lastName: user?.last_name ?? "",
    corporateEmail: user?.email ?? "",
    fullName: [user?.first_name, user?.last_name].filter(Boolean).join(" "),
    residenceCountry: "Nigeria",
  };
  const initial = (p: (typeof PATHWAYS)[number]) =>
    Object.fromEntries(
      p.fields.map((f) => [
        f.key,
        fromSession[f.key] ?? (f.kind === "select" ? (f.options?.[0] ?? "") : ""),
      ]),
    );
  const [values, setValues] = React.useState<Record<string, string>>(() => initial(path));
  const [terms, setTerms] = React.useState(false);
  return (
    <>
      <Notice>
        Creating an account does not grant mineral purchasing privileges, RFQ distribution rights,
        payment guarantees or financing approval. Never provide online banking passwords, PINs or
        one-time passwords.
      </Notice>
      <div className="grid gap-4 md:grid-cols-3">
        {PATHWAYS.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setChosen(p.id);
                setValues(initial(p));
                setTerms(false);
              }}
              className={cn(
                "card-surface px-5 py-4 text-left transition-colors hover:border-primary/40",
                chosen === p.id && "border-primary",
              )}
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                <Icon className="size-4" />
              </span>
              <p className="mt-3 text-sm font-semibold">{p.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{p.blurb}</p>
            </button>
          );
        })}
      </div>
      <Panel title={path.title} description="Your Beldium sign-in is your individual account.">
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            report(
              run((d) =>
                startPathway(d, chosen, {
                  ...values,
                  ...(chosen === "new" ? { terms: terms ? "yes" : "" } : {}),
                }),
              ),
            );
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {path.fields.map((f) => (
              <FieldInput
                key={f.key}
                field={f}
                idPrefix={`path-${chosen}`}
                value={values[f.key] ?? ""}
                onChange={(v) => setValues((p) => ({ ...p, [f.key]: v }))}
              />
            ))}
          </div>
          {chosen === "new" && (
            <div className="flex items-start gap-3">
              <Checkbox
                id="path-terms"
                checked={terms}
                onCheckedChange={(v) => setTerms(v === true)}
              />
              <Label htmlFor="path-terms" className="leading-relaxed font-normal">
                I accept the participation terms and privacy acknowledgement.
              </Label>
            </div>
          )}
          <div className="flex justify-end">
            <Button size="sm" type="submit">
              {path.submit}
            </Button>
          </div>
        </form>
      </Panel>
    </>
  );
}

function MembershipRequest({ db }: { db: HubDb }) {
  const o = db.onboarding;
  return (
    <Panel
      title={o.pathway === "join" ? "Institutional membership request" : "Invitation acceptance"}
      description="An administrator of the institution must approve your role and authority."
      actions={<StatusPill status={o.status} />}
    >
      {Object.entries(o.account).map(([k, v]) => (
        <Row key={k} label={labelFor(k)}>
          {v}
        </Row>
      ))}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => report(run((d) => withdrawPathway(d)))}>
          Withdraw and choose again
        </Button>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// The 13 stage application (onboardingPage, onbInputFields, onbSubmit)

const EXTRA_LABELS: Record<string, string> = {
  reason: "Reason for access",
  invitationCode: "Invitation code",
  fullName: "Full name",
  legalName: "Institution legal name",
  registrationNumber: "Registration number",
};

function labelFor(key: string, db?: HubDb): string {
  if (db)
    for (let s = 0; s < 12; s++) {
      const f = onbFields(s, db.profile).find((x) => x.key === key);
      if (f) return f.label;
    }
  return EXTRA_LABELS[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

function Wizard({ db }: { db: HubDb }) {
  const o = db.onboarding;
  return <StageForm key={o.stage} db={db} />;
}

function StageForm({ db }: { db: HubDb }) {
  const navigate = useNavigate();
  const o = db.onboarding;
  const stage = o.stage;
  const fields = onbFields(stage, db.profile);
  const [values, setValues] = React.useState<Record<string, string>>(() =>
    onbValues(o, stage, db.profile),
  );
  const [docs, setDocs] = React.useState<string[]>(() => o.documents);
  const [declared, setDeclared] = React.useState(false);
  const docsArg = stage === 11 ? docs : null;
  const move = (dir: -1 | 0 | 1) => {
    const res = run((d) => saveStage(d, values, docsArg, dir));
    if (dir === 0 || !res.ok) report(res);
  };
  const review = Object.entries(o.data).filter(([, v]) => v);

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <Panel
        title="Institutional onboarding"
        description="Registration creates an application, not commercial eligibility."
      >
        <ol className="space-y-1">
          {ONB_STAGES.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => act((d) => jumpStage(d, values, docsArg, i))}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-colors",
                  stage === i ? "bg-secondary font-medium" : "hover:bg-muted",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    stage > i
                      ? "bg-success-soft text-success"
                      : stage === i
                        ? "bg-primary text-primary-foreground"
                        : "bg-brand-soft text-brand",
                  )}
                >
                  {stage > i ? "✓" : i + 1}
                </span>
                {s}
              </button>
            </li>
          ))}
        </ol>
      </Panel>

      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Complete the application once. Save and resume at any time.</span>
            <StatusPill status={`${stage + 1} of ${ONB_STAGES.length}`} />
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.max(7, onbProgress(o))}%` }}
            />
          </div>
        </div>
        <Panel title={`${stage + 1}. ${ONB_STAGES[stage]}`}>
          <div className="grid gap-5 sm:grid-cols-2">
            {stage === 11 && (
              <fieldset className="space-y-2 sm:col-span-2">
                <legend className="text-sm font-medium">Supporting documentation checklist</legend>
                <p className="text-xs text-muted-foreground">
                  Practice checklist only: no file is uploaded or stored. {docs.length} of{" "}
                  {ONB_DOCS.length} marked ready.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {ONB_DOCS.map((d) => (
                    <div
                      key={d}
                      className="flex items-start gap-3 rounded-lg border border-border p-3"
                    >
                      <Checkbox
                        id={`doc-${d}`}
                        checked={docs.includes(d)}
                        onCheckedChange={(v) =>
                          setDocs((p) => (v === true ? [...p, d] : p.filter((x) => x !== d)))
                        }
                      />
                      <Label htmlFor={`doc-${d}`} className="font-normal leading-relaxed">
                        {d}
                      </Label>
                    </div>
                  ))}
                </div>
              </fieldset>
            )}
            {fields.map((f) => (
              <FieldInput
                key={f.key}
                field={f}
                idPrefix="onb"
                value={values[f.key] ?? ""}
                onChange={(v) => setValues((p) => ({ ...p, [f.key]: v }))}
              />
            ))}
            {stage === 12 && (
              <div className="space-y-4 sm:col-span-2">
                <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {review.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-muted-foreground">{labelFor(k, db)}</dt>
                      <dd className="mt-0.5 text-sm font-medium break-words">
                        {String(v).slice(0, 180)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Row label="Supporting documents marked ready">
                  {o.documents.length} of {ONB_DOCS.length}
                </Row>
                <Row label="Corporate email">
                  {o.emailVerified ? (
                    <StatusPill status="Verified" />
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => report(run((d) => verifyEmail(d)))}
                    >
                      <MailCheck className="size-4" />
                      Verify corporate email (practice)
                    </Button>
                  )}
                </Row>
                <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                  <Checkbox
                    id="onb-declaration"
                    checked={declared}
                    onCheckedChange={(v) => setDeclared(v === true)}
                  />
                  <Label htmlFor="onb-declaration" className="font-normal leading-relaxed">
                    I declare that the information is accurate, I am authorised to submit this
                    application, and I accept institutional verification, financial assessment and
                    participation terms.
                  </Label>
                </div>
              </div>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <Button size="sm" variant="outline" onClick={() => move(0)}>
              Save and resume
            </Button>
            <div className="flex flex-wrap gap-2">
              {stage > 0 && (
                <Button size="sm" variant="outline" onClick={() => move(-1)}>
                  Back
                </Button>
              )}
              {stage < 12 ? (
                <Button size="sm" onClick={() => move(1)}>
                  Continue
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => {
                    if (report(run((d) => submitApplication(d, declared))))
                      navigate({
                        to: "/marketplace/hub/application",
                        search: { tab: "Assessment status" },
                      });
                  }}
                >
                  Submit institutional application
                </Button>
              )}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function SubmittedApplication({ db }: { db: HubDb }) {
  const o = db.onboarding;
  return (
    <Panel
      title={`Institutional Buyer Application Record · ${o.ibarId ?? ""}`}
      description="Submitted applications are read-only here. Changes go through the Marketplace Compliance Hub."
      actions={<StatusPill status={o.status} />}
    >
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(o.data)
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-muted-foreground">{labelFor(k, db)}</dt>
              <dd className="mt-0.5 text-sm font-medium break-words">{v}</dd>
            </div>
          ))}
      </dl>
      <div className="mt-4">
        <Row label="Supporting documents marked ready">
          {o.documents.length} of {ONB_DOCS.length}
        </Row>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Assessment workspace (onbStatusPage, onbActions)

function StatusWorkspace({ db }: { db: HubDb }) {
  const navigate = useNavigate();
  const o = db.onboarding;
  const activatedNow = !!o.mpr;
  const decide = (a: OnbAct) => report(run((d) => onbAction(d, a)));
  const cards: [string, string, string, string][] = [
    [
      "Application",
      o.ibarId ?? "Not submitted",
      o.status,
      o.submittedAt
        ? `Submitted ${new Date(o.submittedAt).toLocaleDateString("en-NG")}`
        : "Not submitted yet",
    ],
    [
      "Compliance Hub",
      "Institutional eligibility",
      o.compliance,
      o.eligibility
        ? `Buyer Eligibility Record ${o.eligibility.ref}`
        : "Legal identity, authority and ownership assessment",
    ],
    [
      "Finance Hub",
      "Purchasing capacity",
      o.finance,
      o.pcar ? `PCR ${o.pcar.ref}` : "Independent bank or financial institution assessment",
    ],
    [
      "Marketplace",
      "Commercial activation",
      activatedNow ? o.status : "Pending both independent records",
      "Dual eligibility gate",
    ],
  ];
  const authorised = o.data["financialAuthorisation"] === FIN_AUTHORISE;
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Track independent institutional verification, purchasing capacity assessment and marketplace
        activation.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([kicker, title, status, hint]) => (
          <div key={kicker} className="card-surface space-y-2 px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {kicker}
            </p>
            <p className="text-sm font-semibold break-words">{title}</p>
            <StatusPill status={status} />
            <p className="text-xs text-muted-foreground">{hint}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Assessment timeline">
          <ol className="space-y-3">
            {assessmentTimeline(o).map(([label, state], i) => (
              <li key={label} className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{label}</p>
                  <StatusPill status={state} className="mt-1" />
                </div>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel
          title="Available actions"
          description="Practice buttons stand in for decisions the Compliance Hub and an eligible financial institution make independently."
        >
          <div className="flex flex-col items-start gap-2">
            {!o.pathway && (
              <Button
                size="sm"
                onClick={() =>
                  navigate({ to: "/marketplace/hub/application", search: { tab: "Application" } })
                }
              >
                Choose how to join
              </Button>
            )}
            {o.pathway && !o.emailVerified && (
              <Button size="sm" onClick={() => report(run((d) => verifyEmail(d)))}>
                Verify corporate email
              </Button>
            )}
            {o.pathway === "new" && !o.submittedAt && (
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  navigate({ to: "/marketplace/hub/application", search: { tab: "Application" } })
                }
              >
                Resume application
              </Button>
            )}
            {o.compliance === "In review" && !o.eligibility && (
              <Button size="sm" onClick={() => decide("compliance")}>
                Simulate Compliance Hub review
              </Button>
            )}
            {o.eligibility && !authorised && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => report(run((d) => authoriseFinancialData(d)))}
              >
                Authorise controlled financial data sharing
              </Button>
            )}
            {o.eligibility && !o.pcar && o.finance !== "In progress" && (
              <Button size="sm" onClick={() => decide("finance")}>
                Refer to eligible Finance Hub institution
              </Button>
            )}
            {o.finance === "In progress" && (
              <Button size="sm" onClick={() => decide("capacity")}>
                Simulate independent capacity decision
              </Button>
            )}
            {o.pcar && !o.mpr && (
              <Button size="sm" onClick={() => decide("activate")}>
                Activate marketplace participation
              </Button>
            )}
            {o.mpr && (
              <Button asChild size="sm">
                <Link to="/marketplace/hub">
                  <CheckCircle2 className="size-4" />
                  Open buyer marketplace
                </Link>
              </Button>
            )}
            {o.pathway && o.pathway !== "new" && (
              <p className="text-xs text-muted-foreground">
                Your request waits for the institution's administrator. Nothing else can move until
                they approve it.
              </p>
            )}
          </div>
        </Panel>
      </div>
      {(o.eligibility || o.pcar || o.mpr) && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Panel
            title="Buyer Eligibility Record"
            description="Owned by the Marketplace Compliance Hub"
          >
            {o.eligibility ? (
              <>
                <Row label="Reference">{o.eligibility.ref}</Row>
                <Row label="Status">
                  <StatusPill status={o.eligibility.status} />
                </Row>
                <Row label="Scope">{o.eligibility.scope}</Row>
                <Row label="Review date">{o.eligibility.reviewDate}</Row>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Not issued.</p>
            )}
          </Panel>
          <Panel
            title="Purchasing Capacity Record"
            description="Owned by the assessing financial institution"
          >
            {o.pcar ? (
              <>
                <Row label="Reference">{o.pcar.ref}</Row>
                <Row label="Single transaction">{money(o.pcar.single)}</Row>
                <Row label="Aggregate">{money(o.pcar.aggregate)}</Row>
                <Row label="Review date">{o.pcar.reviewDate}</Row>
                <Row label="Conditions">{o.pcar.conditions}</Row>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Not issued.</p>
            )}
          </Panel>
          <Panel title="Marketplace Participation Record" description="Owned by Marketplace">
            {o.mpr ? (
              <>
                <Row label="Reference">{o.mpr.ref}</Row>
                <Row label="Status">
                  <StatusPill status={o.mpr.status} />
                </Row>
                <Row label="Effective">{o.mpr.effectiveDate}</Row>
                <Row label="Review date">{o.mpr.reviewDate}</Row>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Activates only after both records exist.
              </p>
            )}
          </Panel>
        </div>
      )}
      <Panel title="Record ownership and limitations">
        <p className="text-sm text-muted-foreground">
          Marketplace coordinates the application and participation record. Marketplace Compliance
          Hub owns institutional eligibility. The assessing financial institution owns the financial
          assessment and Purchasing Capacity Record. A capacity record is not a bank guarantee,
          irrevocable payment commitment or assurance that funds remain available.
        </p>
      </Panel>
      <Panel title="Application events" bodyClassName="p-0">
        <DataTable
          headers={["Event", "Detail", "When"]}
          empty="No application events yet."
          rows={o.events.map((e) => [
            e.type,
            e.detail,
            new Date(e.at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
          ])}
        />
      </Panel>
    </>
  );
}
