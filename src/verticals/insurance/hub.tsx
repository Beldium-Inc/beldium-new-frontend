import { Link } from "@tanstack/react-router";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ACTION_ROLES,
  CLAIM_FLOW,
  CLAIM_STAGES,
  OPP_FLOW,
  PRODUCTS,
  ROLES,
  STAGES,
  can,
  claimAmount,
  claimRefusal,
  family,
  inScope,
  isEligible,
  oppRefusal,
  permittedRoles,
  premiumFor,
  usd,
  type Action,
  type HubDb,
} from "@/shared/sectors/insurance/domain";
import {
  addProduct,
  advanceClaim,
  advanceOpportunity,
  confirmReinsurance,
  createOpportunity,
  declareShipment,
  endorsePolicy,
  expirePolicy,
  markNotificationsRead,
  openDispute,
  policyChange,
  renewPolicy,
  reportIncident,
  requestOppInformation,
  resolveDispute,
  setWorkingRole,
  useApplication,
  useHub,
} from "@/shared/sectors/insurance/store";
import {
  ActionDialog,
  DataTable,
  Definitions,
  PageTitle,
  Panel,
  Stat,
  StageProgress,
  StatusPill,
  TabBar,
  WorkingAs,
  report,
} from "@/shared/sectors/insurance/ui";

// The Insurance Hub workspace for an insurance institution, ported from the
// Insurance Hub v5 prototype (dist/app.js). It works on a sample institution
// until the institution's own application is approved and the API exists.

export const MARKET_TABS = [
  "Opportunities",
  "Underwriting",
  "Surveys",
  "Quotations",
  "Placement",
] as const;
export const POLICY_TABS = ["Policy register", "Pending issuance", "Coverage monitoring"] as const;
export const CLAIM_TABS = [
  "All claims",
  "Incidents",
  "Settlement",
  "Recoveries",
  "Disputes",
] as const;
export const PORTFOLIO_TABS = ["Exposure", "Reinsurance"] as const;
export const SETTINGS_TABS = [
  "Institutional profile",
  "Insurance products",
  "Roles and permissions",
  "Delegated authority",
  "Institutional compliance",
  "Notifications",
  "Audit history",
] as const;

const OPERATOR = "/insurance/operator";

function WorkingAsBar() {
  const db = useHub();
  return (
    <WorkingAs
      value={db.profile.role}
      options={ROLES}
      onChange={setWorkingRole}
      note="Practice only. Once the API exists, your role comes from your approved membership."
    />
  );
}

function EligibilityNotice({ db }: { db: HubDb }) {
  if (isEligible(db.profile)) return null;
  return (
    <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
      Your eligibility is {db.profile.eligibility.toLowerCase()}. New quotations and binding are
      blocked. Existing policies and claims stay open for servicing.
    </div>
  );
}

function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search records"
      aria-label="Search records"
      className="h-9 max-w-xs"
    />
  );
}

const matches = (o: unknown, q: string) =>
  !q || JSON.stringify(o).toLowerCase().includes(q.toLowerCase());

// ---------------------------------------------------------------------------

