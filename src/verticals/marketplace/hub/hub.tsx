import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import {
  Cog,
  Factory,
  FlaskConical,
  Landmark,
  Pickaxe,
  Search,
  Ship,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import { toast } from "sonner";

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
import { cn } from "@/lib/utils";
import { HUB } from "./app-shell";
import {
  BENCHMARK,
  BUYER_TYPES,
  EXCEPTION_TYPES,
  FEE_RATE,
  INTEL_TABS,
  OPS_TABS,
  PARTNERS,
  PIPELINE,
  RFQ_FIELDS,
  RFQ_STAGES,
  RFQ_TABS,
  RFQ_TAB_STATUS,
  SECTORS,
  SERVICES,
  SETTINGS_TABS,
  SITES,
  SITE_REGIONS,
  TX_TABS,
  activated,
  available,
  availableCapacity,
  eligiblePartners,
  exposure,
  newRfqSpec,
  noticeTarget,
  num,
  money,
  overviewFigures,
  paymentObligations,
  quoteExpired,
  recordException,
  requestCapacityAssessment,
  requestRevision,
  resolveException,
  rfqAction,
  saveProfile,
  savePreference,
  saveRfq,
  markRead,
  txAction,
  withMining,
  type FieldDef,
  type HubDb,
  type Partner,
  type Rfq,
  type RfqSpec,
  type Sector,
  type Site,
  type Tx,
} from "./domain";
import { act, resetHub, run, useHub } from "./store";
import {
  ActionDialog,
  Bar,
  DataTable,
  Definitions,
  Notice,
  Panel,
  Row,
  Stat,
  StatusPill,
  TabBar,
  report,
} from "./ui";

// The Marketplace Hub pages on marketplace.beldium.com, ported from the
// Beldium Marketplace CTO prototype v5 (dist/app.js). The prototype's
// secondary navigation became tabs inside each page (?tab=).

const SECTOR_ICONS: Record<Sector, typeof Pickaxe> = {
  Mining: Pickaxe,
  "Quality and Control": FlaskConical,
  Logistics: Truck,
  Warehousing: Warehouse,
  Processing: Cog,
  Export: Ship,
  Finance: Landmark,
  Insurance: ShieldCheck,
  Manufacturing: Factory,
};

const date = (iso: string | number | undefined) =>
  iso === undefined || iso === "" ? "" : new Date(iso).toLocaleDateString("en-GB");
const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

function pick<T extends string>(tabs: readonly T[], tab: string | undefined): T {
  return (tabs as readonly string[]).includes(tab ?? "") ? (tab as T) : (tabs[0] as T);
}

function RfqLink({ id }: { id: string }) {
  return (
    <Link
      to="/marketplace/hub/rfqs/$id"
      params={{ id }}
      className="font-medium text-primary hover:underline"
    >
      {id}
    </Link>
  );
}

function TxLink({ id, label }: { id: string; label?: string }) {
  return (
    <Link
      to="/marketplace/hub/transactions/$id"
      params={{ id }}
      className="font-medium text-primary hover:underline"
    >
      {label ?? id}
    </Link>
  );
}

function CreateRfqButton() {
  return (
    <Button asChild size="sm">
      <Link to="/marketplace/hub/rfqs/new">Create RFQ</Link>
    </Button>
  );
}

// ---------------------------------------------------------------------------
// Overview (app.js overview + onboarding.js participation gate)

export function HubOverview() {
  const db = useHub();
  const f = overviewFigures(db);
  const o = db.onboarding;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Your mineral procurement and supply chain intelligence.
        </p>
        <CreateRfqButton />
      </div>
      {!activated(db) && (
        <Notice>
          RFQ distribution opens once your institution holds both independent records and
          participation is activated.{" "}
          <Link to="/marketplace/hub/application" className="font-medium text-primary underline">
            Open your application and status
          </Link>
          .
        </Notice>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Eligible mining sites" value={f.sites} hint="Fictional site records" />
        <Stat
          label="Available mineral supply"
          value={`${num(f.supply)} t`}
          hint="Physical inventory, excluding holds"
        />
        <Stat
          label="Active sector partners"
          value={f.partners}
          hint="Simulated eligible partners"
        />
        <Stat
          label="Active RFQs"
          value={f.activeRfqs}
          hint="Across procurement stages"
          to={`${HUB}/rfqs`}
        />
        <Stat label="Sector responses" value={f.responses} hint="Aggregate count" />
        <Stat
          label="Consolidated quotations"
          value={f.quotations}
          hint="Fictional commercial offers"
        />
        <Stat
          label="Active transactions"
          value={f.activeTx}
          hint="Integrated execution"
          to={`${HUB}/transactions`}
        />
        <Stat
          label="Payment obligations"
          value={money(f.obligations)}
          hint="Simulated, not payable"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Central benchmark reference"
          description="SMM · fictional record, not a live or licensed price"
          actions={
            <Button asChild size="sm" variant="outline">
              <Link to="/marketplace/hub/intelligence">View pricing intelligence</Link>
            </Button>
          }
        >
          <Row label="Material">{BENCHMARK.material}</Row>
          <Row label="Reference grade">6% Li₂O</Row>
          <Row label="Price">{money(BENCHMARK.price)} / dmt</Row>
          <Row label="Benchmark version">
            v{BENCHMARK.version} · {BENCHMARK.published}
          </Row>
        </Panel>
        <Panel title="Procurement pipeline" description="RFQs by stage">
          {PIPELINE.map((s) => (
            <Row key={s} label={s}>
              {db.rfqs.filter((r) => r.status === s).length}
            </Row>
          ))}
        </Panel>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Institutional participation gate"
          description="Two independent records, then activation"
          actions={
            <Button asChild size="sm" variant="outline">
              <Link to="/marketplace/hub/application" search={{ tab: "Assessment status" }}>
                Open onboarding status
              </Link>
            </Button>
          }
        >
          <Row label="Institutional eligibility">
            <StatusPill status={o.eligibility ? o.eligibility.status : o.compliance} />
          </Row>
          <Row label="Purchasing capacity">
            <StatusPill status={o.pcar ? o.pcar.status : o.finance} />
          </Row>
          <Row label="Marketplace participation">
            <StatusPill status={o.mpr ? o.mpr.status : o.status} />
          </Row>
          <Row label="Available assessed capacity">
            {o.pcar ? money(availableCapacity(db)) : "Not established"}
          </Row>
        </Panel>
        <Panel title="Recent procurement activity">
          {db.events.length ? (
            db.events.slice(0, 6).map((x) => (
              <Row key={x.id} label={x.type}>
                <span className="font-mono text-xs">{x.ref}</span>
              </Row>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No activity yet. Create your first RFQ to begin the procurement simulation.
            </p>
          )}
        </Panel>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Marketplace discovery (app.js marketplace, siteDetail, partnerDetail)

const MARKET_TABS = ["All sectors", ...SECTORS] as const;

export function MarketplacePage({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const current = pick(MARKET_TABS, tab);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {current === "All sectors"
            ? "Discover mineral inventory and the operational capabilities of Beldium's nine sectors."
            : current === "Mining"
              ? "Browse eligible mineral supply by origin, grade, capacity and supporting evidence."
              : "Discover simulated eligible partner capacity and service capabilities."}
        </p>
        <CreateRfqButton />
      </div>
      <TabBar to={`${HUB}/marketplace`} tabs={MARKET_TABS} active={current} />
      {current === "All sectors" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {SECTORS.map((s) => {
            const Icon = SECTOR_ICONS[s];
            return (
              <Link
                key={s}
                to="/marketplace/hub/marketplace"
                search={{ tab: s }}
                className="card-surface block px-5 py-4 transition-colors hover:border-primary/40"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <Icon className="size-4" />
                </span>
                <p className="mt-3 text-sm font-semibold">{s}</p>
                <p className="text-xs text-muted-foreground">{SERVICES[s]}</p>
                <p className="mt-3 font-display text-2xl font-semibold">
                  {s === "Mining" ? SITES.length : eligiblePartners(s).length}
                </p>
                <p className="text-xs text-muted-foreground">
                  Eligible demonstration {s === "Mining" ? "sites" : "partners"}
                </p>
              </Link>
            );
          })}
        </div>
      ) : current === "Mining" ? (
        <MiningDirectory db={db} />
      ) : (
        <PartnerDirectory sector={current} />
      )}
    </>
  );
}

function MiningDirectory({ db }: { db: HubDb }) {
  const [query, setQuery] = React.useState("");
  const [region, setRegion] = React.useState("All regions");
  const [open, setOpen] = React.useState<Site | null>(null);
  const list = SITES.filter(
    (s) =>
      (region === "All regions" || s.region === region) &&
      (!query || JSON.stringify(s).toLowerCase().includes(query.toLowerCase())),
  );
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Sites" value={SITES.length} hint="Fictional eligible sites" />
        <Stat
          label="Available inventory"
          value={`${num(SITES.reduce((a, s) => a + available(db, s), 0))} t`}
          hint="Unreserved lots"
        />
        <Stat
          label="Forecast production"
          value={`${num(SITES.reduce((a, s) => a + s.forecast, 0))} t`}
          hint="Not physical stock"
        />
        <Stat label="SMM reference" value={money(BENCHMARK.price)} hint="Fictional / dmt" />
      </div>
      <Panel
        title="Mining site directory"
        description="Verified site information without miner contact details"
        bodyClassName="p-0"
        actions={
          <>
            <div className="relative">
              <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
              <Input
                aria-label="Search sites"
                placeholder="Search state, site or material"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-9 w-64 pl-8"
              />
            </div>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="h-9 w-40" aria-label="Region">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["All regions", ...SITE_REGIONS].map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </>
        }
      >
        <DataTable
          headers={["Site reference", "Origin", "Material", "Grade", "Available", "Evidence", ""]}
          empty="No records match the current view."
          rows={list.map((s) => [
            <span key="id" className="font-medium">
              {s.id}
            </span>,
            `${s.region}, ${s.location}`,
            s.material,
            `${s.grade}%`,
            `${num(available(db, s))} t`,
            <StatusPill key="ev" status="Assay recorded" />,
            <Button key="v" size="sm" variant="outline" onClick={() => setOpen(s)}>
              View site
            </Button>,
          ])}
        />
      </Panel>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle>{open.id}</DialogTitle>
                <DialogDescription>Mining site intelligence · fictional record</DialogDescription>
              </DialogHeader>
              <div>
                <Row label="Location">
                  {open.location}, {open.region}, Nigeria
                </Row>
                <Row label="Material">{open.material}</Row>
                <Row label="Declared capacity">{num(open.declared)} t</Row>
                <Row label="Assessed capacity">{num(open.assessed)} t</Row>
                <Row label="Available physical inventory">{num(available(db, open))} t</Row>
                <Row label="Forecast">{num(open.forecast)} t</Row>
                <Row label="Lot ID">LOT-{open.id}</Row>
                <Row label="Assay / Grade">
                  {open.evidence} · {open.grade}% Li₂O
                </Row>
                <Row label="Historical delivery">
                  {open.delivered ? `${num(open.delivered)} t` : "Insufficient historical data"}
                </Row>
                <Row label="Legal eligibility">
                  <StatusPill status="Eligible (simulated)" />
                </Row>
                <Row label="Traceability">
                  <StatusPill status="Demo record" />
                </Row>
                <Row label="Responsible sourcing">
                  <StatusPill status="Review required" />
                </Row>
              </div>
              <p className="text-xs text-muted-foreground">
                No unrestricted miner contact details are disclosed. Declared capacity is not
                verified stock, and selecting a site does not reserve inventory.
              </p>
              <DialogFooter>
                <Button asChild>
                  <Link to="/marketplace/hub/rfqs/new" search={{ site: open.id }}>
                    Set preferred site
                  </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function PartnerDirectory({ sector }: { sector: Sector }) {
  const [open, setOpen] = React.useState<Partner | null>(null);
  const list = eligiblePartners(sector);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Eligible partners"
          value={list.length}
          hint="Independent eligibility records"
        />
        <Stat
          label="Indicative capacity"
          value={`${num(list.reduce((a, p) => a + p.cap, 0))} ${list[0]?.unit ?? ""}`}
          hint="Subject to confirmation"
        />
        <Stat label="Service" value={SERVICES[sector]} hint="Sector capability" />
      </div>
      <Panel
        title={`${sector} partners`}
        description={
          sector === "Finance"
            ? "Indicative capacity is not an approved financing commitment."
            : sector === "Insurance"
              ? "Eligibility is not proof that a transaction is insured."
              : "Institutional eligibility is not the same as operational availability."
        }
        bodyClassName="p-0"
      >
        <DataTable
          headers={[
            "Partner reference",
            "Capability",
            "Coverage",
            "Available capacity",
            "Eligibility",
            "",
          ]}
          rows={list.map((p) => [
            <span key="id" className="font-medium">
              {p.id}
            </span>,
            p.service,
            p.region,
            `${num(p.cap)} ${p.unit}`,
            <StatusPill key="e" status="Eligible · demo" />,
            <Button key="v" size="sm" variant="outline" onClick={() => setOpen(p)}>
              View profile
            </Button>,
          ])}
        />
      </Panel>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="sm:max-w-lg">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle>{open.id}</DialogTitle>
                <DialogDescription>Sector partner profile · fictional record</DialogDescription>
              </DialogHeader>
              <div>
                <Row label="Sector">{open.sector}</Row>
                <Row label="Service">{open.service}</Row>
                <Row label="Geography">{open.region}</Row>
                <Row label="Capacity">
                  {num(open.cap)} {open.unit}
                </Row>
                <Row label="Eligibility">
                  <StatusPill status="Eligible (simulated)" />
                </Row>
                <Row label="Availability">Indicative; confirmation required</Row>
                <Row label="Historical performance">Fictional assessment only</Row>
              </div>
              <p className="text-xs text-muted-foreground">
                Commercial communications are coordinated by Beldium.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

// ---------------------------------------------------------------------------
// RFQ list (app.js rfqList)

export function RfqList({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const current = pick(RFQ_TABS, tab);
  const statuses = RFQ_TAB_STATUS[current];
  const list = db.rfqs.filter((r) => statuses.includes(r.status));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Manage your institutional procurement requests and records.
        </p>
        <CreateRfqButton />
      </div>
      <TabBar to={`${HUB}/rfqs`} tabs={RFQ_TABS} active={current} />
      <Panel title={current} bodyClassName="p-0">
        <DataTable
          headers={["RFQ reference", "Material", "Quantity", "Status", "Responses", ""]}
          empty="No records match the current view."
          rows={list.map((r) => [
            <RfqLink key="id" id={r.id} />,
            r.spec.material,
            `${num(r.spec.quantity)} t`,
            <RfqStatusPill key="s" r={r} />,
            r.bids?.length ?? 0,
            <Button key="o" asChild size="sm" variant="outline">
              <Link to="/marketplace/hub/rfqs/$id" params={{ id: r.id }}>
                Open RFQ
              </Link>
            </Button>,
          ])}
        />
      </Panel>
      <Panel title="All procurement records" bodyClassName="p-0">
        <DataTable
          headers={["Reference", "Version", "Status", "Created"]}
          empty="No RFQs yet."
          rows={db.rfqs.map((r) => [
            <RfqLink key="id" id={r.id} />,
            r.version,
            <RfqStatusPill key="s" r={r} />,
            date(r.created),
          ])}
        />
      </Panel>
    </>
  );
}

/** An expired consolidated quotation reads as expired, though its RFQ status is unchanged. */
function RfqStatusPill({ r }: { r: Rfq }) {
  return (
    <StatusPill
      status={
        r.status === "Consolidated quotation" && quoteExpired(r.quote)
          ? "Quotation expired"
          : r.status
      }
    />
  );
}

// ---------------------------------------------------------------------------
// RFQ creation (app.js newRFQ, formFields, saveRFQ)

const FIELD_LABELS: Record<string, string> = Object.fromEntries(
  Object.values(RFQ_FIELDS)
    .flat()
    .map((f) => [f.key, f.label]),
);

export function FieldInput({
  field,
  value,
  onChange,
  idPrefix,
}: {
  field: FieldDef;
  value: string;
  onChange: (v: string) => void;
  idPrefix: string;
}) {
  const id = `${idPrefix}-${field.key}`;
  return (
    <div className={cn("space-y-2", field.kind === "textarea" && "sm:col-span-2")}>
      <Label htmlFor={id}>{field.label}</Label>
      {field.kind === "textarea" ? (
        <Textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : field.kind === "select" ? (
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={id}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(field.options ?? []).map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Input id={id} type={field.kind} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

export function RfqNew({ site, edit }: { site?: string | undefined; edit?: string | undefined }) {
  const db = useHub();
  const navigate = useNavigate();
  const draft = edit ? db.rfqs.find((r) => r.id === edit && r.status === "Draft") : undefined;
  const [spec, setSpec] = React.useState<RfqSpec>(() =>
    draft ? structuredClone(draft.spec) : newRfqSpec(db.profile, site ?? ""),
  );
  const [step, setStep] = React.useState(0);
  const set = (k: keyof RfqSpec, v: string) => setSpec((p) => ({ ...p, [k]: v }));
  const value = (k: string): string => {
    if (k === "preferred") return spec.preferred || "None";
    const v = spec[k as keyof RfqSpec];
    return typeof v === "string" ? v : "";
  };

  const save = (submit: boolean) => {
    const res = act((d) => saveRfq(d, spec, submit, draft?.id ?? null));
    if (!res.ok) {
      toast.error(res.error);
      if (res.gated)
        navigate({ to: "/marketplace/hub/application", search: { tab: "Assessment status" } });
      return;
    }
    toast.success(res.message);
    if (res.id) navigate({ to: "/marketplace/hub/rfqs/$id", params: { id: res.id } });
  };

  return (
    <>
      {edit && !draft && (
        <Notice tone="danger">
          RFQ {edit} is not a draft any more, so this starts a new RFQ instead.
        </Notice>
      )}
      {!activated(db) && (
        <Notice>
          You can prepare and save drafts now. Submission and distribution open once marketplace
          participation is activated.
        </Notice>
      )}
      <Panel
        title={`Step ${step + 1} of ${RFQ_STAGES.length} · ${RFQ_STAGES[step]}`}
        description="One comprehensive request for mineral supply and all required services."
        actions={<StatusPill status={draft ? `Editing ${draft.id}` : "Versioned procurement"} />}
      >
        <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${((step + 1) / RFQ_STAGES.length) * 100}%` }}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {RFQ_FIELDS[step]?.map((f) => (
            <FieldInput
              key={f.key}
              field={f}
              idPrefix="rfq"
              value={value(f.key)}
              onChange={(v) => set(f.key as keyof RfqSpec, v === "None" ? "" : v)}
            />
          ))}
          {step === 5 &&
            SECTORS.map((s) => (
              <div key={s} className="flex items-center gap-3">
                <Checkbox
                  id={`rfq-svc-${s}`}
                  checked={s === "Mining" || spec.services.includes(s)}
                  disabled={s === "Mining"}
                  onCheckedChange={(v) =>
                    setSpec((p) => ({
                      ...p,
                      services: withMining(
                        v === true ? [...p.services, s] : p.services.filter((x) => x !== s),
                      ),
                    }))
                  }
                />
                <Label htmlFor={`rfq-svc-${s}`} className="font-normal">
                  {s}
                  <span className="block text-xs text-muted-foreground">{SERVICES[s]}</span>
                </Label>
              </div>
            ))}
          {step === 6 && (
            <>
              <FieldInput
                field={{ key: "yield", label: "Processing recovery / yield (%)", kind: "number" }}
                idPrefix="rfq"
                value={spec.yield}
                onChange={(v) => set("yield", v)}
              />
              <p className="self-end text-xs text-muted-foreground">
                With processing, the mineral input is grossed up by this yield: 1,000 t at 85% needs
                1,177 t of concentrate.
              </p>
              {spec.services
                .filter((s) => s !== "Mining")
                .map((s) => (
                  <FieldInput
                    key={s}
                    field={{ key: `req-${s}`, label: `${s} requirements`, kind: "textarea" }}
                    idPrefix="rfq"
                    value={spec.requirements[s] ?? SERVICES[s]}
                    onChange={(v) =>
                      setSpec((p) => ({ ...p, requirements: { ...p.requirements, [s]: v } }))
                    }
                  />
                ))}
            </>
          )}
          {step === 9 && (
            <dl className="grid gap-x-6 gap-y-3 sm:col-span-2 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(spec)
                .filter(([k]) => k !== "requirements")
                .map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-muted-foreground">
                      {k === "services" ? "Sector services" : (FIELD_LABELS[k] ?? k)}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium break-words">
                      {Array.isArray(v) ? v.join(", ") : String(v) || "Not supplied"}
                    </dd>
                  </div>
                ))}
            </dl>
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Previous
            </Button>
            <Button size="sm" variant="outline" onClick={() => save(false)}>
              Save draft
            </Button>
          </div>
          {step === RFQ_STAGES.length - 1 ? (
            <Button size="sm" onClick={() => save(true)}>
              Submit RFQ
            </Button>
          ) : (
            <Button size="sm" onClick={() => setStep((s) => Math.min(9, s + 1))}>
              Continue
            </Button>
          )}
        </div>
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------
// RFQ record (app.js rfqDetail, quotation, requestRevision)

export function RfqRecord({ id }: { id: string }) {
  const db = useHub();
  const navigate = useNavigate();
  const r = db.rfqs.find((x) => x.id === id);
  if (!r) return <Notice>RFQ {id} was not found in this browser's practice records.</Notice>;
  const tx = db.tx.find((t) => t.rfq === r.id);
  const go = (a: Parameters<typeof rfqAction>[2]) => {
    const res = run((d) => rfqAction(d, id, a));
    report(res);
    if (res.ok && a === "transaction" && res.id)
      navigate({ to: "/marketplace/hub/transactions/$id", params: { id: res.id } });
  };
  const actions = (() => {
    switch (r.status) {
      case "Draft":
        return (
          <Button asChild size="sm">
            <Link to="/marketplace/hub/rfqs/new" search={{ edit: r.id }}>
              Edit draft
            </Link>
          </Button>
        );
      case "Receiving bids":
        return (
          <Button size="sm" onClick={() => go("bids")}>
            Simulate sector responses
          </Button>
        );
      case "Under evaluation":
        return (
          <Button size="sm" onClick={() => go("quote")}>
            Generate optimised quotation
          </Button>
        );
      case "Consolidated quotation":
        return (
          <>
            <Button size="sm" onClick={() => go("accept")}>
              Accept quotation
            </Button>
            <ActionDialog
              trigger="Request revision"
              variant="outline"
              title="Request a quotation revision"
              description="Beldium asks the affected sectors for revised bids. The SMM benchmark itself is not negotiable."
              fields={[
                {
                  kind: "textarea",
                  key: "reason",
                  label: "Revision request",
                  initial: "Lower delivered cost",
                },
                { kind: "date", key: "date", label: "Revised delivery date", initial: r.spec.date },
              ]}
              submitLabel="Submit revision"
              onSubmit={(v) =>
                run((d) => requestRevision(d, id, v["reason"] ?? "", v["date"] ?? ""))
              }
            />
          </>
        );
      case "Revision requested":
        return (
          <Button size="sm" onClick={() => go("revise")}>
            Simulate revised responses
          </Button>
        );
      case "Accepted quotation":
        return (
          <Button size="sm" onClick={() => go("transaction")}>
            Confirm sector commitments and originate transaction
          </Button>
        );
      default:
        return tx ? (
          <Button asChild size="sm" variant="outline">
            <Link to="/marketplace/hub/transactions/$id" params={{ id: tx.id }}>
              Open Transaction Passport
            </Link>
          </Button>
        ) : null;
    }
  })();

  return (
    <>
      <Panel
        title={r.id}
        description="Requests for Quotation · fictional procurement record"
        actions={actions}
      >
        <Definitions
          items={[
            ["Status", <RfqStatusPill key="s" r={r} />],
            ["Requested material", r.spec.material],
            ["Output quantity", `${num(r.spec.quantity)} t`],
            ["Required grade", `${r.spec.grade}% Li₂O`],
            ["Destination", r.spec.destination],
            ["Required date", r.spec.date],
            ["Incoterm", r.spec.incoterm],
            ["Sector services", r.spec.services.join(", ")],
            [
              "Preferred site",
              r.spec.preferred ? `${r.spec.preferred} (${r.spec.preference})` : "None",
            ],
            ["Specification version", r.version],
            ["Optimisation objective", r.spec.objective],
            ["Beldium role", "Procurement coordination (simulation)"],
          ]}
        />
      </Panel>
      {r.failure && <Notice tone="danger">{r.failure}</Notice>}
      {r.requests && (
        <Panel
          title="Sector procurement progress"
          description="Partners notified and responses received. Competitor bids are never shown."
          bodyClassName="p-0"
        >
          <DataTable
            headers={["Sector request", "Sector", "Notified", "Responses", "Status"]}
            rows={r.requests.map((q) => [
              <span key="id" className="font-mono text-xs">
                {q.id}
              </span>,
              q.sector,
              q.notified,
              r.bids?.filter((b) => b.sector === q.sector).length ?? 0,
              <StatusPill key="s" status={q.status} />,
            ])}
          />
        </Panel>
      )}
      {r.quote && <Quotation db={db} r={r} />}
      {r.history && r.history.length > 0 && (
        <Panel title="Negotiation history" bodyClassName="p-0">
          <DataTable
            headers={[
              "Quotation version",
              "Quotation",
              "Delivered total",
              "Revision request",
              "New date",
              "Requested",
            ]}
            rows={r.history.map((h, i) => [
              `v${h.version}`,
              h.quotation?.id ?? "None",
              h.quotation ? money(h.quotation.total) : "",
              h.reason,
              h.date,
              <span key={i}>{dateTime(h.at)}</span>,
            ])}
          />
        </Panel>
      )}
    </>
  );
}

function Quotation({ db, r }: { db: HubDb; r: Rfq }) {
  const q = r.quote;
  if (!q) return null;
  const p = db.onboarding.pcar;
  const expired = quoteExpired(q);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Panel
        title={`Consolidated quotation · ${q.id}`}
        description={`Version ${q.version} · fictional values only`}
        actions={<StatusPill status={expired ? "Expired" : `Valid until ${date(q.expires)}`} />}
      >
        <Row label="Benchmark snapshot">
          {q.benchmark.id} / v{q.benchmark.version}
        </Row>
        <Row label="Input / output">
          {num(q.input)} t / {num(q.output)} t
        </Row>
        <Row label="Mineral acquisition value">{money(q.mineral)}</Row>
        {q.picks.map((pk) => (
          <Row key={pk.sector} label={`${pk.sector} execution`}>
            {money(pk.cost)}
          </Row>
        ))}
        <Row label={`Beldium fee (illustrative ${FEE_RATE * 100}%)`}>{money(q.fee)}</Row>
        <Row label="Taxes">Not assessed — production review required</Row>
        <Row label="Indicative delivered total">
          <span className="font-display text-lg font-semibold">{money(q.total)}</span>
        </Row>
        <Row label="Validity">{date(q.expires)}</Row>
        {p && (
          <Row label="Single transaction limit">
            {money(p.single)} · {q.total <= p.single ? "within limit" : "exceeds limit"}
          </Row>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          Fictional values only. Subject to sector confirmation, legally approved agreement,
          financing and insurance review where applicable. This is not a genuine commercial offer.
        </p>
      </Panel>
      <div className="space-y-6">
        <Panel title="Selected supply configuration" bodyClassName="p-0">
          <DataTable
            headers={["Site", "Quantity", "Rate", "Value"]}
            rows={q.allocations.map((a) => [
              a.site,
              `${num(a.qty)} t`,
              money(a.rate),
              money(a.qty * a.rate),
            ])}
          />
        </Panel>
        <Panel
          title="Sector service selection"
          description="Controlled participant references; legal identities are disclosed at contracting."
          bodyClassName="p-0"
        >
          <DataTable
            headers={["Sector", "Participant", "Rate / t", "Cost"]}
            rows={q.picks.map((pk) => [pk.sector, pk.partner, money(pk.rate), money(pk.cost)])}
            empty="Mineral supply only."
          />
        </Panel>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Transactions (app.js txPage, txDetail)

export function TransactionsPage({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const current = pick(TX_TABS, tab);
  const open = (t: Tx) => (
    <Button key="o" asChild size="sm" variant="outline">
      <Link to="/marketplace/hub/transactions/$id" params={{ id: t.id }}>
        Open record
      </Link>
    </Button>
  );
  const status = (t: Tx) => <StatusPill key="s" status={t.status} />;
  let body: React.ReactNode;
  switch (current) {
    case "Execution milestones":
      body = (
        <DataTable
          headers={["Transaction", "Step", "Sector", "Status", "Completed"]}
          empty="No transactions yet."
          rows={db.tx.flatMap((t) =>
            t.milestones.map((m, i) => [
              <TxLink key="t" id={t.id} />,
              i + 1,
              m.sector,
              <StatusPill key="s" status={m.status} />,
              m.at ? dateTime(m.at) : "",
            ]),
          )}
        />
      );
      break;
    case "Delivery and acceptance":
      body = (
        <DataTable
          headers={["Transaction", "Destination", "Milestones", "Accepted quantity", ""]}
          empty="No transactions yet."
          rows={db.tx.map((t) => [
            <TxLink key="t" id={t.id} />,
            t.destination,
            `${t.milestones.filter((m) => m.status === "Completed").length} of ${t.milestones.length}`,
            t.accepted ? `${num(t.qty)} t` : <StatusPill key="a" status="Pending" />,
            open(t),
          ])}
        />
      );
      break;
    case "Payments":
      body = (
        <DataTable
          headers={["Transaction", "Payment obligation", "Currency", "Status", ""]}
          empty="No transactions yet."
          rows={db.tx.map((t) => [
            <TxLink key="t" id={t.id} />,
            money(t.total),
            "USD",
            <StatusPill
              key="p"
              status={t.paid ? "Reconciled · demo" : "Outstanding (simulated)"}
            />,
            open(t),
          ])}
        />
      );
      break;
    case "Settlement":
      body = (
        <DataTable
          headers={[
            "Transaction",
            "Miner settlement",
            "Sector settlement",
            "Beldium fee",
            "Reconciliation",
          ]}
          empty="No transactions yet."
          rows={db.tx.map((t) => [
            <TxLink key="t" id={t.id} />,
            money(t.breakdown.mineral),
            money(t.breakdown.service),
            money(t.breakdown.fee),
            <StatusPill key="r" status={t.paid ? "Reconciled · demo" : "Pending"} />,
          ])}
        />
      );
      break;
    case "Exceptions":
      body = (
        <DataTable
          headers={["Transaction", "Type", "Details", "Recorded", "Status"]}
          empty="No exceptions recorded."
          rows={db.tx.flatMap((t) =>
            t.exceptions.map((x) => [
              <TxLink key="t" id={t.id} />,
              x.type,
              x.detail,
              dateTime(x.at),
              <StatusPill key="s" status={x.status} />,
            ]),
          )}
        />
      );
      break;
    case "Transaction Passports":
      body = (
        <DataTable
          headers={["Passport", "Transaction", "Version", "Destination", "Status", ""]}
          empty="No Transaction Passports yet."
          rows={db.tx.map((t) => [
            <TxLink key="p" id={t.id} label={t.passport} />,
            t.id,
            t.version,
            t.destination,
            status(t),
            open(t),
          ])}
        />
      );
      break;
    default: {
      const list = db.tx.filter((t) =>
        current === "Completed transactions"
          ? t.status === "Completed"
          : current === "Active transactions"
            ? t.status !== "Completed"
            : true,
      );
      body = (
        <DataTable
          headers={[
            "Transaction",
            "Passport",
            "RFQ / quotation",
            "Output",
            "Delivered total",
            "Status",
            "",
          ]}
          empty="No records match the current view."
          rows={list.map((t) => [
            <TxLink key="t" id={t.id} />,
            t.passport,
            `${t.rfq} / ${t.quote}`,
            `${num(t.qty)} t`,
            money(t.total),
            status(t),
            open(t),
          ])}
        />
      );
    }
  }
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Track integrated commercial commitments, execution and settlement.
      </p>
      <TabBar to={`${HUB}/transactions`} tabs={TX_TABS} active={current} />
      <Panel title={current} bodyClassName="p-0">
        {body}
      </Panel>
    </>
  );
}

export function TransactionRecord({ id }: { id: string }) {
  const db = useHub();
  const t = db.tx.find((x) => x.id === id);
  if (!t)
    return <Notice>Transaction {id} was not found in this browser's practice records.</Notice>;
  const all = t.milestones.every((m) => m.status === "Completed");
  const go = (a: Parameters<typeof txAction>[2], i?: number) =>
    report(run((d) => txAction(d, id, a, i)));
  const next = t.milestones.findIndex((m) => m.status === "Pending");
  return (
    <>
      <Panel
        title={`Transaction Passport · ${t.passport}`}
        description="Versioned record of the accepted quotation and its execution"
        actions={
          <>
            {all && !t.accepted && (
              <Button size="sm" onClick={() => go("accept")}>
                Record delivery acceptance
              </Button>
            )}
            {t.accepted && !t.paid && (
              <Button size="sm" onClick={() => go("settle")}>
                Simulate settlement
              </Button>
            )}
            {t.paid && t.status !== "Completed" && (
              <Button size="sm" onClick={() => go("close")}>
                Close transaction
              </Button>
            )}
            {t.status !== "Completed" && (
              <ActionDialog
                trigger="Record exception"
                variant="outline"
                title="Record operational exception"
                fields={[
                  {
                    kind: "select",
                    key: "type",
                    label: "Exception type",
                    options: [...EXCEPTION_TYPES],
                  },
                  { kind: "textarea", key: "detail", label: "Exception details" },
                ]}
                submitLabel="Record exception"
                onSubmit={(v) =>
                  run((d) => recordException(d, id, v["type"] ?? "", v["detail"] ?? ""))
                }
              />
            )}
          </>
        }
      >
        <Definitions
          items={[
            ["Transaction", t.id],
            ["RFQ / quotation", `${t.rfq} / ${t.quote}`],
            ["Passport version", t.version],
            ["Delivery destination", t.destination],
            ["Status", <StatusPill key="s" status={t.status} />],
            ["Contractual role", "Procurement coordination (simulation)"],
            ["Output quantity", `${num(t.qty)} t`],
            ["Mineral input", `${num(t.breakdown.input)} t`],
            ["Originated", dateTime(t.created)],
          ]}
        />
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Execution milestones"
          description="Each sector completes in sequence; Beldium records completion."
        >
          <ol className="space-y-3">
            {t.milestones.map((m, i) => (
              <li
                key={m.sector}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    m.status === "Completed"
                      ? "bg-success-soft text-success"
                      : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {m.status === "Completed" ? "✓" : i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{m.sector}</p>
                  <p className="text-xs text-muted-foreground">
                    {m.status}
                    {m.at ? ` · ${dateTime(m.at)}` : ""}
                  </p>
                </div>
                {i === next && (
                  <Button size="sm" variant="outline" onClick={() => go("milestone", i)}>
                    Record completion
                  </Button>
                )}
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Delivery and settlement">
          <Row label="Accepted quantity">{t.accepted ? `${num(t.qty)} t` : "Pending"}</Row>
          <Row label="Payment obligation">{money(t.total)}</Row>
          <Row label="Miner settlement">{money(t.breakdown.mineral)}</Row>
          <Row label="Sector settlement">{money(t.breakdown.service)}</Row>
          <Row label="Beldium fee">{money(t.breakdown.fee)}</Row>
          <Row label="Reconciliation">
            <StatusPill status={t.paid ? "Reconciled · demo" : "Pending"} />
          </Row>
          <p className="mt-3 text-xs text-muted-foreground">
            Simulated, not payable. Beldium is not shown as a payment custodian, lender or insurer.
          </p>
        </Panel>
      </div>
      <Panel title="Payment obligation register" bodyClassName="p-0">
        <DataTable
          headers={["Purpose", "Beneficiary", "Amount", "Status"]}
          rows={paymentObligations(t).map((p) => [
            p.purpose,
            p.beneficiary,
            money(p.amount),
            <StatusPill key="s" status={t.paid ? "Reconciled · demo" : "Pending"} />,
          ])}
        />
      </Panel>
      <Panel
        title="Exceptions"
        description="Open exceptions must be resolved before the transaction can close."
        bodyClassName="p-0"
      >
        <DataTable
          headers={["Type", "Details", "Recorded", "Status", ""]}
          empty="No exceptions recorded."
          rows={t.exceptions.map((x) => [
            x.type,
            <span key="d">
              {x.detail}
              {x.resolution && (
                <span className="block text-xs text-muted-foreground">
                  Resolution: {x.resolution}
                </span>
              )}
            </span>,
            dateTime(x.at),
            <StatusPill key="s" status={x.status} />,
            x.status === "Open" ? (
              <ActionDialog
                key="r"
                trigger="Resolve"
                variant="outline"
                title="Resolve exception"
                fields={[{ kind: "textarea", key: "resolution", label: "Resolution" }]}
                submitLabel="Resolve"
                onSubmit={(v) => run((d) => resolveException(d, id, x.id, v["resolution"] ?? ""))}
              />
            ) : (
              ""
            ),
          ])}
        />
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------
// Intelligence (app.js intelligence)

export function IntelligencePage({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const current = pick(INTEL_TABS, tab);
  let body: React.ReactNode;
  if (current === "SMM benchmark pricing")
    body = (
      <Panel
        title="Central Benchmark Price Record"
        description="One approved external source for every Beldium application"
        actions={<StatusPill status="Fictional — not live" />}
      >
        <Row label="Approved external source">Shanghai Metals Market (SMM)</Row>
        <Row label="Series ID">{BENCHMARK.id}</Row>
        <Row label="Material classification">{BENCHMARK.material}</Row>
        <Row label="Reference grade">6% Li₂O</Row>
        <Row label="Price">{money(BENCHMARK.price)} / dmt</Row>
        <Row label="Currency / basis">USD · Illustrative basis</Row>
        <Row label="Publication date">{BENCHMARK.published}</Row>
        <Row label="Version">{BENCHMARK.version}</Row>
        <Row label="Data availability">{BENCHMARK.status}</Row>
        <Row label="Mapping limitation">Lithium ore and carbonate not mapped</Row>
        <p className="mt-3 text-xs text-muted-foreground">
          Licensed SMM feed and approved normalisation methodology are production dependencies.
          Lithium carbonate prices are never applied to ore or concentrate.
        </p>
      </Panel>
    );
  else if (current === "African Lithium Index research")
    body = (
      <Panel
        title="Research environment"
        actions={<StatusPill status="Not an operational benchmark" />}
      >
        <Row label="Approved reference">SMM</Row>
        <Row label="Eligible completed real observations">0</Row>
        <Row label="Fictional observations">{db.observations.length}</Row>
        <Row label="Methodology governance">Independent approval required</Row>
        <p className="mt-3 text-xs text-muted-foreground">
          SMM-derived values are not independent African price discovery. Future methodology must
          define eligible materials, geographic coverage, delivery basis, normalisation, weighting
          and minimum sample thresholds.
        </p>
      </Panel>
    );
  else if (
    current === "Mineral supply intelligence" ||
    current === "Regional production intelligence"
  )
    body = (
      <>
        <Panel title="Regional physical inventory" description="Available after holds, by state">
          <div className="space-y-3">
            {SITES.map((s) => (
              <div key={s.id} className="grid grid-cols-[7rem_1fr_5rem] items-center gap-3 text-sm">
                <span className="font-medium">{s.region}</span>
                <Bar value={available(db, s)} max={420} />
                <span className="text-right">{num(available(db, s))} t</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Supply by region" bodyClassName="p-0">
          <DataTable
            headers={["Region", "Physical inventory", "Forecast", "Delivery history"]}
            rows={SITES.map((s) => [
              s.region,
              `${num(available(db, s))} t`,
              `${num(s.forecast)} t`,
              s.delivered ? `${num(s.delivered)} t` : "Insufficient history",
            ])}
          />
        </Panel>
      </>
    );
  else if (current === "Sector capacity intelligence")
    body = (
      <Panel title="Sector capacity" bodyClassName="p-0">
        <DataTable
          headers={["Sector", "Eligible partners", "Indicative capacity"]}
          rows={SECTORS.slice(1).map((s) => [
            s,
            eligiblePartners(s).length,
            `${num(eligiblePartners(s).reduce((a, p) => a + p.cap, 0))} ${
              PARTNERS.find((p) => p.sector === s)?.unit ?? ""
            }`,
          ])}
        />
      </Panel>
    );
  else
    body = (
      <Panel
        title="Commercial observations"
        description="External benchmark observations are kept apart from Beldium-generated commercial data."
        bodyClassName="p-0"
      >
        <DataTable
          headers={["Observation type", "Source reference", "Quantity", "Commercial value"]}
          rows={db.observations.map((o) => [o.type, o.ref, `${num(o.qty)} t`, money(o.value)])}
        />
      </Panel>
    );
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Benchmark provenance, procurement performance and commercial intelligence.
      </p>
      <TabBar to={`${HUB}/intelligence`} tabs={INTEL_TABS} active={current} />
      {body}
    </>
  );
}

// ---------------------------------------------------------------------------
// Settings (app.js settings + onboarding.js capacity page)

export function SettingsPage({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const current = pick(SETTINGS_TABS, tab);
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Manage your simulated institutional account and procurement preferences.
      </p>
      <TabBar to={`${HUB}/settings`} tabs={SETTINGS_TABS} active={current} />
      <SettingsBody key={current} db={db} tab={current} />
    </>
  );
}

function SettingsBody({ db, tab }: { db: HubDb; tab: (typeof SETTINGS_TABS)[number] }) {
  const [values, setValues] = React.useState<Record<string, string>>(() => ({
    name: db.profile.name,
    rep: db.profile.rep,
    type: db.profile.type,
    jurisdiction: db.profile.jurisdiction,
    preference: db.prefs[tab] ?? "",
  }));
  const o = db.onboarding;
  if (tab === "Purchasing capacity") return <CapacityPanel db={db} />;
  if (tab === "Compliance status")
    return (
      <Panel
        title="Buyer eligibility record"
        description="Read from the Marketplace Compliance Hub and the Finance Hub; never decided here."
        actions={
          <Button asChild size="sm" variant="outline">
            <Link to="/marketplace/hub/application" search={{ tab: "Assessment status" }}>
              Open assessment workspace
            </Link>
          </Button>
        }
      >
        <Row label="Organisation">{db.profile.name}</Row>
        <Row label="Buyer Eligibility Record">
          {o.eligibility ? `${o.eligibility.ref} · ${o.eligibility.scope}` : "Not issued"}
        </Row>
        <Row label="Institutional eligibility">
          <StatusPill status={o.eligibility ? o.eligibility.status : o.compliance} />
        </Row>
        <Row label="Purchasing Capacity Record">{o.pcar ? o.pcar.ref : "Not issued"}</Row>
        <Row label="Marketplace participation">
          <StatusPill status={o.mpr ? o.mpr.status : o.status} />
        </Row>
        <Row label="Independent assessment">Simulation only</Row>
        <Row label="Payment guarantee">Not provided</Row>
      </Panel>
    );
  if (tab === "Roles and permissions")
    return (
      <Panel title="Authorised roles">
        <Row label="Demo procurement officer">RFQ submission and acceptance (simulated)</Row>
        <Row label="Independent sector authority">No self-approval or compliance override</Row>
        <p className="mt-3 text-xs text-muted-foreground">
          Production authentication and server-side access controls require CTO integration. Nobody
          can assign themselves privileged commercial authority.
        </p>
      </Panel>
    );
  if (tab === "Account security")
    return (
      <Panel title="Security">
        <Row label="Environment">Browser-local practice records</Row>
        <Row label="Sign-in">Your Beldium account (passwords and codes are never kept here)</Row>
        <div className="mt-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (window.confirm("Reset all fictional procurement records in this browser?")) {
                resetHub();
                toast.success("Practice records reset");
              }
            }}
          >
            Reset practice data
          </Button>
        </div>
      </Panel>
    );
  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));
  const save = () =>
    report(
      run((d) =>
        tab === "Organisation profile"
          ? saveProfile(d, {
              name: values["name"] ?? "",
              rep: values["rep"] ?? "",
              type: values["type"] ?? "",
              jurisdiction: values["jurisdiction"] ?? "",
            })
          : savePreference(d, tab, values["preference"] ?? ""),
      ),
    );
  return (
    <Panel title={tab}>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {tab === "Organisation profile" ? (
            <>
              <FieldInput
                idPrefix="set"
                field={{ key: "name", label: "Organisation", kind: "text" }}
                value={values["name"] ?? ""}
                onChange={(v) => set("name", v)}
              />
              <FieldInput
                idPrefix="set"
                field={{ key: "rep", label: "Representative", kind: "text" }}
                value={values["rep"] ?? ""}
                onChange={(v) => set("rep", v)}
              />
              <FieldInput
                idPrefix="set"
                field={{
                  key: "type",
                  label: "Buyer type",
                  kind: "select",
                  options: BUYER_TYPES.includes(values["type"] as (typeof BUYER_TYPES)[number])
                    ? BUYER_TYPES
                    : [values["type"] ?? "", ...BUYER_TYPES],
                }}
                value={values["type"] ?? ""}
                onChange={(v) => set("type", v)}
              />
              <FieldInput
                idPrefix="set"
                field={{ key: "jurisdiction", label: "Jurisdiction", kind: "text" }}
                value={values["jurisdiction"] ?? ""}
                onChange={(v) => set("jurisdiction", v)}
              />
            </>
          ) : (
            <FieldInput
              idPrefix="set"
              field={{ key: "preference", label: tab, kind: "textarea" }}
              value={values["preference"] ?? ""}
              onChange={(v) => set("preference", v)}
            />
          )}
        </div>
        <div className="flex justify-end">
          <Button size="sm" type="submit">
            Save preferences
          </Button>
        </div>
      </form>
    </Panel>
  );
}

function CapacityPanel({ db }: { db: HubDb }) {
  const p = db.onboarding.pcar;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Finance Hub assessment summary and available commercial exposure.
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={() => report(run((d) => requestCapacityAssessment(d)))}
        >
          Request reassessment
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Status"
          value={p ? p.status : "Pending"}
          hint="Authoritative Finance Hub record"
        />
        <Stat
          label="Single transaction limit"
          value={p ? money(p.single) : "Not established"}
          hint="Independent assessment"
        />
        <Stat
          label="Aggregate limit"
          value={p ? money(p.aggregate) : "Not established"}
          hint="Concurrent exposure limit"
        />
        <Stat
          label="Available capacity"
          value={p ? money(availableCapacity(db)) : "Not established"}
          hint={`After ${money(exposure(db))} open exposure`}
        />
      </div>
      <Panel title="Purchasing Capacity Record">
        {p ? (
          <>
            <Row label="Reference">
              {p.ref} · v{p.version}
            </Row>
            <Row label="Assessing authority">Eligible financial institution · simulated</Row>
            <Row label="Approved currencies">{p.currency}</Row>
            <Row label="Conditions">{p.conditions}</Row>
            <Row label="Review date">{p.reviewDate}</Row>
            <Row label="Confidentiality">Underlying banking evidence remains restricted</Row>
            <Row label="Finance Hub request">
              <StatusPill status={db.onboarding.finance} />
            </Row>
          </>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              No authorised Purchasing Capacity Record exists yet. Complete institutional
              eligibility first, then request a Finance Hub assessment.
            </p>
            <Button asChild size="sm">
              <Link to="/marketplace/hub/application" search={{ tab: "Assessment status" }}>
                Open assessment workspace
              </Link>
            </Button>
          </div>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          A capacity record is not a bank guarantee, irrevocable payment commitment or assurance
          that funds remain available.
        </p>
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------------------
// Notifications (app.js notifications, openNotice)

export function NotificationsPage() {
  const db = useHub();
  const navigate = useNavigate();
  const openNotice = (id: string, ref: string) => {
    act((d) => markRead(d, id));
    const target = noticeTarget(db, ref);
    if (target === "rfq") navigate({ to: "/marketplace/hub/rfqs/$id", params: { id: ref } });
    else if (target === "tx")
      navigate({ to: "/marketplace/hub/transactions/$id", params: { id: ref } });
    else if (target === "application")
      navigate({ to: "/marketplace/hub/application", search: { tab: "Assessment status" } });
  };
  return (
    <Panel
      title="Notification centre"
      description="RFQ, quotation, onboarding, milestone, payment and exception events"
      actions={
        <Button
          size="sm"
          variant="outline"
          disabled={!db.notices.some((n) => !n.read)}
          onClick={() => act((d) => markRead(d))}
        >
          Mark all read
        </Button>
      }
      bodyClassName="p-0"
    >
      <DataTable
        headers={["Event", "Record", "Detail", "When", ""]}
        empty="No notifications yet."
        rows={db.notices.map((n) => [
          <span key="t" className={cn(!n.read && "font-semibold")}>
            {n.type}
          </span>,
          <span key="r" className="font-mono text-xs">
            {n.ref}
          </span>,
          n.detail,
          dateTime(n.at),
          <Button key="o" size="sm" variant="outline" onClick={() => openNotice(n.id, n.ref)}>
            {noticeTarget(db, n.ref) ? "Open" : "Mark read"}
          </Button>,
        ])}
      />
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Demonstration views (app.js operationsPage, partnerPage, sectorRequest)

export function OperationsPage({ tab }: { tab: string | undefined }) {
  const db = useHub();
  const current = pick(OPS_TABS, tab);
  let body: React.ReactNode;
  if (current === "Bid evaluation")
    body = (
      <DataTable
        headers={[
          "RFQ",
          "Bid reference",
          "Sector",
          "Participant",
          "Capacity",
          "Rate",
          "Validation",
        ]}
        empty="No bids yet."
        rows={db.rfqs.flatMap((r) =>
          (r.bids ?? []).map((b) => [
            <RfqLink key="r" id={r.id} />,
            <span key="b" className="font-mono text-xs">
              {b.id}
            </span>,
            b.sector,
            b.partner,
            num(b.cap),
            money(b.rate),
            <StatusPill key="v" status={b.valid && b.eligible ? "Eligible" : "Excluded"} />,
          ]),
        )}
      />
    );
  else if (current === "Quotations")
    body = (
      <DataTable
        headers={["RFQ", "Quotation", "Version", "Total", "Status"]}
        empty="No quotations yet."
        rows={db.rfqs
          .filter((r) => r.quote)
          .map((r) => [
            <RfqLink key="r" id={r.id} />,
            r.quote?.id,
            `v${r.quote?.version}`,
            money(r.quote?.total),
            <RfqStatusPill key="s" r={r} />,
          ])}
      />
    );
  else if (current === "Transaction oversight")
    body = (
      <DataTable
        headers={[
          "Transaction",
          "Passport",
          "Output",
          "Delivered total",
          "Open exceptions",
          "Status",
        ]}
        empty="No transactions yet."
        rows={db.tx.map((t) => [
          <TxLink key="t" id={t.id} />,
          t.passport,
          `${num(t.qty)} t`,
          money(t.total),
          t.exceptions.filter((x) => x.status === "Open").length,
          <StatusPill key="s" status={t.status} />,
        ])}
      />
    );
  else if (current === "Audit history")
    body = (
      <DataTable
        headers={["Event ID", "Action", "Source record", "Actor", "UTC timestamp"]}
        empty="No events yet."
        rows={db.events.map((x) => [
          <span key="i" className="font-mono text-xs">
            {x.id}
          </span>,
          x.type,
          x.ref,
          x.actor,
          x.at,
        ])}
      />
    );
  else
    body = (
      <DataTable
        headers={["RFQ", "Buyer", "Status", "Requests", ""]}
        empty="No RFQs yet."
        rows={db.rfqs.map((r) => [
          <RfqLink key="r" id={r.id} />,
          r.spec.org,
          <RfqStatusPill key="s" r={r} />,
          r.requests?.length ?? 0,
          <Button key="o" asChild size="sm" variant="outline">
            <Link to="/marketplace/hub/rfqs/$id" params={{ id: r.id }}>
              Open
            </Link>
          </Button>,
        ])}
      />
    );
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Internal procurement coordination and oversight.
      </p>
      <TabBar to={`${HUB}/operations`} tabs={OPS_TABS} active={current} />
      <Panel title={current} bodyClassName="p-0">
        {body}
      </Panel>
    </>
  );
}

export function SectorPartnerPage() {
  const db = useHub();
  const [open, setOpen] = React.useState<{ rfq: string; sector: Sector } | null>(null);
  const r = open ? db.rfqs.find((x) => x.id === open.rfq) : undefined;
  const req = r?.requests?.find((q) => q.sector === open?.sector);
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Simulated procurement opportunities distributed to eligible sector institutions.
      </p>
      <Panel title="Sector requests" bodyClassName="p-0">
        <DataTable
          headers={["Sector request", "RFQ", "Sector", "Status", ""]}
          empty="No requests have been distributed yet. Submit an RFQ first."
          rows={db.rfqs.flatMap((rf) =>
            (rf.requests ?? []).map((q) => [
              <span key="i" className="font-mono text-xs">
                {q.id}
              </span>,
              rf.id,
              q.sector,
              <StatusPill key="s" status={q.status} />,
              <Button
                key="o"
                size="sm"
                variant="outline"
                onClick={() => setOpen({ rfq: rf.id, sector: q.sector })}
              >
                Review request
              </Button>,
            ]),
          )}
        />
      </Panel>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="sm:max-w-lg">
          {r && req && (
            <>
              <DialogHeader>
                <DialogTitle>Sector procurement request</DialogTitle>
                <DialogDescription>{req.id}</DialogDescription>
              </DialogHeader>
              <div>
                <Row label="Sector">{req.sector}</Row>
                <Row label="Request reference">{req.id}</Row>
                <Row label="Material">{r.spec.material}</Row>
                <Row label="Quantity">{num(r.spec.quantity)} t</Row>
                <Row label="Required delivery">{r.spec.date}</Row>
                <Row label="Requirements">
                  {req.sector === "Mining"
                    ? `${r.spec.grade}% Li₂O minimum`
                    : (r.spec.requirements[req.sector] ?? SERVICES[req.sector])}
                </Row>
              </div>
              <p className="text-xs text-muted-foreground">
                Separate sector dashboard integration is simulated. Buyer identity and competing
                bids are not disclosed.
              </p>
              {r.status === "Receiving bids" && (
                <DialogFooter>
                  <Button
                    onClick={() => {
                      if (report(run((d) => rfqAction(d, r.id, "bids")))) setOpen(null);
                    }}
                  >
                    Simulate sector responses
                  </Button>
                </DialogFooter>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
