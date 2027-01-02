import { Link } from "@tanstack/react-router";
import * as React from "react";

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
import { cn } from "@/lib/utils";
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
  report,
} from "@/shared/sectors/manufacturing/ui";
import {
  HUB_ROLES,
  JOURNEY,
  PARTICIPATION_MODELS,
  allowedTabs,
  availableCapacity,
  eligible,
  fmt,
  journeyDone,
  lce,
  readiness,
  recoveredLce,
  screenFor,
  totalCapacity,
  type Decisions,
  type HubDb,
  type HubRole,
  type HubSection,
  type ParticipationModel,
} from "./domain";
import {
  addRecord,
  createBid,
  editDemand,
  moveBid,
  recordCosts,
  recordDiscrepancy,
  registerFacility,
  resetHub,
  resolveDiscrepancy,
  runStep,
  setDecision,
  setProfile,
  submitRequirement,
  useHub,
} from "./store";

// The Manufacturing Hub on manufacturing.beldium.com, ported from the
// Manufacturing Hub v3 prototype (dist/app.js). Back end list items 109 onward.

const base = "/manufacturing/operator";
const SECTION_ROUTE: Record<HubSection, string> = {
  Marketplace: `${base}/marketplace`,
  Production: `${base}/production`,
  Inventory: `${base}/inventory`,
  Intelligence: `${base}/intelligence`,
  Settings: `${base}/settings`,
};

// ---------------------------------------------------------------------------
// Practice controls (app.js "Demo controls" and the reviewer's decisions)

function PickRow<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </Label>
      <Select value={value} onValueChange={(v) => onChange(v as T)}>
        <SelectTrigger id={id} className="h-9">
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
  );
}