export function HubOverview() {
  const db = useHub();
  const app = useApplication();
  const p = db.profile;
  const opps = db.opps.filter((o) => inScope(p, o.product));
  const gross = db.policies.reduce((a, o) => a + o.value, 0);
  const written = db.policies.reduce((a, o) => a + o.premium, 0);
  const unread = Math.max(0, db.notifications.length - db.notificationsRead);
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title={`${p.name}`}
        subtitle={`${p.classification} · ${p.role} workspace`}
        actions={<StatusPill status={p.eligibility} />}
      />
      <EligibilityNotice db={db} />
      {(!app || app.status === "Draft") && (
        <div className="rounded-lg border bg-muted/60 px-4 py-3 text-sm">
          This workspace shows a sample institution so you can see how the Insurance Hub works. Your
          own institution starts work here once its{" "}
          <Link to="/insurance/operator/application" className="font-medium text-brand underline">
            institution application
          </Link>{" "}
          is approved.
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="New opportunities"
          value={isEligible(p) ? opps.filter((o) => o.stage === "Opportunity").length : 0}
          hint="Eligible risks waiting"
          to={`${OPERATOR}/marketplace`}
        />
        <Stat
          label="In underwriting"
          value={
            opps.filter((o) => ["Underwriting", "Survey completed", "Assessed"].includes(o.stage))
              .length
          }
          hint="Cases being assessed"
          to={`${OPERATOR}/marketplace`}
          search={{ tab: "Underwriting" }}
        />
        <Stat
          label="Quotations out"
          value={opps.filter((o) => o.stage === "Quoted").length}
          hint="Awaiting client acceptance"
          to={`${OPERATOR}/marketplace`}
          search={{ tab: "Quotations" }}
        />
        <Stat
          label="Awaiting issuance"
          value={opps.filter((o) => o.stage === "Bound").length}
          hint="Bound, no policy yet"
          to={`${OPERATOR}/policies`}
          search={{ tab: "Pending issuance" }}
        />
        <Stat
          label="Active policies"
          value={db.policies.filter((o) => o.status === "Active").length}
          hint="Effective cover"
          to={`${OPERATOR}/policies`}
        />
        <Stat
          label="Insured exposure"
          value={usd(gross)}
          hint="Gross insured value"
          to={`${OPERATOR}/portfolio`}
        />
        <Stat
          label="Written premium"
          value={usd(written)}
          hint="Issued policies"
          to={`${OPERATOR}/portfolio`}
        />
        <Stat
          label="Open claims"
          value={db.claims.filter((c) => c.stage !== "Closed").length}
          hint="Investigation to settlement"
          to={`${OPERATOR}/claims`}
        />
        <Stat
          label="Coverage deficiencies"
          value={db.policies.filter((o) => o.coverage === "Deficiency").length}
          hint="Need an endorsement"
          to={`${OPERATOR}/policies`}
          search={{ tab: "Coverage monitoring" }}
        />
        <Stat
          label="Reinsurance referrals"
          value={db.opps.filter((o) => o.value > o.retention && !o.reinsurance).length}
          hint="Above retention"
          to={`${OPERATOR}/portfolio`}
          search={{ tab: "Reinsurance" }}
        />
        <Stat
          label="Delegated authority"
          value={usd(p.authority)}
          hint={`Limit for ${p.role}`}
          to={`${OPERATOR}/settings`}
          search={{ tab: "Delegated authority" }}
        />
        <Stat
          label="Unread notifications"
          value={unread}
          hint="Events from your workspace"
          to={`${OPERATOR}/settings`}
          search={{ tab: "Notifications" }}
        />
      </div>
      <Panel title="Recent activity" bodyClassName="px-0 py-0">
        <EventTable db={db} />
      </Panel>
    </>
  );
}

function EventTable({ db, record }: { db: HubDb; record?: string }) {
  const rows = db.events.filter((e) => !record || e.record === record).slice(0, 12);
  return (
    <DataTable
      headers={["Event", "Reference", "Role", "Detail", "Time"]}
      rows={rows.map((e) => [
        e.kind,
        e.record,
        e.actor,
        e.detail,
        new Date(e.time).toLocaleString(),
      ])}
      empty="No activity yet."
    />
  );
}

// ---------------------------------------------------------------------------

export function Marketplace({ tab }: { tab: string }) {
  const db = useHub();
  const p = db.profile;
  const [q, setQ] = React.useState("");
  let list = db.opps.filter((o) => inScope(p, o.product));
  const at = (o: (typeof list)[number]) => STAGES.indexOf(o.stage);
  if (tab === "Underwriting")
    list = list.filter((o) => o.stage !== "Opportunity" && o.stage !== "Issued");
  if (tab === "Surveys") list = list.filter((o) => at(o) >= 1);
  if (tab === "Quotations") list = list.filter((o) => at(o) >= 4);
  if (tab === "Placement") list = list.filter((o) => at(o) >= 5);
  if (!isEligible(p)) list = list.filter((o) => o.stage !== "Opportunity");
  list = list.filter((o) => matches(o, q));
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title="Marketplace"
        subtitle="Insurance requirements from other sectors, underwriting cases and quotations."
        actions={
          <ActionDialog
            trigger="Add sector requirement"
            title="Add an insurance requirement"
            description="Stands in for an event from another Beldium sector until the API sends them."
            fields={[
              {
                kind: "select",
                key: "source",
                label: "Originating sector",
                options: [
                  "Mining Hub",
                  "Quality & Control Hub",
                  "Logistics Hub",
                  "Warehousing Hub",
                  "Processing Hub",
                  "Export Hub",
                  "Finance Hub",
                  "Manufacturing Hub",
                ],
                initial: "Logistics Hub",
              },
              { kind: "text", key: "name", label: "Requirement", initial: "New mineral shipment" },
              {
                kind: "select",
                key: "product",
                label: "Insurance class",
                options: p.scope.length ? p.scope : [...PRODUCTS],
              },
              { kind: "number", key: "value", label: "Sum insured (USD)", initial: "100000" },
              {
                kind: "text",
                key: "transaction",
                label: "Source transaction reference",
                initial: "BLD-TXN-NEW",
              },
            ]}
            onSubmit={(v) =>
              createOpportunity({
                source: v["source"]!,
                name: v["name"]!,
                product: v["product"]!,
                value: Number(v["value"]),
                transaction: v["transaction"]!,
              })
            }
          />
        }
      />
      <EligibilityNotice db={db} />
      <TabBar to={`${OPERATOR}/marketplace`} tabs={MARKET_TABS} active={tab} />
      <Panel
        title={tab}
        actions={<SearchBox value={q} onChange={setQ} />}
        bodyClassName="px-0 py-0"
      >
        <DataTable
          headers={["Reference", "Requirement", "Sector", "Class", "Sum insured", "Stage", ""]}
          rows={list.map((o) => [
            o.id,
            o.name,
            o.sector,
            o.product,
            usd(o.value),
            <StatusPill key="s" status={o.stage} />,
            <Button key="b" asChild size="sm" variant="outline">
              <Link to="/insurance/operator/opportunities/$id" params={{ id: o.id }}>
                Open
              </Link>
            </Button>,
          ])}
        />
      </Panel>
    </>
  );
}

