import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  Facts,
  Notice,
  Panel,
  Pill,
  Progress,
  Row,
  TabBar,
  money,
  num,
  refuse,
  today,
  useFormDialog,
} from "@/shared/sectors/finance/kit";
import {
  ASSESSMENTS,
  SECTORS,
  STAGES,
  authorityCheck,
  gate,
  match,
  may,
  paymentCheck,
  totals,
  type Evidence,
  type HubState,
  type StageName,
  type Tx,
  stageOf,
} from "./domain";
import { HubPracticeBanner } from "./overview";
import { actorOf, change, findTx, stamp, useHub, type HubDb } from "./store";

type Open = ReturnType<typeof useFormDialog>["open"];

/**
 * One transaction across its five stages (app.js transaction()). Every button
 * runs the prototype's handler rules: the role table first (may), then the
 * transaction gate, then the dialog's own checks.
 */
export function TransactionPage({ id, stage }: { id: string; stage?: StageName | undefined }) {
  const db = useHub();
  const navigate = useNavigate();
  const dialog = useFormDialog();
  const t = findTx(db, id);

  if (!t) {
    return (
      <div className="space-y-4">
        <Notice tone="warning">This transaction is not in your institution's records.</Notice>
        <Button asChild variant="outline">
          <Link to="/finance/operator/transactions">Back to the register</Link>
        </Button>
      </div>
    );
  }

  const current: StageName = stage ?? stageOf(t.stage);
  const setStage = (s: StageName) =>
    navigate({ to: "/finance/operator/transactions/$id", params: { id }, search: { stage: s } });
  const act = actions(db, t, dialog.open, setStage);

  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <Link to="/finance/operator/transactions" className="hover:underline">
              Transactions
            </Link>{" "}
            / {t.id}
          </p>
          <h1 className="text-2xl font-semibold">{t.id}</h1>
          <p className="text-sm text-muted-foreground">
            {t.mineral} · {t.buyer} · {t.country}
          </p>
        </div>
        <div className="flex gap-2">
          <Pill>{t.status}</Pill>
          <Pill>{`${t.risk} risk`}</Pill>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Commercial value", money(t.value)],
          ["Financing requirement", money(t.amount)],
          ["Quantity", `${num(t.qty)} t`],
          ["Current stage", stageOf(t.stage)],
        ].map(([k, v]) => (
          <div key={k} className="card-surface px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {k}
            </p>
            <p className="mt-1 font-display text-xl font-semibold">{v}</p>
          </div>
        ))}
      </div>
      {t.exception ? (
        <Notice tone="warning">{t.exception}. Review readiness before going further.</Notice>
      ) : null}
      <TabBar items={STAGES} value={current} onChange={setStage} />

      {current === "Origination" && <Origination db={db} t={t} act={act} />}
      {current === "Assessment" && <AssessmentStage t={t} act={act} />}
      {current === "Financing" && <Financing db={db} t={t} act={act} />}
      {current === "Execution" && <Execution t={t} act={act} />}
      {current === "Settlement" && <Settlement t={t} act={act} />}

      <Panel
        title="Information requests and audit trail"
        actions={
          <Button size="sm" variant="outline" onClick={() => act.request()}>
            Request clarification
          </Button>
        }
      >
        {t.requests.map((r) => (
          <Row key={r.id} title={r.subject} sub={r.response || "Awaiting response"}>
            <Pill>{r.status}</Pill>
            <Button size="sm" variant="outline" onClick={() => act.requestReview(r.id)}>
              Review
            </Button>
          </Row>
        ))}
        {!t.requests.length ? (
          <p className="pb-3 text-sm text-muted-foreground">No open information requests.</p>
        ) : null}
        <div className="mt-2 border-t pt-2">
          {t.audit.slice(0, 6).map((a, i) => (
            <Row key={`${a.at}-${i}`} title={a.event} sub={a.actor}>
              <span className="text-xs text-muted-foreground">{a.at.slice(0, 10)}</span>
            </Row>
          ))}
        </div>
      </Panel>
      {dialog.element}
    </div>
  );
}

type Act = ReturnType<typeof actions>;