export function PracticeControls() {
  const db = useHub();
  const [open, setOpen] = React.useState(false);
  const setDec =
    <K extends keyof Decisions>(k: K) =>
    (v: Decisions[K]) =>
      setDecision(k, v);
  return (
    <div className="card-surface px-5 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium uppercase tracking-wider">Working as</span>{" "}
          <span className="text-foreground">{db.profile.role}</span> · {db.profile.model} ·{" "}
          {db.profile.facility}
        </p>
        <Button size="sm" variant="outline" onClick={() => setOpen((v) => !v)}>
          {open ? "Hide practice controls" : "Practice controls"}
        </Button>
      </div>
      {open && (
        <div className="mt-4 space-y-4 border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">
            Practice only. Once the API exists, your role, facility and participation come from your
            approved records, and the four decisions below come from manufacturing compliance,
            marketplace compliance, the Finance Hub and the Insurance Hub.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <PickRow
              id="hub-role"
              label="Approved role"
              value={db.profile.role}
              options={HUB_ROLES}
              onChange={(v: HubRole) => setProfile({ role: v })}
            />
            <PickRow
              id="hub-model"
              label="Participation"
              value={db.profile.model}
              options={PARTICIPATION_MODELS}
              onChange={(v: ParticipationModel) => setProfile({ model: v })}
            />
            <PickRow
              id="hub-facility"
              label="Facility context"
              value={db.profile.facility}
              options={db.ops.facilities.map((f) => f.name)}
              onChange={(v) => setProfile({ facility: v })}
            />
            <PickRow
              id="hub-elig"
              label="Manufacturing eligibility"
              value={db.decisions.eligibility}
              options={
                [
                  "Verified",
                  "Conditionally approved",
                  "Restricted",
                  "Pending independent assessment",
                  "Suspended",
                  "Not assessed",
                ] as const
              }
              onChange={setDec("eligibility")}
            />
            <PickRow
              id="hub-buyer"
              label="Buyer eligibility"
              value={db.decisions.buyer}
              options={["Verified", "Restricted"] as const}
              onChange={setDec("buyer")}
            />
            <PickRow
              id="hub-fin"
              label="Finance decision"
              value={db.decisions.finance}
              options={["Approved", "Restricted"] as const}
              onChange={setDec("finance")}
            />
            <PickRow
              id="hub-ins"
              label="Insurance coverage"
              value={db.decisions.insurance}
              options={["Covered", "Restricted"] as const}
              onChange={setDec("insurance")}
            />
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              resetHub();
              report({ ok: true, message: "Practice data reset" });
            }}
          >
            Reset practice data
          </Button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared pieces

function Journey({ db }: { db: HubDb }) {
  const done = journeyDone(db.ops);
  return (
    <ol className="flex flex-wrap gap-1.5">
      {JOURNEY.map((s, i) => (
        <li
          key={s}
          className={cn(
            "rounded-full border px-2.5 py-0.5 text-xs",
            done[i]
              ? "border-transparent bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground",
          )}
        >
          {s}
        </li>
      ))}
    </ol>
  );
}

function Readiness({ db }: { db: HubDb }) {
  return (
    <Definitions
      items={[
        ["Manufacturing eligibility", <StatusPill key="e" status={db.decisions.eligibility} />],
        ["Buyer eligibility", <StatusPill key="b" status={db.decisions.buyer} />],
        ["Finance decision", <StatusPill key="f" status={db.decisions.finance} />],
        ["Insurance coverage", <StatusPill key="i" status={db.decisions.insurance} />],
        ["Quality release", <StatusPill key="q" status={db.ops.quality} />],
      ]}
    />
  );
}

function StepButton({
  label,
  run,
  variant = "outline",
}: {
  label: string;
  run: () => ReturnType<typeof runStep>;
  variant?: "default" | "outline";
}) {
  return (
    <Button size="sm" variant={variant} onClick={() => report(run())}>
      {label}
    </Button>
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{fmt(value)}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-primary"
          style={{ width: `${Math.min(100, Math.max(0, (value / Math.max(1, max)) * 100))}%` }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Overview

export function HubOverview() {
  const db = useHub();
  const o = db.ops;
  const total = totalCapacity(o);
  return (
    <>
      <PracticeControls />
      <PageTitle
        title="Manufacturing overview"
        subtitle={`Manufacturing facilities, industrial procurement and production performance · ${db.org}`}
        actions={<StatusPill status={db.decisions.eligibility} />}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Manufacturing facilities"
          value={o.facilities.length}
          hint="Institutional register"
        />
        <Stat
          label="Operational facilities"
          value={o.facilities.filter((f) => f.status === "Operational").length}
        />
        <Stat label="Verified capacity" value={fmt(total)} hint="Monthly input" />
        <Stat
          label="Available capacity"
          value={fmt(availableCapacity(o))}
          hint="After reservations"
        />
        <Stat
          label="Capacity utilisation"
          value={`${((o.reservation / Math.max(1, total)) * 100).toLocaleString("en-US", { maximumFractionDigits: 1 })}%`}
          hint="Committed capacity"
        />
        <Stat label="Active production orders" value={o.planned ? 1 : 0} />
        <Stat
          label="Raw material inventory"
          value={fmt(o.received - o.allocated)}
          hint="Unallocated accepted lots"
        />
        <Stat
          label="Finished product inventory"
          value={fmt(o.released - o.dispatched)}
          hint="Quality released"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Manufacturing capacity" description="Illustrative monthly input tonnes.">
          <div className="space-y-3">
            {o.facilities.map((f) => (
              <Bar key={f.id} label={f.name} value={f.capacity} max={3000} />
            ))}
          </div>
        </Panel>
        <Panel title="Operational readiness">
          <Readiness db={db} />
        </Panel>
      </div>
      <Panel
        title="Integrated manufacturing journey"
        actions={
          <>
            <Button asChild size="sm">
              <Link to={SECTION_ROUTE.Marketplace} search={{ tab: "Material procurement" }}>
                Manage procurement
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link to={SECTION_ROUTE.Production} search={{ tab: "Manufacturing execution" }}>
                Manufacturing execution
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link to={SECTION_ROUTE.Inventory} search={{ tab: "Product passports" }}>
                Product passport
              </Link>
            </Button>
          </>
        }
      >
        <Journey db={db} />
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------
// Section pages

export function HubSectionPage({ section, tab }: { section: HubSection; tab: string }) {
  const db = useHub();
  const tabs = allowedTabs(db.profile, db.decisions, section);
  if (!tabs.length)
    return (
      <>
        <PracticeControls />
        <Panel title="Not part of your approved participation">
          <p className="text-sm text-muted-foreground">
            {section} is not open to your role or participation model. Buyers without approved
            purchasing capacity cannot procure, and buyers who are not manufacturing service
            providers do not see production or inventory.
          </p>
        </Panel>
      </>
    );
  const active = tab && tabs.includes(tab) ? tab : tabs[0]!;
  const screen = screenFor(section, active);
  return (
    <>
      <PracticeControls />
      <TabBar to={SECTION_ROUTE[section]} tabs={tabs} active={active} />
      <PageTitle title={active} subtitle={`${section} · ${db.org}`} />
      {screen === "procurement" && <Procurement />}
      {screen === "bids" && <Bids tab={active} />}
      {screen === "execution" && <Execution />}
      {screen === "quality" && <Quality />}
      {screen === "receiving" && <Receiving />}
      {screen === "passport" && <Passport />}
      {screen === "integration" && (
        <Integration kind={active.startsWith("Finance") ? "Finance" : "Insurance"} />
      )}
      {screen === "intelligence" && <Intelligence />}
      {screen === "facilities" && <Facilities />}
      {screen === "audit" && <Audit />}
      {screen === "register" && <Register section={section} tab={active} />}
    </>
  );
}

function Procurement() {
  const db = useHub();
  const o = db.ops;
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Industrial demand" value={fmt(o.demand)} hint="6% Li₂O dry basis" />
        <Stat label="RFQ status" value={o.rfq} hint="Marketplace handoff" />
        <Stat label="Material accepted" value={fmt(o.received)} />
        <Stat label="Capacity available" value={fmt(availableCapacity(o))} hint="Monthly input" />
      </div>
      <Panel
        title="Mineral procurement requirement"
        description="Procurement runs through the Beldium Marketplace; there is no direct buyer to miner contact. No live price feed is connected."
        actions={
          <>
            <ActionDialog
              trigger="Edit demand"
              variant="outline"
              title="Industrial material demand"
              submitLabel="Save demand"
              fields={[
                {
                  kind: "number",
                  key: "q",
                  label: "Quantity (metric tonnes)",
                  initial: String(o.demand),
                },
              ]}
              onSubmit={(v) => editDemand(Number(v["q"]))}
            />
            <StepButton label="Submit RFQ" variant="default" run={() => runStep("rfq")} />
            <StepButton label="Accept practice quotation" run={() => runStep("commit")} />
          </>
        }
      >
        <Definitions
          items={[
            ["Material", "Spodumene concentrate"],
            ["Quantity", fmt(o.demand)],
            ["Specification", "6% Li₂O, dry basis"],
            ["Commercial commitment", <StatusPill key="c" status={o.commitment} />],
          ]}
        />
      </Panel>
      <Panel title="Independent readiness">
        <Readiness db={db} />
      </Panel>
    </>
  );
}

function Bids({ tab }: { tab: string }) {
  const db = useHub();
  const filter: Record<string, string> = {
    "Draft bids": "Draft",
    "Submitted bids": "Submitted",
    "Selected bids": "Selected",
  };
  const bids = db.ops.bids.filter((b) => !filter[tab] || b.status === filter[tab]);
  return (
    <Panel
      title="Manufacturing opportunities and bids"
      bodyClassName="px-0 py-0"
      actions={
        <ActionDialog
          trigger="Create bid"
          title="Manufacturing service bid"
          description="A bid cannot ask for more than your verified available capacity."
          submitLabel="Draft bid"
          fields={[
            { kind: "number", key: "qty", label: "Requested capacity (tonnes)", initial: "200" },
            {
              kind: "number",
              key: "price",
              label: "Bid price (illustrative USD)",
              initial: "10000",
            },
          ]}
          onSubmit={(v) => createBid(Number(v["qty"]), Number(v["price"]))}
        />
      }
    >
      <DataTable
        headers={["Reference", "Record", "Status", ""]}
        rows={[
          [
            "OPP-001",
            "Contract manufacturing · lithium compound",
            <StatusPill key="s" status="Available" />,
            "",
          ],
          ...bids.map((b) => [
            b.id,
            `${b.name} · USD ${b.price.toLocaleString("en-US")}`,
            <StatusPill key="s" status={b.status} />,
            <div key="a" className="flex flex-wrap gap-2">
              {b.status === "Draft" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => report(moveBid(b.id, "Submitted"))}
                >
                  Submit
                </Button>
              )}
              {b.status === "Submitted" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => report(moveBid(b.id, "Selected"))}
                >
                  Record practice selection
                </Button>
              )}
            </div>,
          ]),
        ]}
      />
    </Panel>
  );
}

function Execution() {
  const db = useHub();
  const o = db.ops;
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Accepted input" value={fmt(o.received)} />
        <Stat label="Reserved input" value={fmt(o.allocated)} />
        <Stat label="Output recorded" value={fmt(o.output)} />
        <Stat label="Production stage" value={o.stage} />
      </div>
      <Panel
        title="Manufacturing order · MO-001"
        description="An illustrative record workflow, not equipment control or industrial operating guidance."
      >
        <div className="space-y-4">
          <Journey db={db} />
          <Definitions
            items={[
              ["Facility", db.profile.facility],
              ["Production line", "LINE-001"],
              ["Capability", "Approved illustrative lithium conversion"],
              ["Readiness", <StatusPill key="r" status={readiness(db) ? "Approved" : "Blocked"} />],
            ]}
          />
          <div className="flex flex-wrap gap-2">
            <StepButton label="Create production plan" run={() => runStep("plan")} />
            <StepButton label="Allocate verified lot" run={() => runStep("allocate")} />
            <StepButton
              label="Release order"
              variant="default"
              run={() => runStep("releaseOrder")}
            />
            <StepButton label="Start batch" run={() => runStep("start")} />
            <ActionDialog
              trigger="Record completion"
              variant="outline"
              title="Record actual output (illustrative)"
              submitLabel="Record output"
              fields={[
                {
                  kind: "number",
                  key: "out",
                  label: "Actual output tonnes",
                  initial: String(Math.round(o.consumed * 0.12)),
                },
              ]}
              onSubmit={(v) => runStep("complete", { output: Number(v["out"]) })}
            />
            <StepButton
              label={o.hold ? "Resume batch" : "Place on hold"}
              run={() => runStep("hold")}
            />
          </div>
        </div>
      </Panel>
      <Panel
        title="Material reconciliation"
        description="Equivalent calculations are kept apart from actual output and released commercial quantity."
        actions={<DiscrepancyActions />}
      >
        <Definitions
          items={[
            ["Dry input", fmt(o.consumed)],
            ["Theoretical LCE (illustrative)", fmt(lce(o.consumed, o.grade))],
            ["Recovery-adjusted equivalent", fmt(recoveredLce(o.consumed, o.grade, o.recovery))],
            ["Actual output", fmt(o.output)],
            ["Unresolved discrepancy", fmt(o.variance)],
            ["Quality released", fmt(o.released)],
          ]}
        />
      </Panel>
    </>
  );
}

function DiscrepancyActions() {
  return (
    <>
      <ActionDialog
        trigger="Record discrepancy"
        variant="outline"
        title="Material discrepancy"
        description="An open discrepancy blocks receiving, release, completion, dispatch and settlement."
        submitLabel="Record discrepancy"
        fields={[
          { kind: "number", key: "q", label: "Unexplained quantity (tonnes)", initial: "5" },
        ]}
        onSubmit={(v) => recordDiscrepancy(Number(v["q"]))}
      />
      <ActionDialog
        trigger="Resolve discrepancy"
        variant="outline"
        title="Authorised resolution"
        submitLabel="Resolve"
        fields={[{ kind: "textarea", key: "r", label: "Resolution reference and rationale" }]}
        onSubmit={(v) => resolveDiscrepancy(v["r"] ?? "")}
      />
    </>
  );
}

function Quality() {
  const db = useHub();
  const o = db.ops;
  return (
    <Panel
      title="Independent quality verification"
      description="Results stand for an independent quality record, not a certification. Only the Quality Assurance Manager or the Authorised Product Release Officer can release product."
      actions={
        <>
          <StepButton
            label="Receive passing result"
            run={() => runStep("qualityResult", { passed: true })}
          />
          <StepButton
            label="Receive failing result"
            run={() => runStep("qualityResult", { passed: false })}
          />
          <StepButton
            label="Authorise product release"
            variant="default"
            run={() => runStep("qualityRelease")}
          />
        </>
      }
    >
      <Definitions
        items={[
          ["Batch", "BATCH-001"],
          ["Actual output", fmt(o.output)],
          ["Quality result", <StatusPill key="q" status={o.quality} />],
          [
            "Release status",
            <StatusPill key="r" status={o.released ? "Released" : "Not released"} />,
          ],
        ]}
      />
    </Panel>
  );
}

function Receiving() {
  const db = useHub();
  const o = db.ops;
  return (
    <Panel
      title="Inbound shipment · SHP-001"
      description="The inbound logistics and independent assay evidence arrive before inventory is activated."
      actions={
        <>
          <StepButton
            label="Receive and verify shipment"
            variant="default"
            run={() => runStep("receive")}
          />
          <DiscrepancyActions />
        </>
      }
    >
      <Definitions
        items={[
          ["Commercial commitment", <StatusPill key="c" status={o.commitment} />],
          ["Expected quantity", fmt(o.demand)],
          ["Received and verified", fmt(o.received)],
          [
            "Independent quality evidence",
            <StatusPill key="e" status={o.received ? "Accepted" : "Pending"} />,
          ],
        ]}
      />
    </Panel>
  );
}

function Passport() {
  const db = useHub();
  const o = db.ops;
  return (
    <Panel
      title="Manufacturing Product Passport"
      description="Traces the product from its input lot through the batch and transformation to the released output."
      actions={
        <>
          <StepButton label="Dispatch product" variant="default" run={() => runStep("dispatch")} />
          <StepButton label="Record delivery acceptance" run={() => runStep("delivery")} />
          <StepButton label="Record settlement" run={() => runStep("settle")} />
        </>
      }
    >
      <Definitions
        items={[
          ["Product passport", o.released ? "PASS-001" : "Awaiting release"],
          ["Origin lot", "LOT-001"],
          ["Batch and transformation", "BATCH-001 · TR-001"],
          ["Input quantity", fmt(o.consumed)],
          ["Actual output", fmt(o.output)],
          ["Independent quality release", fmt(o.released)],
          ["Dispatched", fmt(o.dispatched)],
          ["Delivery accepted", o.delivered ? "Yes" : "No"],
          ["Settled", o.settled ? "Yes (practice, no money moved)" : "No"],
        ]}
      />
    </Panel>
  );
}

function Integration({ kind }: { kind: "Finance" | "Insurance" }) {
  const db = useHub();
  const finance = kind === "Finance";
  return (
    <Panel
      title={`${kind} integration`}
      description={`The Manufacturing Hub sends requirements and reads independent decisions from the Beldium ${kind} Hub. No financing, cover or underwriting is provided here.`}
      actions={
        <Button size="sm" onClick={() => report(submitRequirement(kind))}>
          Submit requirement
        </Button>
      }
    >
      <Definitions
        items={[
          ["Authoritative source", `Beldium ${kind} Hub`],
          [
            "Decision",
            <StatusPill key="d" status={finance ? db.decisions.finance : db.decisions.insurance} />,
          ],
          ["Reference", finance ? "FIN-001" : "INS-001"],
          ["Version", "1"],
        ]}
      />
      <p className="mt-4 text-xs text-muted-foreground">
        To try a restriction, change the decision in Practice controls above.
      </p>
    </Panel>
  );
}

function Intelligence() {
  const db = useHub();
  const o = db.ops;
  const ratio = o.consumed ? `${((o.output / o.consumed) * 100).toFixed(1)}%` : "Not yet";
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Industrial demand" value={fmt(o.demand)} />
        <Stat label="Material consumed" value={fmt(o.consumed)} />
        <Stat label="Actual output" value={fmt(o.output)} />
        <Stat label="Output to input ratio" value={ratio} hint="Illustrative mass ratio" />
        <Stat label="Output released" value={fmt(o.released)} />
        <Stat label="Capacity available" value={fmt(availableCapacity(o))} />
        <Stat label="Recorded costs" value={`USD ${o.expenses.toLocaleString("en-US")}`} />
        <Stat
          label="Unit cost"
          value={
            o.output
              ? `USD ${(o.expenses / o.output).toLocaleString("en-US", { maximumFractionDigits: 2 })}/t`
              : "Not yet"
          }
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Material flow">
          <div className="space-y-3">
            {(
              [
                ["Demand", o.demand],
                ["Received", o.received],
                ["Allocated", o.allocated],
                ["Consumed", o.consumed],
                ["Released", o.released],
              ] as const
            ).map(([l, v]) => (
              <Bar key={l} label={l} value={v} max={Math.max(o.demand, 1)} />
            ))}
          </div>
        </Panel>
        <Panel title="Capacity by facility" description={`Reserved: ${fmt(o.reservation)}`}>
          <div className="space-y-3">
            {o.facilities.map((f) => (
              <Bar
                key={f.id}
                label={f.name}
                value={f.capacity}
                max={Math.max(1, ...o.facilities.map((x) => x.capacity))}
              />
            ))}
          </div>
        </Panel>
      </div>
      <Panel
        title="Costs"
        description="Calculated from the practice records in this browser. No live market intelligence or pricing is connected."
        actions={
          <ActionDialog
            trigger="Record costs"
            variant="outline"
            title="Record manufacturing costs"
            submitLabel="Save costs"
            fields={[
              {
                kind: "number",
                key: "c",
                label: "Actual costs (illustrative USD)",
                initial: String(o.expenses),
              },
            ]}
            onSubmit={(v) => recordCosts(Number(v["c"]))}
          />
        }
      >
        <p className="text-sm text-muted-foreground">
          Unit cost is costs divided by actual output.
        </p>
      </Panel>
    </>
  );
}

