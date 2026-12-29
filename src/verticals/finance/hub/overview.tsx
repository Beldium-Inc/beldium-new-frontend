import { Link, useNavigate } from "@tanstack/react-router";
import { Activity, Banknote, Clock, Store } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DataTable,
  Facts,
  Panel,
  Pill,
  PracticeBanner,
  Progress,
  Row,
  StatGrid,
  StatTile,
  money,
} from "@/shared/sectors/finance/kit";
import {
  ROLE_PRIORITIES,
  STAGES,
  metrics,
  priorityRecords,
  type HubState,
  stageOf,
} from "./domain";
import { actorOf, change, useHub } from "./store";

/** Pick which sample person you are acting as, so role rules can be tried. */
export function RoleSwitch() {
  const db = useHub();
  const actor = actorOf(db);
  return (
    <div className="hidden items-center gap-2 md:flex">
      <Label htmlFor="practice-role" className="text-xs text-muted-foreground">
        Acting as
      </Label>
      <Select value={actor.id} onValueChange={(id) => change((d) => void (d.actorId = id))}>
        <SelectTrigger id="practice-role" className="h-11 w-64 rounded-xl text-left">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {db.people.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {p.name} · {p.role}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function HubPracticeBanner() {
  return (
    <PracticeBanner>
      This workspace uses a sample verified institution, Meridian Capital Partners, and sample
      people for each role. Use "Acting as" to switch person. Records stay in this browser on this
      site until the finance service is live. No money moves.
    </PracticeBanner>
  );
}

function roleValues(db: HubState): (string | number)[] {
  const role = actorOf(db).role;
  const m = metrics(db);
  const ts = db.tx;
  const rows = priorityRecords(role, db);
  const requested = ts.reduce(
    (n, t) => n + t.disbursements.filter((d) => d.status === "Requested").length,
    0,
  );
  switch (role) {
    case "Institutional administrator":
      return [db.people.length, 0, db.institution.status, db.amendments.length];
    case "Executive representative":
      return [
        money(db.institution.capital),
        money(m.available),
        money(m.deployed),
        money(m.principal),
      ];
    case "Institutional compliance officer":
      return [
        db.institution.status,
        db.institution.condition ? 1 : 0,
        db.institution.docs.length,
        0,
      ];
    case "Relationship manager":
      return [
        m.opportunities,
        rows.length,
        ts.reduce((n, t) => n + t.requests.length, 0),
        m.assessment,
      ];
    case "Credit analyst":
      return [
        m.assessment,
        rows.reduce(
          (n, t) => n + Object.values(t.assessments).filter((a) => a.status !== "Complete").length,
          0,
        ),
        m.decisions,
        rows.length,
      ];
    case "Legal officer":
      return [
        ts.filter((t) => t.commitment === "Binding purchase agreement").length,
        rows.length,
        ts.filter((t) => t.collateral.security !== "Recorded").length,
        rows.filter((t) => t.assessments.Legal.status !== "Complete").length,
      ];
    case "Risk officer":
      return [
        m.alerts,
        ts.filter((t) => t.exception.includes("Collateral")).length,
        ts.filter((t) => t.insurance.status !== "Verified").length,
        ts.filter((t) => t.exception).length,
      ];
    case "Committee member":
    case "Committee chairperson":
      return [m.decisions, rows.length, 0, money(actorOf(db).limit)];
    case "Facility manager":
      return [
        ts.filter((t) => t.decision && !t.facility).length,
        m.active,
        ts.filter((t) => t.decision && !t.conditionsReviewed).length,
        rows.length,
      ];
    case "Treasury officer":
      return [money(m.available), money(m.commit), requested, money(m.repayment)];
    case "Disbursement officer":
      return [
        requested,
        money(ts.reduce((n, t) => n + (t.facility?.amount || 0), 0)),
        money(m.commit - m.deployed),
        m.alerts,
      ];
    case "Portfolio manager":
      return [
        m.active,
        money(m.principal),
        `${Math.round((m.commit / Math.max(db.institution.capital, 1)) * 100)}%`,
        m.alerts,
      ];
    case "Settlement and reconciliation officer":
      return [
        money(m.repayment),
        money(m.principal),
        ts.filter((t) => t.settlement.disputes).length,
        rows.length,
      ];
    default:
      return [
        rows.length,
        ts.filter((t) => t.decision).length,
        db.institution.docs.length,
        db.audit.length,
      ];
  }
}

export function HubOverview() {
  const db = useHub();
  const navigate = useNavigate();
  const actor = actorOf(db);
  const m = metrics(db);
  const rows = priorityRecords(actor.role, db);
  const values = roleValues(db);
  const actions = db.tx.filter((t) => t.stage === 1 || t.risk === "High" || t.stage === 4);
  const recent = [
    ...db.audit,
    ...db.tx.flatMap((t) =>
      t.events.map((e) => ({ event: e.event, ref: t.id, at: e.at, actor: e.sector })),
    ),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 6);
  const util = Math.round((m.commit / Math.max(db.institution.capital, 1)) * 100);
  const goTx = (id: string) =>
    navigate({ to: "/finance/operator/transactions/$id", params: { id } });

  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      <div>
        <h2 className="font-display text-xl font-semibold">{actor.role} overview</h2>
        <p className="text-sm text-muted-foreground">
          Your responsibilities and priority records at {db.institution.name}.
        </p>
      </div>
      <StatGrid>
        {ROLE_PRIORITIES[actor.role].map((label, i) => (
          <StatTile key={label} label={label} value={values[i] ?? 0} hint="Current institution" />
        ))}
      </StatGrid>
      <StatGrid>
        <StatTile
          label="Available capital"
          value={money(m.available)}
          hint="Uncommitted capacity"
          icon={Banknote}
          onClick={() => navigate({ to: "/finance/operator/portfolio" })}
        />
        <StatTile
          label="Capital deployed"
          value={money(m.deployed)}
          hint="Confirmed disbursements"
          icon={Activity}
          onClick={() => navigate({ to: "/finance/operator/portfolio" })}
        />
        <StatTile
          label="Open opportunities"
          value={m.opportunities}
          hint="Marketplace transactions"
          icon={Store}
          onClick={() => navigate({ to: "/finance/operator/marketplace" })}
        />
        <StatTile
          label="Upcoming repayments"
          value={money(m.repayment)}
          hint="Principal and charges"
          icon={Clock}
          onClick={() => navigate({ to: "/finance/operator/transactions" })}
        />
      </StatGrid>

      <Panel title="Priority records" description="Your role's task queue" flush>
        <DataTable
          heads={["Transaction", "Buyer", "Mineral", "Stage", "Status", ""]}
          rows={rows.map((t) => [
            t.id,
            t.buyer,
            t.mineral,
            stageOf(t.stage),
            <Pill key="s">{t.status}</Pill>,
            <Button key="o" size="sm" variant="outline" onClick={() => goTx(t.id)}>
              Open
            </Button>,
          ])}
          empty="No transaction tasks for your role right now."
        />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Action centre"
          description="Items that need attention"
          actions={<Pill tone={m.alerts ? "danger" : "neutral"}>{`${m.alerts} risk alerts`}</Pill>}
        >
          {actions.length ? (
            actions.map((t) => (
              <Row
                key={t.id}
                title={
                  t.exception || (t.stage === 4 ? "Repayment due" : "Complete mandatory assessment")
                }
                sub={`${t.id} · ${t.buyer}`}
              >
                <Pill>{t.risk === "High" ? "High priority" : "Action required"}</Pill>
                <Button size="sm" variant="outline" onClick={() => goTx(t.id)}>
                  Review
                </Button>
              </Row>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No outstanding actions.</p>
          )}
        </Panel>
        <Panel title="Capital utilisation" description="Financial position and governance">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Facility commitments</span>
              <span className="font-semibold">{money(m.commit)}</span>
            </div>
            <Progress value={util} />
            <Facts
              items={{
                "Capital utilisation": `${util}%`,
                "Collateral coverage": `${m.coverage}%`,
                "Pending decisions": m.decisions,
                Compliance: <Pill>{db.institution.status}</Pill>,
              }}
            />
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Recent activity"
          description="Linked to transaction records"
          actions={
            <Button asChild size="sm" variant="outline">
              <Link to="/finance/operator/transactions">View transactions</Link>
            </Button>
          }
        >
          {recent.length ? (
            recent.map((r, i) => (
              <Row key={`${r.at}-${i}`} title={r.event} sub={`${r.actor} · ${r.ref}`}>
                <span className="text-xs text-muted-foreground">{r.at.slice(0, 10)}</span>
              </Row>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No activity yet.</p>
          )}
        </Panel>
        <Panel title="Your access">
          <Facts
            items={{
              Person: actor.name,
              Role: actor.role,
              Institution: db.institution.name,
              Verification: db.institution.status,
              "Delegated authority": money(actor.limit),
              "Data scope": "This institution only",
            }}
          />
        </Panel>
      </div>
    </div>
  );
}