function Origination({ db, t, act }: { db: HubState; t: Tx; act: Act }) {
  const allocated = t.miners.reduce((a, m) => a + m.allocated, 0);
  const finCost = Math.round((t.amount * 0.12 * t.days) / 365 + t.amount * 0.01);
  return (
    <div className="space-y-6">
      <Panel
        title="Commercial intelligence"
        description="Read only records from the originating sectors"
        actions={
          <Button size="sm" variant="outline" onClick={() => act.doc(t.evidence[0]!)}>
            View commitment
          </Button>
        }
      >
        <Facts
          items={{
            "Originating pathway": t.origin,
            Buyer: t.buyer,
            "Legal borrower": t.borrower,
            "Contractual obligor": t.obligor,
            "Commercial commitment": t.commitment,
            Reference: t.commitmentRef,
            "Mineral specification": t.grade,
            Destination: t.destination,
            "Payment terms": t.paymentTerms,
            "Execution period": `${t.days} days`,
            "Funding required by": t.fundDate,
            "Repayment source": "Buyer proceeds under commercial contract",
          }}
        />
      </Panel>
      <Panel
        title="Supply aggregation"
        description={`${num(allocated)} of ${num(t.qty)} tonnes allocated`}
        flush
      >
        <div className="px-5 py-4">
          <Progress value={(100 * allocated) / Math.max(t.qty, 1)} />
        </div>
        <DataTable
          heads={["Miner / licence", "Capacity", "Inventory", "Allocated", "Status"]}
          rows={t.miners.map((m) => [
            <div key="m">
              {m.name}
              <p className="text-xs text-muted-foreground">{m.licence}</p>
            </div>,
            `${num(m.capacity)} t`,
            `${num(m.inventory)} t`,
            `${num(m.allocated)} t`,
            <Pill key="v">Verified</Pill>,
          ])}
        />
      </Panel>
      <Panel title="Execution cost and financing requirement" flush>
        <DataTable
          heads={["Sector", "Service provider", "Quote", "Milestone", "Cost"]}
          rows={t.costs.map((c) => [
            c.sector,
            c.provider,
            <button
              key="q"
              type="button"
              className="text-link hover:underline"
              onClick={() => act.cost(c.id)}
            >
              {c.quote}
            </button>,
            c.milestone,
            money(c.unitCost * c.quantity * c.rate),
          ])}
        />
        <div className="border-t px-5 py-4">
          <Facts
            items={{
              "Execution cost": money(t.cost),
              "Buyer contribution": money(t.buyerContribution),
              "External financing": money(t.amount),
              "Expected proceeds": money(t.value),
              "Estimated financing costs": money(finCost),
              "Projected surplus": money(t.value - t.cost - finCost),
            }}
          />
        </div>
      </Panel>
      <Panel title="Transaction passport" description="Provenance and independent evidence">
        {t.evidence.map((e) => (
          <Row
            key={e.id}
            title={e.name.replace(" evidence", "")}
            sub={`${e.detail} · Source: ${e.source} · Updated ${e.issue}`}
          >
            <Pill>{e.status}</Pill>
            <Button size="sm" variant="outline" onClick={() => act.doc(e)}>
              View
            </Button>
            <Button size="sm" variant="ghost" onClick={() => act.request(e)}>
              Flag discrepancy
            </Button>
          </Row>
        ))}
      </Panel>
      <Panel title="Financing product matching">
        {db.products.map((p) => {
          const reasons = match(t, p);
          return (
            <Row
              key={p.name}
              title={p.name}
              sub={reasons.join("; ") || "Within amount, geography, mineral and tenor mandate"}
            >
              <Pill>{reasons.length ? "Not eligible" : "Matched"}</Pill>
            </Row>
          );
        })}
        <div className="flex flex-wrap gap-2 pt-4">
          <Button size="sm" variant="outline" onClick={act.interest}>
            Express interest
          </Button>
          <Button size="sm" variant="outline" onClick={act.decline}>
            Decline
          </Button>
          <Button size="sm" onClick={act.startAssessment}>
            {t.application ? "Continue assessment" : "Start assessment"}
          </Button>
        </div>
      </Panel>
    </div>
  );
}

function AssessmentStage({ t, act }: { t: Tx; act: Act }) {
  return (
    <div className="space-y-6">
      <Panel
        title="Financing application"
        description="Linked to the same transaction passport"
        actions={
          t.application ? (
            <Button size="sm" variant="outline" onClick={act.assign}>
              Assign reviewer
            </Button>
          ) : null
        }
      >
        {t.application ? (
          <Facts
            items={{
              Application: t.application.id,
              Analyst: t.application.analyst,
              "Relationship manager": t.application.manager,
              "Requested amount": money(t.amount),
              Product: t.product,
              "Review deadline": t.application.deadline,
              Status: <Pill>{t.application.status}</Pill>,
            }}
          />
        ) : (
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">No application yet.</p>
            <Button size="sm" onClick={act.startAssessment}>
              Start assessment
            </Button>
          </div>
        )}
      </Panel>
      <Panel
        title="Mandatory due diligence"
        description="All 11 reviews must be complete before the committee can approve"
        actions={
          <Button size="sm" onClick={act.goFinancing}>
            Develop offer
          </Button>
        }
        flush
      >
        <DataTable
          heads={["Assessment", "Finding", "Risk", "Status", ""]}
          rows={ASSESSMENTS.map((a) => {
            const v = t.assessments[a];
            return [
              a,
              v.finding || "Not yet reviewed",
              <Pill key="r">{v.risk}</Pill>,
              <Pill key="s">{v.status}</Pill>,
              <Button key="b" size="sm" variant="outline" onClick={() => act.assess(a)}>
                Assess
              </Button>,
            ];
          })}
        />
      </Panel>
      <Panel title="Transaction data room" flush>
        <DataTable
          heads={["Evidence", "Source", "Version", "Status", ""]}
          rows={t.evidence.map((e) => [
            e.name,
            e.source,
            `v${e.version}`,
            <Pill key="s">{e.status}</Pill>,
            <Button key="b" size="sm" variant="outline" onClick={() => act.doc(e)}>
              Preview
            </Button>,
          ])}
        />
      </Panel>
    </div>
  );
}