function Facilities() {
  const db = useHub();
  return (
    <Panel
      title="Manufacturing facilities"
      description="Declared capacity only counts once manufacturing compliance verifies it."
      bodyClassName="px-0 py-0"
      actions={
        <ActionDialog
          trigger="Register facility"
          title="Register a facility"
          submitLabel="Register"
          fields={[
            { kind: "text", key: "name", label: "Facility name" },
            { kind: "text", key: "location", label: "Location" },
            {
              kind: "number",
              key: "cap",
              label: "Declared monthly capacity (tonnes)",
              initial: "0",
            },
          ]}
          onSubmit={(v) =>
            registerFacility({
              name: v["name"] ?? "",
              location: v["location"] ?? "",
              capacity: Number(v["cap"]),
            })
          }
        />
      }
    >
      <DataTable
        headers={["Facility", "Location", "Monthly input capacity", "Status"]}
        rows={db.ops.facilities.map((f) => [
          <div key="n">
            <p className="font-medium">{f.name}</p>
            <p className="text-xs text-muted-foreground">{f.id}</p>
          </div>,
          f.location,
          fmt(f.capacity),
          <StatusPill key="s" status={f.status} />,
        ])}
      />
    </Panel>
  );
}

function Audit() {
  const db = useHub();
  return (
    <Panel title="Audit records" bodyClassName="px-0 py-0">
      <DataTable
        headers={["When", "Action", "Reference", "Role", "Change"]}
        empty="No actions recorded yet."
        rows={db.audit.map((a) => [
          new Date(a.time).toLocaleString("en-GB"),
          a.action,
          a.ref,
          a.role,
          [a.before, a.after].filter(Boolean).join(" → "),
        ])}
      />
    </Panel>
  );
}