export function OpportunityRecord({ id }: { id: string }) {
  const db = useHub();
  const p = db.profile;
  const o = db.opps.find((x) => x.id === id);
  if (!o)
    return (
      <p className="text-sm text-muted-foreground">This opportunity is not in your workspace.</p>
    );
  const next = OPP_FLOW[o.stage];
  const refusal = next ? oppRefusal(p, o, next.action) : null;
  const at = STAGES.indexOf(o.stage);
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title={`${o.id}: ${o.name}`}
        subtitle={`Insurance opportunity · ${o.transaction}`}
        actions={
          <Button asChild size="sm" variant="outline">
            <Link to="/insurance/operator/marketplace">Back to marketplace</Link>
          </Button>
        }
      />
      <StageProgress stages={STAGES} current={o.stage} />
      <Panel title="Underwriting and placement">
        <Definitions
          items={[
            ["Stage", <StatusPill key="s" status={o.stage} />],
            ["Insurance class", o.product],
            ["Sum insured", usd(o.value)],
            ["Indicative rate", `${o.rate}%`],
            ["Illustrative premium", usd(premiumFor(o))],
            ["Quotation version", String(o.version)],
            ["Retention", usd(o.retention)],
            [
              "Reinsurance",
              o.reinsurance
                ? "Confirmed"
                : o.value > o.retention
                  ? "Required before binding"
                  : "Not required",
            ],
            ["Information request", o.request ?? "None"],
          ]}
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {next ? (
            <Button
              size="sm"
              disabled={!!refusal}
              onClick={() => report(advanceOpportunity(o.id, next.action))}
            >
              {next.label}
            </Button>
          ) : (
            <StatusPill status="Issued" />
          )}
          <ActionDialog
            trigger="Request information"
            variant="outline"
            title="Request information"
            fields={[
              {
                kind: "textarea",
                key: "text",
                label: "Information needed",
                initial: "Confirm shipment evidence",
              },
            ]}
            onSubmit={(v) => requestOppInformation(o.id, v["text"] ?? "")}
            disabled={p.role === "Internal Auditor"}
          />
          {o.value > o.retention && !o.reinsurance && (
            <Button
              size="sm"
              variant="outline"
              disabled={!can(p.role, "reinsurance")}
              onClick={() => report(confirmReinsurance(o.id))}
            >
              Confirm reinsurance placement
            </Button>
          )}
        </div>
        {refusal && next && (
          <p className="mt-3 text-xs text-muted-foreground">
            {refusal} This step needs: {ACTION_ROLES[next.action].join(" or ")}.
          </p>
        )}
      </Panel>
      <Panel
        title={`Insurance Risk Passport · IRP-${o.id.slice(-3)}`}
        description="Sector evidence is read only here. It keeps the sector it came from."
      >
        <Definitions
          items={[
            ["Originating sector", o.source],
            ["Sector reference", o.transaction],
            ["Territorial scope", o.route],
            ["Quantity", o.quantity ? `${o.quantity} tonnes` : "Not supplied"],
            ["Execution budget", o.budget ? usd(o.budget) : ""],
            ["Buyer contribution", o.contribution ? usd(o.contribution) : ""],
            ["External financing", o.financing ? usd(o.financing) : ""],
            ["Preliminary estimate", o.estimate ? `${usd(o.estimate)} (not a quote)` : ""],
          ]}
        />
      </Panel>
      <Panel title="Evidence register" bodyClassName="px-0 py-0">
        <DataTable
          headers={["Evidence", "Source", "State"]}
          rows={[
            ["Transaction RFQ", "Marketplace", "Sample"],
            ["Asset or shipment value", o.source, "Sample"],
            ["Route or asset location", o.source, "Sample"],
            ["Risk survey", "Insurance Hub", at >= 2 ? "Completed" : "Pending"],
          ].map((r) => r.map((c, i) => (i === 2 ? <StatusPill key="p" status={c} /> : c)))}
        />
      </Panel>
      <Panel
        title="Contract prerequisites"
        description="Cover starts only when the policy is issued. Client acceptance alone is not cover."
      >
        <Definitions
          items={[
            ["Client acceptance", at >= 5 ? "Recorded" : "Pending"],
            ["Premium reconciliation", at >= 6 ? "Reconciled (no money moved)" : "Pending"],
            ["Binding", at >= 7 ? "Bound" : "Pending"],
            ["Coverage", o.stage === "Issued" ? "Effective" : "Not effective"],
          ]}
        />
      </Panel>
      <Panel title="History" bodyClassName="px-0 py-0">
        <EventTable db={db} record={o.id} />
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------

export function Policies({ tab }: { tab: string }) {
  const db = useHub();
  const [q, setQ] = React.useState("");
  const pending = db.opps.filter((o) => o.stage === "Bound");
  const list = db.policies
    .filter((o) => tab !== "Coverage monitoring" || o.coverage !== "Effective")
    .filter((o) => matches(o, q));
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title="Policies"
        subtitle="Contracts, effective coverage, premiums and servicing."
      />
      <TabBar to={`${OPERATOR}/policies`} tabs={POLICY_TABS} active={tab} />
      {tab === "Pending issuance" ? (
        <Panel title="Bound cover awaiting a policy" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Reference", "Requirement", "Stage", ""]}
            rows={pending.map((o) => [
              o.id,
              o.name,
              <StatusPill key="s" status={o.stage} />,
              <Button key="b" asChild size="sm" variant="outline">
                <Link to="/insurance/operator/opportunities/$id" params={{ id: o.id }}>
                  Open
                </Link>
              </Button>,
            ])}
          />
        </Panel>
      ) : (
        <Panel
          title={tab}
          actions={<SearchBox value={q} onChange={setQ} />}
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Policy", "Insured exposure", "Class", "Premium", "Coverage", "Expiry", ""]}
            rows={list.map((o) => [
              o.id,
              o.name,
              o.product,
              usd(o.premium),
              <StatusPill key="c" status={o.coverage} />,
              o.expiry,
              <Button key="b" asChild size="sm" variant="outline">
                <Link to="/insurance/operator/policies/$id" params={{ id: o.id }}>
                  Open
                </Link>
              </Button>,
            ])}
            empty={
              tab === "Coverage monitoring" ? "Every policy has effective coverage." : undefined
            }
          />
        </Panel>
      )}
    </>
  );
}