function Financing({ db, t, act }: { db: HubState; t: Tx; act: Act }) {
  const offer = t.offers.at(-1);
  const role = actorOf(db).role;
  const conditions: [string, boolean][] = [
    ["Binding commitment", t.commitment === "Binding purchase agreement"],
    ["Evidence complete", t.evidence.every((e) => e.status === "Verified")],
    ["Borrower acceptance", t.accepted],
    ["Security interest recorded", t.collateral.security === "Recorded"],
    ["Insurance verified", t.insurance.status === "Verified"],
    ["Escrow ready", t.escrow.status === "Ready"],
  ];
  return (
    <div className="space-y-6">
      {t.votes.length ? (
        <Panel
          title="Committee voting"
          description="Two matching votes from different members are needed before the chair confirms"
          flush
        >
          <DataTable
            heads={["Voter", "Vote", "Proposed result", "Date"]}
            rows={t.votes.map((v) => [
              db.people.find((p) => p.id === v.userId)?.name ?? v.userId,
              v.vote,
              v.result,
              v.at.slice(0, 10),
            ])}
          />
        </Panel>
      ) : null}
      <Panel
        title="Financing offer"
        description="Draft, revise and negotiate on the same origination record"
        actions={
          <Button size="sm" onClick={act.offer}>
            {offer ? "Revise offer" : "Draft offer"}
          </Button>
        }
      >
        {offer ? (
          <Facts
            items={{
              Instrument: t.product,
              Amount: money(offer.amount),
              Tenor: `${offer.tenor} days`,
              "Annual pricing": `${offer.rate}%`,
              Fee: money(offer.fee),
              Security: offer.security,
              Covenants: offer.covenants,
              Conditions: offer.conditions,
              "Offer validity": offer.validity,
              Version: offer.version,
              Status: <Pill>{offer.status}</Pill>,
            }}
          />
        ) : (
          <p className="text-sm text-muted-foreground">No offer drafted.</p>
        )}
      </Panel>
      {t.offers.length ? (
        <Panel title="Offer history" flush>
          <DataTable
            heads={["Version", "Amount", "Tenor", "Pricing", "Status"]}
            rows={t.offers.map((o) => [
              `v${o.version}`,
              money(o.amount),
              `${o.tenor} days`,
              `${o.rate}%`,
              <Pill key="s">{o.status}</Pill>,
            ])}
          />
        </Panel>
      ) : null}
      <Panel
        title="Credit committee"
        description="Independent committee decision, then the borrower's separate acceptance"
        actions={
          <Button size="sm" onClick={act.decision}>
            {role === "Committee chairperson"
              ? "Confirm committee outcome"
              : "Record committee vote"}
          </Button>
        }
      >
        {t.decision ? (
          <Facts
            items={{
              Decision: <Pill>{t.decision.result}</Pill>,
              "Decision maker": t.decision.reviewer,
              Rationale: t.decision.reason,
              Recorded: t.decision.at,
              "Borrower acceptance": t.accepted ? "Accepted separately" : "Pending",
            }}
          />
        ) : (
          <p className="text-sm text-muted-foreground">No committee decision recorded.</p>
        )}
      </Panel>
      <Panel title="Facility conditions">
        {conditions.map(([k, v]) => (
          <Row key={k} title={k}>
            <Pill>{v ? "Complete" : "Pending"}</Pill>
          </Row>
        ))}
        <div className="flex flex-wrap gap-2 pt-4">
          <Button size="sm" variant="outline" onClick={act.accept}>
            Record borrower acceptance
          </Button>
          <Button size="sm" variant="outline" onClick={act.prepare}>
            Prepare security and escrow
          </Button>
          <Button size="sm" onClick={act.activate}>
            Activate facility
          </Button>
        </div>
      </Panel>
    </div>
  );
}

function Execution({ t, act }: { t: Tx; act: Act }) {
  const f = t.facility;
  const z = totals(t);
  return (
    <div className="space-y-6">
      <Panel
        title="Facility and disbursement"
        description={`Facility linked to the approved offer · Treasury reserved ${money(t.fundingReserved || 0)}`}
        actions={
          <>
            <Button size="sm" variant="outline" onClick={act.reserve}>
              Reserve funding
            </Button>
            <Button size="sm" onClick={act.disburse}>
              Request disbursement
            </Button>
          </>
        }
      >
        {f ? (
          <Facts
            items={{
              Facility: f.id,
              "Approved amount": money(f.amount),
              Deployed: money(z.deployed),
              "Undrawn balance": money(f.amount - z.deployed),
              Maturity: f.maturity,
              Status: <Pill>{f.status}</Pill>,
            }}
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            No active facility. Complete the financing conditions first.
          </p>
        )}
      </Panel>
      <Panel title="Milestone disbursements" flush>
        <DataTable
          heads={["Sector", "Beneficiary", "Amount", "Evidence", "Status", ""]}
          rows={t.disbursements.map((d) => [
            d.sector,
            d.beneficiary,
            money(d.amount),
            d.evidence,
            <Pill key="s">{d.status}</Pill>,
            d.status === "Requested" ? (
              <Button key="b" size="sm" variant="outline" onClick={() => act.pay(d.id)}>
                Review
              </Button>
            ) : (
              "—"
            ),
          ])}
          empty="No disbursements recorded."
        />
      </Panel>
      <Panel
        title="Collateral and security"
        description="Operational stock is not automatically enforceable security"
        actions={
          <Button size="sm" variant="outline" onClick={act.revalue}>
            Revalue
          </Button>
        }
      >
        <Facts
          items={{
            Asset: t.collateral.asset,
            Owner: t.collateral.owner,
            Valuation: money(t.collateral.value),
            "Loan to value": `${Math.round(((f?.amount || t.amount) / t.collateral.value) * 100)}%`,
            "Security interest": t.collateral.security,
            Encumbrances: t.collateral.encumbrance,
            "Valuation date": t.collateral.valuationDate,
          }}
        />
      </Panel>
      <Panel title="Insurance and settlement arrangements">
        <Facts
          items={{
            Insurer: t.insurance.provider,
            Policy: t.insurance.policy,
            Coverage: money(t.insurance.coverage),
            Expiry: t.insurance.expiry,
            Beneficiary: t.insurance.beneficiary,
            Status: <Pill>{t.insurance.status}</Pill>,
            "Escrow provider": t.escrow.provider,
            "Escrow reference": t.escrow.reference,
            Readiness: <Pill>{t.escrow.status}</Pill>,
          }}
        />
      </Panel>
      <Panel
        title="Operational timeline"
        description="Updates from the originating sector hubs"
        actions={
          <Button size="sm" variant="outline" onClick={act.sector}>
            Add a sample sector update
          </Button>
        }
      >
        {t.events.map((e, i) => (
          <Row
            key={`${e.at}-${i}`}
            title={e.event}
            sub={`${e.sector} · ${e.operator} · ${e.evidence}`}
          >
            <Pill>{e.status}</Pill>
            <span className="text-xs text-muted-foreground">{e.at.slice(0, 10)}</span>
          </Row>
        ))}
        {!t.events.length ? (
          <p className="text-sm text-muted-foreground">Waiting for sector events.</p>
        ) : null}
      </Panel>
    </div>
  );
}