const MATERIALS = [
  "Spodumene concentrate",
  "Lithium carbonate",
  "Lithium hydroxide",
  "Cathode active material",
  "Battery cells",
];

function Register({ section, tab }: { section: HubSection; tab: string }) {
  const db = useHub();
  const [search, setSearch] = React.useState("");
  const o = db.ops;
  let rows: [string, string, string][] = [];
  if (section === "Marketplace")
    rows = [
      ["RFQ-001", `Lithium concentrate · ${fmt(o.demand)}`, o.rfq],
      ["COM-001", "Manufacturing procurement commitment", o.commitment],
    ];
  else if (section === "Production")
    rows = [
      ["MO-001", "Lithium compound production", o.stage],
      ...(o.output
        ? ([["BATCH-001", `Manufactured output ${fmt(o.output)}`, "Completed"]] as [
            string,
            string,
            string,
          ][])
        : []),
    ];
  else if (section === "Inventory")
    rows = [
      ["LOT-001", `Raw concentrate · ${fmt(o.received)}`, o.received ? "Accepted" : "Pending"],
      ["ALLOC-001", `Reserved input · ${fmt(o.allocated)}`, o.allocated ? "Reserved" : "Pending"],
      ["OUT-001", `Finished product · ${fmt(o.released)}`, o.released ? "Released" : "Pending"],
    ];
  else if (tab === "Institutional profile") rows = [["INST-001", db.org, db.decisions.eligibility]];
  else if (["Personnel", "Roles and permissions", "Delegated authority"].includes(tab))
    rows = HUB_ROLES.slice(0, 12).map((r, i) => [
      `PER-${String(i + 1).padStart(3, "0")}`,
      r,
      "Practice role",
    ]);
  else if (tab === "Material master data" || tab === "Manufacturing classifications")
    rows = MATERIALS.map((m, i) => [`MAT-${String(i).padStart(3, "0")}`, m, "Illustrative"]);
  else if (tab === "Product master data" || tab === "Quality specifications")
    rows = [["PRD-001", "Lithium carbonate · illustrative specification", "Version 1"]];
  else if (tab === "Compliance records")
    rows = [
      [
        "MER-001",
        "Manufacturing Eligibility Record (from manufacturing compliance)",
        db.decisions.eligibility,
      ],
    ];
  else if (tab === "Notifications")
    rows = db.audit.slice(0, 20).map((a, i) => [`NTF-${i + 1}`, `${a.action} · ${a.ref}`, "New"]);
  else rows = [["REC-001", `${tab} register`, "Practice"]];
  rows.push(
    ...o.records
      .filter((r) => r.section === section && r.tab === tab)
      .map((r) => [r.id, `${r.name} · ${r.details}`, r.status] as [string, string, string]),
  );
  const list = rows.filter((r) => r.join(" ").toLowerCase().includes(search.toLowerCase()));
  return (
    <Panel
      title={`${tab} register`}
      bodyClassName="px-0 py-0"
      actions={
        <ActionDialog
          trigger="Add draft record"
          title={`New ${tab.toLowerCase()} record`}
          submitLabel="Add record"
          fields={[
            { kind: "text", key: "name", label: "Record name" },
            { kind: "text", key: "details", label: "Details / evidence reference" },
          ]}
          onSubmit={(v) => addRecord(section, tab, v["name"] ?? "", v["details"] ?? "")}
        />
      }
    >
      <div className="border-b border-border px-5 py-3">
        <Input
          aria-label="Search records"
          placeholder="Search records"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 w-full sm:w-64"
        />
      </div>
      <DataTable
        headers={["Reference", "Record", "Status"]}
        rows={list.map(([id, name, status]) => [id, name, <StatusPill key="s" status={status} />])}
      />
      {section === "Settings" && tab !== "Compliance records" && (
        <div className="px-5 py-4">
          <Notice>
            Domain forms for this area come with the API. Drafts added here stay in this browser.
          </Notice>
        </div>
      )}
      {eligible(db) ? null : (
        <div className="px-5 py-4">
          <Notice tone="danger">
            Your manufacturing eligibility is {db.decisions.eligibility.toLowerCase()}, so
            production and procurement steps are blocked.
          </Notice>
        </div>
      )}
    </Panel>
  );
}