export function PolicyRecord({ id }: { id: string }) {
  const db = useHub();
  const p = db.profile;
  const o = db.policies.find((x) => x.id === id);
  if (!o)
    return <p className="text-sm text-muted-foreground">This policy is not in your workspace.</p>;
  const auditor = p.role === "Internal Auditor";
  const policyAuthority = can(p.role, "endorse");
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title={`${o.id}: ${o.name}`}
        subtitle="Insurance contract and coverage record"
        actions={
          <Button asChild size="sm" variant="outline">
            <Link to="/insurance/operator/policies">Back to policies</Link>
          </Button>
        }
      />
      <Panel title="Policy details">
        <Definitions
          items={[
            ["Status", <StatusPill key="s" status={o.status} />],
            ["Coverage", <StatusPill key="c" status={o.coverage} />],
            ["Insured value", usd(o.value)],
            ["Premium", usd(o.premium)],
            ["Deductible", usd(o.deductible)],
            ["Class", o.product],
            ["Expiry", o.expiry],
            ["Territorial scope", o.route],
            ["Version", String(o.version)],
            ["Originating transaction", o.transaction],
            [
              "Finance coverage condition",
              o.coverage === "Effective" ? "Satisfied" : "Review needed",
            ],
          ]}
        />
        <div className="mt-5 flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={auditor}
            onClick={() => report(policyChange(o.id))}
          >
            Record material change
          </Button>
          <ActionDialog
            trigger="Issue endorsement"
            title="Issue endorsement"
            fields={[
              {
                kind: "number",
                key: "value",
                label: "Revised insured limit (USD)",
                initial: String(o.value),
              },
            ]}
            onSubmit={(v) => endorsePolicy(o.id, Number(v["value"]))}
            disabled={!policyAuthority || o.coverage !== "Deficiency"}
          />
          <ActionDialog
            trigger="Declare shipment"
            variant="outline"
            title="Open-cover declaration"
            fields={[
              { kind: "number", key: "value", label: "Shipment value (USD)", initial: "100000" },
              { kind: "text", key: "route", label: "Route", initial: o.route },
            ]}
            onSubmit={(v) => declareShipment(o.id, Number(v["value"]), v["route"] ?? "")}
            disabled={auditor}
          />
          <ActionDialog
            trigger="Renew"
            variant="outline"
            title="Renew policy"
            fields={[{ kind: "date", key: "expiry", label: "New expiry", initial: "2028-12-31" }]}
            onSubmit={(v) => renewPolicy(o.id, v["expiry"] ?? "")}
            disabled={!policyAuthority}
          />
          <Button
            size="sm"
            variant="outline"
            disabled={!policyAuthority}
            onClick={() => report(expirePolicy(o.id))}
          >
            Expire policy
          </Button>
        </div>
      </Panel>
      <Panel
        title={`Insurance Coverage Record · ICR-${o.id}`}
        description="What the Finance Hub and the originating sector see about this cover."
      >
        <Definitions
          items={[
            ["Effective coverage", o.coverage],
            ["Policy", o.id],
            ["Coverage limit", usd(o.value)],
            ["Sector", o.source],
            ["Sent to Finance Hub", "Not yet: needs the insurance API"],
          ]}
        />
      </Panel>
      <Panel title="History" bodyClassName="px-0 py-0">
        <EventTable db={db} record={o.id} />
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------

export function Claims({ tab }: { tab: string }) {
  const db = useHub();
  const [q, setQ] = React.useState("");
  let list = db.claims;
  if (tab === "Disputes") list = list.filter((c) => c.dispute);
  if (tab === "Incidents") list = list.filter((c) => c.stage === "Incident");
  if (tab === "Settlement")
    list = list.filter((c) =>
      ["Approved", "Settled", "Recovery reviewed", "Closed"].includes(c.stage),
    );
  if (tab === "Recoveries")
    list = list.filter((c) => ["Settled", "Recovery reviewed", "Closed"].includes(c.stage));
  list = list.filter((c) => matches(c, q));
  const effective = db.policies.filter((x) => x.coverage === "Effective").map((x) => x.id);
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title="Claims"
        subtitle="Incidents, investigation, loss adjustment, decisions and settlement."
        actions={
          <ActionDialog
            trigger="Report incident"
            title="Report an incident"
            fields={[
              { kind: "text", key: "name", label: "What happened", initial: "Cargo loss" },
              { kind: "select", key: "policy", label: "Policy", options: effective },
              { kind: "number", key: "loss", label: "Estimated loss (USD)", initial: "40000" },
            ]}
            onSubmit={(v) =>
              reportIncident({
                name: v["name"] ?? "",
                policy: v["policy"] ?? "",
                loss: Number(v["loss"]),
              })
            }
            disabled={!can(db.profile.role, "claim")}
          />
        }
      />
      <TabBar to={`${OPERATOR}/claims`} tabs={CLAIM_TABS} active={tab} />
      <Panel
        title={tab}
        actions={<SearchBox value={q} onChange={setQ} />}
        bodyClassName="px-0 py-0"
      >
        <DataTable
          headers={["Claim", "Incident", "Policy", "Reported loss", "Stage", ""]}
          rows={list.map((c) => [
            c.id,
            c.name,
            c.policy,
            usd(c.loss),
            <StatusPill key="s" status={c.dispute ? "Disputed" : c.stage} />,
            <Button key="b" asChild size="sm" variant="outline">
              <Link to="/insurance/operator/claims/$id" params={{ id: c.id }}>
                Open
              </Link>
            </Button>,
          ])}
        />
      </Panel>
    </>
  );
}