function Settlement({ t, act }: { t: Tx; act: Act }) {
  const z = totals(t);
  return (
    <div className="space-y-6">
      <Panel
        title="Repayment obligations"
        description="Principal and charges are tracked separately"
        actions={
          <Button size="sm" onClick={act.repay}>
            Record repayment
          </Button>
        }
      >
        <Facts
          items={{
            "Outstanding principal": money(z.principalDue),
            "Outstanding charges": money(z.chargesDue),
            "Principal repaid": money(z.principal),
            "Charges repaid": money(z.charges),
            Maturity: t.facility?.maturity || "Not activated",
            "Buyer proceeds received": money(t.settlement.buyerPaid),
          }}
        />
      </Panel>
      <Panel title="Repayment receipts" flush>
        <DataTable
          heads={["Date", "Principal", "Charges", "Reference", "Status"]}
          rows={t.repayments.map((r) => [
            r.date,
            money(r.principal),
            money(r.charges),
            r.ref,
            <Pill key="s">Reconciled</Pill>,
          ])}
          empty="No repayments recorded."
        />
      </Panel>
      <Panel
        title="Contractual settlement waterfall"
        description="Sample contract allocation. Beldium holds no customer funds."
        actions={
          <>
            <Button size="sm" variant="outline" onClick={act.buyerPay}>
              Record buyer proceeds
            </Button>
            <Button size="sm" variant="outline" onClick={act.reconcile}>
              Reconcile allocation
            </Button>
            <Button size="sm" onClick={act.closeTx}>
              Close transaction
            </Button>
          </>
        }
      >
        <Facts
          items={{
            "Buyer proceeds": money(t.settlement.buyerPaid),
            "Principal allocation": money(z.principal),
            "Financing charges": money(z.charges),
            "Other contractual obligations": money(t.settlement.allocated),
            "Unallocated proceeds": money(
              Math.max(
                0,
                t.settlement.buyerPaid - z.principal - z.charges - t.settlement.allocated,
              ),
            ),
            "Closure status": t.settlement.closed ? "Closed" : "Open",
          }}
        />
      </Panel>
    </div>
  );
}

// ---- Handlers (app.js handle()) --------------------------------------------

function actions(db: HubState, t: Tx, open: Open, setStage: (s: StageName) => void) {
  const actor = actorOf(db);
  const role = actor.role;
  const id = t.id;

  /** Role table first, then the transaction gate. */
  const allowed = (action: string, gateAction = action) => {
    if (!may(role, action)) {
      refuse(
        `A ${role.toLowerCase()} can't do this. Switch person with "Acting as" to try another role.`,
      );
      return false;
    }
    const err = gate(db, t, gateAction, role);
    if (err) {
      refuse(err);
      return false;
    }
    return true;
  };

  /** Edit this transaction; return an error to refuse. */
  const edit = (event: string, fn: (x: Tx, d: HubDb) => string | void) =>
    change(
      (d) => {
        const x = findTx(d, id);
        if (!x) return "Transaction not found";
        return fn(x, d);
      },
      { event, tx: id },
    );

  const doc = (e: Evidence) =>
    open({
      title: e.name,
      description: "Sample record. Not an authentic regulatory, commercial or laboratory document.",
      body: (
        <Facts
          items={{
            Reference: e.id,
            "Issuing entity": e.issuer,
            "Issue date": e.issue,
            Expiry: e.expiry,
            Version: e.version,
            Status: <Pill>{e.status}</Pill>,
            Detail: e.detail,
            "Earlier versions": e.history.length || "None",
          }}
        />
      ),
    });

  const request = (e?: Evidence) => {
    if (!allowed(e ? "flag" : "request", "request")) return;
    open({
      title: e ? "Flag a discrepancy" : "Information request",
      fields: [
        { name: "subject", label: "Subject", value: e ? `Discrepancy: ${e.name}` : "", wide: true },
        { name: "deadline", label: "Response deadline", type: "date", value: "2027-01-10" },
        { name: "detail", label: "Information needed", type: "textarea" },
      ],
      submitLabel: "Send request",
      done: "Information request created",
      onSubmit: (v) =>
        edit("Information request created", (x) => {
          x.requests.push({
            id: `REQ-${Date.now()}`,
            subject: v.subject,
            deadline: v.deadline,
            detail: v.detail,
            originator: role,
            recipient: "Originating sector",
            status: "Pending",
            response: "",
          });
        }),
    });
  };

  return {
    doc,
    request,
    cost: (costId: string) => {
      const c = t.costs.find((x) => x.id === costId);
      if (!c) return;
      open({
        title: "Originating quotation",
        body: (
          <Facts
            items={{
              Sector: c.sector,
              Provider: c.provider,
              Description: c.description,
              Quantity: c.quantity,
              "Unit cost": money(c.unitCost),
              Currency: c.currency,
              "Exchange rate": c.rate,
              Quotation: c.quote,
              Status: c.status,
              Milestone: c.milestone,
            }}
          />
        ),
      });
    },
    requestReview: (reqId: string) => {
      if (!allowed("requestReview", "request")) return;
      const r = t.requests.find((x) => x.id === reqId);
      if (!r) return;
      open({
        title: r.subject,
        fields: [
          { name: "response", label: "Response", type: "textarea", value: r.response || "" },
          {
            name: "status",
            label: "Review status",
            type: "select",
            options: ["Pending", "Responded", "Accepted", "Reopened"],
            value: r.status,
          },
        ],
        done: "Information request updated",
        onSubmit: (v) =>
          edit("Information request updated", (x) => {
            const q = x.requests.find((y) => y.id === reqId);
            if (q) Object.assign(q, v);
          }),
      });
    },
    interest: () => {
      if (!allowed("interest", "assess")) return;
      edit("Institutional interest recorded", (x) => {
        x.requests.push({
          id: `REQ-${Date.now()}`,
          subject: "Expression of interest",
          status: "Pending",
          response: "",
        });
      });
      toast.success("Interest recorded");
    },
    decline: () => {
      if (!allowed("decline")) return;
      edit("Opportunity declined", (x) => void (x.status = "Declined"));
      toast.success("Opportunity declined");
    },
    startAssessment: () => {
      if (t.application) return setStage("Assessment");
      if (!allowed("startAssessment", "assess")) return;
      const products = db.products.filter((p) => !match(t, p).length);
      if (!products.length) return refuse("No product matches this opportunity");
      open({
        title: "Start financing assessment",
        fields: [
          {
            name: "product",
            label: "Financing product",
            type: "select",
            options: products.map((p) => p.name),
            value: products[0]!.name,
          },
          { name: "analyst", label: "Assigned analyst", value: "Amina Yusuf" },
          { name: "manager", label: "Relationship manager", value: actor.name },
          { name: "deadline", label: "Review deadline", type: "date", value: "2027-01-10" },
        ],
        submitLabel: "Create application",
        done: "Application started",
        onSubmit: (v) => {
          const err = edit("Application started", (x) => {
            x.application = {
              id: `${x.id}-APP`,
              analyst: v.analyst,
              manager: v.manager,
              deadline: v.deadline,
              status: "Under assessment",
            };
            x.product = v.product;
            x.stage = 1;
            x.status = "Under assessment";
          });
          if (!err) setStage("Assessment");
          return err;
        },
      });
    },
    assign: () => {
      if (!allowed("assign", "assess") || !t.application) return;
      open({
        title: "Assign financing application",
        fields: [
          { name: "analyst", label: "Analyst", value: t.application.analyst },
          { name: "manager", label: "Relationship manager", value: t.application.manager },
          {
            name: "status",
            label: "Application status",
            type: "select",
            options: [
              "Under assessment",
              "Returned",
              "Rejected",
              "Withdrawn",
              "Further information requested",
            ],
            value: t.application.status,
          },
        ],
        done: "Application updated",
        onSubmit: (v) =>
          edit(
            "Application updated",
            (x) => void (x.application && Object.assign(x.application, v)),
          ),
      });
    },
    assess: (name: (typeof ASSESSMENTS)[number]) => {
      if (!allowed("assess")) return;
      if (!t.application) return refuse("Start an application first");
      if (
        (role === "Legal officer" && name !== "Legal") ||
        (role === "Risk officer" &&
          !["Financial", "Collateral", "Insurance", "Environmental & social"].includes(name))
      )
        return refuse("This assessment is not assigned to your role");
      const item = t.assessments[name];
      open({
        title: `${name} assessment`,
        fields: [
          { name: "finding", label: "Independent finding", type: "textarea", value: item.finding },
          {
            name: "risk",
            label: "Risk",
            type: "select",
            options: ["Low", "Moderate", "High"],
            value: item.risk,
          },
          {
            name: "status",
            label: "Review status",
            type: "select",
            options: ["Pending", "Complete", "Further information required"],
            value: item.status,
          },
          { name: "evidence", label: "Evidence reference", value: t.evidence[0]?.id ?? "" },
        ],
        done: `${name} assessment recorded`,
        onSubmit: (v) => {
          if (
            v.status === "Complete" &&
            t.evidence.some((e) => e.status !== "Verified") &&
            ["Technical", "Legal", "Operational", "Insurance"].includes(name)
          )
            return "Resolve missing mandatory evidence first";
          return edit(`${name} assessment recorded`, (x) => {
            Object.assign(x.assessments[name], v, {
              reviewer: role,
              reviewerId: actor.id,
              at: stamp(),
            });
          });
        },
      });
    },
    goFinancing: () =>
      t.application ? setStage("Financing") : refuse("Start an assessment first"),
    offer: () => {
      if (!allowed("offer")) return;
      if (!t.application) return refuse("Start an application first");
      const o = t.offers.at(-1) ?? {
        amount: t.amount,
        tenor: 90,
        rate: 12,
        fee: t.amount * 0.01,
        security: "Inventory and receivables",
        covenants: "Maintain collateral coverage",
        conditions: "Binding purchase agreement; verified evidence; insurance and escrow",
        validity: "2027-01-31",
      };
      open({
        title: "Financing offer",
        fields: [
          { name: "amount", label: "Amount USD", type: "number", value: o.amount },
          { name: "tenor", label: "Tenor (days)", type: "number", value: o.tenor },
          { name: "rate", label: "Annual pricing %", type: "number", value: o.rate },
          { name: "fee", label: "Fee USD", type: "number", value: o.fee },
          { name: "security", label: "Security", value: o.security },
          { name: "covenants", label: "Covenants", value: o.covenants },
          {
            name: "conditions",
            label: "Conditions precedent",
            type: "textarea",
            value: o.conditions,
          },
          { name: "validity", label: "Offer valid until", type: "date", value: o.validity },
          {
            name: "status",
            label: "Offer status",
            type: "select",
            options: ["Draft", "Internal review", "Negotiation", "Counteroffer", "Withdrawn"],
            value: "Draft",
          },
        ],
        submitLabel: "Save offer",
        done: "Offer version saved",
        onSubmit: (v) => {
          const n = { amount: +v.amount, tenor: +v.tenor, rate: +v.rate, fee: +v.fee };
          const product = db.products.find((p) => p.name === t.product);
          if (
            !product ||
            n.amount <= 0 ||
            n.amount > t.amount ||
            n.amount < product.min ||
            n.amount > product.max ||
            n.tenor > product.tenor ||
            n.rate < 0 ||
            n.fee < 0
          )
            return "The offer is above the financing need or outside the product mandate";
          return edit("Offer version saved", (x) => {
            x.offers.push({ ...v, ...n, creator: actor.id, version: x.offers.length + 1 });
            x.votes = [];
            x.accepted = false;
            x.decision = null;
            x.stage = 2;
            x.status = "Under assessment";
          });
        },
      });
    },
    decision: () => {
      if (!allowed("decision", "approve")) return;
      if (!authorityCheck(actor, t.offers.at(-1)?.amount || 0))
        return refuse("This offer is above your delegated approval authority");
      open({
        title: role === "Committee chairperson" ? "Confirm committee outcome" : "Committee vote",
        description:
          "Once the finance service is live, this step asks for your second factor again.",
        fields: [
          {
            name: "result",
            label: "Decision",
            type: "select",
            options: [
              "Approved",
              "Conditional approval",
              "Rejected",
              "Deferred",
              "Additional information required",
            ],
            value: "Approved",
          },
          {
            name: "vote",
            label: "Vote",
            type: "select",
            options: ["Approve", "Reject", "Abstain"],
            value: "Approve",
          },
          {
            name: "conflict",
            label: "Conflict of interest declared",
            type: "select",
            options: ["No", "Yes"],
            value: "No",
          },
          { name: "reason", label: "Rationale and conditions", type: "textarea" },
        ],
        submitLabel: "Record",
        done: role === "Committee chairperson" ? "Committee outcome confirmed" : "Vote recorded",
        onSubmit: (v) => {
          if (v.conflict === "Yes") return "A member with a conflict must step aside";
          if (
            t.offers.at(-1)?.creator === actor.id ||
            Object.values(t.assessments).some((x) => x.reviewerId === actor.id)
          )
            return "Assessment and approval need different people";
          if (role === "Committee member") {
            if (t.votes.some((x) => x.userId === actor.id)) return "You have already voted";
            return edit("Committee vote recorded", (x) => {
              x.votes.push({
                userId: actor.id,
                vote: v.vote,
                result: v.result,
                reason: v.reason,
                at: stamp(),
              });
            });
          }
          if (t.votes.filter((x) => x.vote === "Approve" && x.result === v.result).length < 2)
            return "Two different committee members must vote Approve with the same result first";
          return edit("Committee outcome confirmed", (x) => {
            x.decision = {
              result: v.result,
              reason: v.reason,
              reviewer: `${actor.name} (chair)`,
              reviewerId: actor.id,
              at: today(),
            };
            x.status = v.result;
            const last = x.offers.at(-1);
            if (last) last.status = v.result;
            x.accepted = false;
          });
        },
      });
    },
    accept: () => {
      if (!allowed("accept")) return;
      if (!t.decision || !["Approved", "Conditional approval"].includes(t.decision.result))
        return refuse("An approved offer is needed first");
      open({
        title: "Borrower acceptance",
        description:
          "This records the borrower's acceptance. It is not an approval by your institution.",
        fields: [{ name: "ref", label: "Acceptance reference", value: `SIGNED-${t.id}` }],
        submitLabel: "Record acceptance",
        done: "Borrower acceptance recorded",
        onSubmit: (v) =>
          edit("Borrower acceptance recorded", (x) => {
            x.accepted = true;
            x.offerAcceptance = v.ref;
            const last = x.offers.at(-1);
            if (last) last.status = "Accepted";
          }),
      });
    },
    prepare: () => {
      if (!allowed("prepare")) return;
      open({
        title: "Security and escrow readiness",
        fields: [
          {
            name: "security",
            label: "Security interest",
            type: "select",
            options: ["Pending", "Recorded"],
            value: "Recorded",
          },
          {
            name: "escrow",
            label: "External escrow readiness",
            type: "select",
            options: ["Pending", "Ready"],
            value: "Ready",
          },
          {
            name: "conditions",
            label: "Review notes",
            type: "textarea",
            value: "Security and external escrow reviewed",
          },
        ],
        done: "Security and escrow review recorded",
        onSubmit: (v) =>
          edit("Security and escrow review recorded", (x) => {
            x.collateral.security = v.security;
            x.escrow.status = v.escrow;
            x.conditionsReviewed = true;
          }),
      });
    },
    activate: () => {
      if (!allowed("activate")) return;
      if (t.facility) return refuse("This facility already exists");
      if (t.decision?.result === "Conditional approval" && !t.conditionsReviewed)
        return refuse("Review the approval conditions first");
      const err = edit("Facility activated", (x) => {
        const last = x.offers.at(-1);
        if (!last) return "No offer";
        x.facility = {
          id: `${x.id}-FAC`,
          amount: last.amount,
          status: "Active",
          maturity: new Date(Date.now() + last.tenor * 86400000).toISOString().slice(0, 10),
        };
        x.stage = 3;
        x.status = "Active facility";
        return "";
      });
      if (err) return refuse(err);
      toast.success("Facility activated (practice)");
      setStage("Execution");
    },
    reserve: () => {
      if (!allowed("reserve")) return;
      if (!t.facility || t.facility.status !== "Active")
        return refuse("Activate the facility first");
      const facility = t.facility;
      open({
        title: "Reserve funding",
        fields: [{ name: "amount", label: "USD reserved", type: "number", value: facility.amount }],
        done: "Funding reserved",
        onSubmit: (v) => {
          const n = +v.amount;
          if (n <= 0 || n > facility.amount)
            return "The reservation is above the approved facility";
          return edit("Treasury funding reserved", (x) => void (x.fundingReserved = n));
        },
      });
    },
    disburse: () => {
      if (!allowed("disburse")) return;
      open({
        title: "Milestone disbursement request",
        fields: [
          {
            name: "sector",
            label: "Sector expenditure",
            type: "select",
            options: SECTORS,
            value: SECTORS[0],
          },
          { name: "amount", label: "Requested amount USD", type: "number", value: 10000 },
          {
            name: "evidence",
            label: "Milestone evidence reference",
            type: "select",
            options: t.evidence.map((e) => e.id),
            value: t.evidence[1]?.id ?? "",
          },
        ],
        submitLabel: "Submit request",
        done: "Disbursement request created",
        onSubmit: (v) => {
          const n = +v.amount;
          const c = t.costs.find((x) => x.sector === v.sector);
          const live = t.disbursements.filter((d) => d.status !== "Rejected");
          const reserved = live.reduce((a, d) => a + d.amount, 0);
          const sectorReserved = live
            .filter((d) => d.sector === v.sector)
            .reduce((a, d) => a + d.amount, 0);
          if (
            !c ||
            !t.facility ||
            n <= 0 ||
            reserved + n > t.facility.amount ||
            sectorReserved + n > c.unitCost * c.quantity
          )
            return "The request is above the remaining facility or sector budget";
          if (!t.evidence.some((e) => e.id === v.evidence && e.status === "Verified"))
            return "Verified supporting evidence is needed";
          if (!t.fundingReserved || t.fundingReserved < reserved + n)
            return "Treasury must reserve enough funding first";
          return edit("Disbursement request created", (x) => {
            x.disbursements.push({
              id: `D-${Date.now()}`,
              sector: v.sector,
              amount: n,
              beneficiary: c.provider,
              status: "Requested",
              evidence: v.evidence,
              maker: actor.id,
            });
          });
        },
      });
    },
    pay: (dId: string) => {
      if (!allowed("pay", "disburse")) return;
      const d = t.disbursements.find((x) => x.id === dId);
      if (!d) return;
      if (!paymentCheck(actor, d))
        return refuse(
          "A different person from the requester, with enough authority, must review it",
        );
      open({
        title: "Disbursement review",
        description:
          "A record only. No money moves. Once the finance service is live, this step asks for your second factor again.",
        fields: [
          {
            name: "decision",
            label: "Decision",
            type: "select",
            options: ["Paid", "Rejected", "Returned for clarification"],
            value: "Paid",
          },
          { name: "amount", label: "Approved amount", type: "number", value: d.amount },
        ],
        submitLabel: "Record decision",
        done: "Disbursement decision recorded",
        onSubmit: (v) => {
          if (+v.amount <= 0 || +v.amount > d.amount)
            return "The approved amount must be above zero and not above the request";
          return edit("Disbursement decision recorded", (x) => {
            const y = x.disbursements.find((q) => q.id === dId);
            if (y) Object.assign(y, { amount: +v.amount, status: v.decision, checker: actor.id });
          });
        },
      });
    },
    revalue: () => {
      if (!allowed("revalue")) return;
      open({
        title: "Collateral revaluation",
        fields: [
          { name: "value", label: "Valuation USD", type: "number", value: t.collateral.value },
          { name: "date", label: "Valuation date", type: "date", value: today() },
        ],
        done: "Collateral valuation updated",
        onSubmit: (v) => {
          if (+v.value <= 0) return "Enter a valuation above zero";
          return edit("Collateral valuation updated", (x) => {
            x.collateral.value = +v.value;
            x.collateral.valuationDate = v.date;
            if (x.collateral.value < (x.facility?.amount || x.amount)) {
              x.risk = "High";
              x.exception = "Collateral shortfall";
            }
          });
        },
      });
    },
    sector: () =>
      open({
        title: "Sample sector update",
        description:
          "In the live service the sector hubs send these. Here you can add one to see its effect.",
        fields: [
          {
            name: "event",
            label: "Update",
            type: "select",
            options: [
              "Binding purchase agreement verified",
              "All evidence reviewed",
              "Insurance renewed",
              "Logistics delay recorded",
              "Buyer acceptance recorded",
              "Mobilisation completed",
            ],
            value: "All evidence reviewed",
          },
        ],
        submitLabel: "Add update",
        done: "Sector update added",
        onSubmit: (v) =>
          edit(v.event, (q) => {
            if (v.event === "Binding purchase agreement verified")
              q.commitment = "Binding purchase agreement";
            if (v.event === "All evidence reviewed") {
              q.evidence.forEach((e) => (e.status = "Verified"));
              q.exception = "";
              q.risk = "Moderate";
            }
            if (v.event === "Insurance renewed") {
              q.insurance.status = "Verified";
              q.insurance.expiry = "2027-12-31";
              const ins = q.evidence[7];
              if (ins) ins.status = "Verified";
              q.exception = "";
              q.risk = "Moderate";
            }
            if (v.event === "Logistics delay recorded") {
              q.exception = "Logistics delay";
              q.risk = "High";
              q.status = "Exception";
            }
            if (v.event === "Buyer acceptance recorded") {
              q.stage = 4;
              q.status = "Awaiting repayment";
            }
            q.events.push({
              sector: "Sample sector hub",
              event: v.event,
              operator: "Sample operator",
              at: stamp(),
              evidence: q.evidence[0]?.id ?? "",
              status: "Confirmed",
            });
          }),
      }),
    buyerPay: () => {
      if (!allowed("buyerPay", "settle")) return;
      if (!t.facility) return refuse("Activate a facility before settlement");
      open({
        title: "Buyer payment receipt",
        fields: [{ name: "amount", label: "Buyer proceeds USD", type: "number", value: t.value }],
        done: "Buyer proceeds recorded",
        onSubmit: (v) => {
          if (+v.amount < 0 || +v.amount > t.value)
            return "The amount must be between zero and the commercial value";
          return edit("Buyer proceeds recorded", (x) => {
            x.settlement.buyerPaid = +v.amount;
            x.stage = 4;
            x.status = "Awaiting repayment";
          });
        },
      });
    },
    repay: () => {
      if (!allowed("repay", "settle")) return;
      const z = totals(t);
      open({
        title: "Repayment allocation",
        fields: [
          { name: "principal", label: "Principal USD", type: "number", value: z.principalDue },
          { name: "charges", label: "Charges USD", type: "number", value: z.chargesDue },
          { name: "ref", label: "Payment reference", value: `PAY-${Date.now()}` },
        ],
        done: "Repayment reconciled",
        onSubmit: (v) => {
          const p = +v.principal;
          const c = +v.charges;
          if (
            p < 0 ||
            c < 0 ||
            p + c <= 0 ||
            p > z.principalDue ||
            c > z.chargesDue ||
            p + c > t.settlement.buyerPaid - z.principal - z.charges - t.settlement.allocated
          )
            return "The allocation is above what is owed or what the buyer paid";
          return edit(
            "Repayment reconciled",
            (x) => void x.repayments.push({ principal: p, charges: c, ref: v.ref, date: today() }),
          );
        },
      });
    },
    reconcile: () => {
      if (!allowed("reconcile", "settle")) return;
      const z = totals(t);
      const available = t.settlement.buyerPaid - z.principal - z.charges;
      open({
        title: "Settlement waterfall reconciliation",
        fields: [
          {
            name: "allocated",
            label: "Other obligations and residual proceeds USD",
            type: "number",
            value: Math.max(0, available),
          },
          {
            name: "basis",
            label: "Contractual basis",
            type: "textarea",
            value: "Contractual distribution to upstream operators and residual beneficiary",
          },
        ],
        done: "Settlement waterfall reconciled",
        onSubmit: (v) => {
          if (+v.allocated < 0 || +v.allocated > available)
            return "The allocation is above the buyer receipts";
          return edit("Settlement waterfall reconciled", (x) => {
            x.settlement.allocated = +v.allocated;
            x.settlement.basis = v.basis;
          });
        },
      });
    },
    closeTx: () => {
      if (!allowed("closeTx", "settle")) return;
      const z = totals(t);
      if (
        !t.facility ||
        !t.settlement.buyerPaid ||
        z.principalDue ||
        z.chargesDue ||
        t.settlement.buyerPaid !== z.principal + z.charges + t.settlement.allocated ||
        t.exception ||
        t.settlement.disputes
      )
        return refuse(
          "Closure is blocked: reconcile every obligation and resolve exceptions first",
        );
      edit("Transaction closed", (x) => {
        x.settlement.closed = true;
        if (x.facility) x.facility.status = "Closed";
        x.stage = 4;
        x.status = "Completed";
      });
      toast.success("Transaction closed");
    },
  };
}