export function ClaimRecord({ id }: { id: string }) {
  const db = useHub();
  const p = db.profile;
  const c = db.claims.find((x) => x.id === id);
  if (!c)
    return <p className="text-sm text-muted-foreground">This claim is not in your workspace.</p>;
  const next = CLAIM_FLOW[c.stage];
  const refusal = next ? claimRefusal(p, c, next.action as Action) : null;
  const at = CLAIM_STAGES.indexOf(c.stage);
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title={`${c.id}: ${c.name}`}
        subtitle="Claim and loss assessment"
        actions={
          <Button asChild size="sm" variant="outline">
            <Link to="/insurance/operator/claims">Back to claims</Link>
          </Button>
        }
      />
      <StageProgress stages={CLAIM_STAGES} current={c.stage} />
      <Panel title="Incident and claim">
        <Definitions
          items={[
            ["Policy", c.policy],
            ["Source", c.source],
            ["Stage", <StatusPill key="s" status={c.stage} />],
            ["Reported loss", usd(c.loss)],
            ["Deductible", usd(c.deductible)],
            ["Policy limit", usd(c.limit)],
            ["Payable amount", usd(claimAmount(c))],
            ["Dispute", c.dispute ? `Open: ${c.disputeReason ?? ""}` : "None"],
          ]}
        />
        <p className="mt-3 text-sm text-muted-foreground">{c.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {next ? (
            <Button
              size="sm"
              disabled={!!refusal}
              onClick={() => report(advanceClaim(c.id, next.action))}
            >
              {next.label}
            </Button>
          ) : (
            <StatusPill status="Closed" />
          )}
          <ActionDialog
            trigger="Open dispute"
            variant="outline"
            title="Record a coverage dispute"
            fields={[
              {
                kind: "textarea",
                key: "reason",
                label: "Reason",
                initial: "Coverage interpretation disputed",
              },
            ]}
            onSubmit={(v) => openDispute(c.id, v["reason"] ?? "")}
            disabled={!can(p.role, "claim") || c.dispute}
          />
          <ActionDialog
            trigger="Resolve dispute"
            variant="outline"
            title="Resolve the dispute"
            fields={[{ kind: "textarea", key: "reason", label: "Reasoned resolution" }]}
            onSubmit={(v) => resolveDispute(c.id, v["reason"] ?? "")}
            disabled={!can(p.role, "legal") || !c.dispute}
          />
        </div>
        {refusal && next && (
          <p className="mt-3 text-xs text-muted-foreground">
            {refusal} This step needs: {ACTION_ROLES[next.action].join(" or ")}.
          </p>
        )}
      </Panel>
      <Panel title="Claim evidence and assessment" bodyClassName="px-0 py-0">
        <DataTable
          headers={["Evidence", "From", "State"]}
          rows={[
            ["Incident report", c.source, "Sample"],
            ["Policy wording", "Insurance Hub", "Sample"],
            ["Loss adjustment report", "Loss Adjuster", at >= 3 ? "Completed" : "Pending"],
            ["Coverage decision", "Claims Officer", at >= 4 ? "Completed" : "Pending"],
          ].map((r) => r.map((x, i) => (i === 2 ? <StatusPill key="p" status={x} /> : x)))}
        />
      </Panel>
      <Panel title="Settlement controls">
        <p className="text-sm text-muted-foreground">
          The payable amount is the loss up to the policy limit, less the deductible. Approval and
          payment are separate roles. No money moves until a payment provider is connected.
        </p>
      </Panel>
      <Panel title="History" bodyClassName="px-0 py-0">
        <EventTable db={db} record={c.id} />
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------

export function Portfolio({ tab }: { tab: string }) {
  const db = useHub();
  const gross = db.policies.reduce((a, o) => a + o.value, 0);
  const written = db.policies.reduce((a, o) => a + o.premium, 0);
  const paid = db.claims
    .filter((c) => ["Settled", "Recovery reviewed", "Closed"].includes(c.stage))
    .reduce((a, c) => a + claimAmount(c), 0);
  return (
    <>
      <PageTitle
        title="Portfolio"
        subtitle="Exposure, premium and claims performance, and reinsurance."
      />
      <TabBar to={`${OPERATOR}/portfolio`} tabs={PORTFOLIO_TABS} active={tab} />
      {tab === "Reinsurance" ? (
        <Panel title="Capacity and facultative placement" bodyClassName="px-0 py-0">
          <DataTable
            headers={["Case", "Gross exposure", "Retention", "Required cession", "Placement", ""]}
            rows={db.opps
              .filter((o) => o.value > o.retention)
              .map((o) => [
                o.id,
                usd(o.value),
                usd(o.retention),
                usd(o.value - o.retention),
                <StatusPill key="s" status={o.reinsurance ? "Confirmed" : "Referral required"} />,
                <Button key="b" asChild size="sm" variant="outline">
                  <Link to="/insurance/operator/opportunities/$id" params={{ id: o.id }}>
                    Open
                  </Link>
                </Button>,
              ])}
            empty="No case is above retention."
          />
        </Panel>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Stat
              label="Gross insured exposure"
              value={usd(gross)}
              hint="Active and issued policies"
            />
            <Stat label="Written premium" value={usd(written)} hint="Issued policies" />
            <Stat label="Claims paid" value={usd(paid)} hint="Recorded settlements" />
            <Stat
              label="Loss ratio"
              value={written ? `${((paid / written) * 100).toFixed(1)}%` : "None yet"}
              hint="Claims paid over written premium"
            />
            <Stat
              label="Open claims"
              value={db.claims.filter((c) => c.stage !== "Closed").length}
            />
            <Stat
              label="Reinsurance referrals"
              value={db.opps.filter((o) => o.value > o.retention && !o.reinsurance).length}
            />
          </div>
          <Panel title="Exposure by insurance class" bodyClassName="px-0 py-0">
            <DataTable
              headers={["Class", "Policies", "Gross exposure"]}
              rows={PRODUCTS.map((pr) => [
                pr,
                db.policies.filter((o) => o.product === pr).length,
                usd(db.policies.filter((o) => o.product === pr).reduce((a, o) => a + o.value, 0)),
              ])}
            />
          </Panel>
        </>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

const ACTION_LABELS: Record<Action, string> = {
  underwrite: "take into underwriting",
  survey: "risk survey",
  assess: "assess",
  quote: "quote",
  accept: "record acceptance",
  premium: "reconcile premium",
  bind: "bind",
  issue: "issue policy",
  claim: "register and progress claims",
  adjust: "loss adjustment",
  approve: "approve claims",
  settle: "settle claims",
  legal: "resolve disputes",
  reinsurance: "confirm reinsurance",
  admin: "products and settings",
  endorse: "endorse, renew, expire",
};

export function HubSettings({ tab }: { tab: string }) {
  const db = useHub();
  const app = useApplication();
  const p = db.profile;
  React.useEffect(() => {
    if (tab === "Notifications") markNotificationsRead();
  }, [tab, db.notifications.length]);
  return (
    <>
      <WorkingAsBar />
      <PageTitle
        title="Settings"
        subtitle="Institution profile, products, roles, authority and compliance."
      />
      <TabBar to={`${OPERATOR}/settings`} tabs={SETTINGS_TABS} active={tab} />
      {tab === "Institutional profile" && (
        <Panel title="Institutional profile">
          <Definitions
            items={[
              ["Institution", p.name],
              ["Classification", p.classification],
              ["Family", family(p.classification)],
              ["Jurisdiction", p.jurisdiction],
              ["Eligibility", <StatusPill key="e" status={p.eligibility} />],
              ["Working role", p.role],
            ]}
          />
        </Panel>
      )}
      {tab === "Insurance products" && (
        <Panel
          title="Insurance products"
          actions={
            <ActionDialog
              trigger="Add product"
              title="Add an insurance product"
              fields={[
                {
                  kind: "select",
                  key: "name",
                  label: "Insurance class",
                  options: p.scope.length ? p.scope : [...PRODUCTS],
                },
                { kind: "text", key: "jurisdiction", label: "Jurisdiction", initial: "Nigeria" },
                { kind: "number", key: "rate", label: "Indicative rate (%)", initial: "1.5" },
              ]}
              onSubmit={(v) =>
                addProduct({
                  name: v["name"] ?? "",
                  jurisdiction: v["jurisdiction"] ?? "",
                  rate: Number(v["rate"]),
                })
              }
              disabled={!can(p.role, "admin")}
            />
          }
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Reference", "Class", "Jurisdiction", "Rate", "Status"]}
            rows={db.products.map((o) => [
              o.id,
              o.name,
              o.jurisdiction,
              `${o.rate}%`,
              <StatusPill key="s" status={o.status} />,
            ])}
          />
        </Panel>
      )}
      {tab === "Roles and permissions" && (
        <Panel
          title="Roles and permissions"
          description={`Roles a ${p.classification.toLowerCase()} may use, and what each may do.`}
          bodyClassName="px-0 py-0"
        >
          <DataTable
            headers={["Role", "May"]}
            rows={permittedRoles(p.classification).map((r) => {
              const actions = (Object.keys(ACTION_LABELS) as Action[])
                .filter((a) => can(r, a))
                .map((a) => ACTION_LABELS[a]);
              return [r, actions.join(", ") || "Read only or oversight"];
            })}
          />
        </Panel>
      )}
      {tab === "Delegated authority" && (
        <Panel
          title="Delegated authority"
          description="Nobody can raise their own authority. Positive authority starts only after eligibility is approved."
        >
          <Definitions
            items={[
              ["Underwriting limit (Underwriter, Senior Underwriter)", usd(600000)],
              ["Claims approval limit (Claims Approver)", usd(100000)],
              ["Currency", "USD"],
              ["Coverage assessment", "Claims Officer"],
              ["Final claim approval", "Claims Approver"],
              ["Settlement", "Insurance Finance Officer"],
            ]}
          />
        </Panel>
      )}
      {tab === "Institutional compliance" && (
        <Panel
          title="Institutional compliance"
          description="Eligibility is set by the independent insurance compliance desk. You cannot change it here."
        >
          <Definitions
            items={[
              ["Sample institution eligibility", <StatusPill key="e" status={p.eligibility} />],
              [
                "Your application",
                app ? `${app.status}${app.reference ? ` · ${app.reference}` : ""}` : "Not started",
              ],
              [
                "Current restriction",
                isEligible(p)
                  ? "None"
                  : "New quotations and binding blocked; existing policies keep servicing",
              ],
              ["Regulatory check", "Not externally verified"],
            ]}
          />
          <Button asChild size="sm" className="mt-5">
            <Link to="/insurance/operator/application">Open institution application</Link>
          </Button>
        </Panel>
      )}
      {tab === "Notifications" && (
        <Panel title="Notifications">
          {db.notifications.length ? (
            <ul className="space-y-2 text-sm">
              {db.notifications.slice(0, 30).map((n, i) => (
                <li key={i} className="rounded-lg border p-3">
                  {n}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No notifications.</p>
          )}
        </Panel>
      )}
      {tab === "Audit history" && (
        <Panel title="Audit history" bodyClassName="px-0 py-0">
          <EventTable db={db} />
        </Panel>
      )}
    </>
  );
}
