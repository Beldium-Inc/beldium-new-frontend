import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Notice,
  Panel,
  Pill,
  Progress,
  Row,
  StatGrid,
  StatTile,
  downloadText,
  money,
  num,
  toCsv,
} from "@/shared/sectors/finance/kit";
import { STAGES, STATUS_FILTERS, metrics, totals, type Tx, stageOf } from "./domain";
import { HubPracticeBanner } from "./overview";
import { useHub } from "./store";

const ALL = "all";

function useFilters(list: Tx[]) {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState(ALL);
  const [mineral, setMineral] = React.useState(ALL);
  const [country, setCountry] = React.useState(ALL);
  const rows = list.filter(
    (t) =>
      (status === ALL ||
        (status === "Active facilities"
          ? !!t.facility && !t.settlement.closed
          : t.status === status)) &&
      (mineral === ALL || t.mineral === mineral) &&
      (country === ALL || t.country === country) &&
      [t.id, t.buyer, t.mineral, t.country].join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  const pick = (
    id: string,
    label: string,
    value: string,
    set: (v: string) => void,
    options: readonly string[],
  ) => (
    <Select value={value} onValueChange={set}>
      <SelectTrigger id={id} aria-label={label} className="w-full sm:w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>{label}</SelectItem>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
  const bar = (
    <div className="flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:flex-wrap">
      <Input
        type="search"
        aria-label="Search transactions"
        placeholder="Search reference, buyer or mineral"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="sm:max-w-sm"
      />
      {pick("f-status", "All statuses", status, setStatus, STATUS_FILTERS)}
      {pick("f-mineral", "All minerals", mineral, setMineral, [
        ...new Set(list.map((t) => t.mineral)),
      ])}
      {pick("f-country", "All countries", country, setCountry, [
        ...new Set(list.map((t) => t.country)),
      ])}
    </div>
  );
  return { rows, bar };
}

function txLink(navigate: ReturnType<typeof useNavigate>, t: Tx) {
  return (
    <button
      type="button"
      className="text-left font-medium text-link hover:underline"
      onClick={() => navigate({ to: "/finance/operator/transactions/$id", params: { id: t.id } })}
    >
      {t.id}
    </button>
  );
}

export function Marketplace() {
  const db = useHub();
  const navigate = useNavigate();
  const { rows, bar } = useFilters(db.tx.filter((t) => !t.application));
  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      {db.institution.status !== "Verified" ? (
        <Notice tone="warning">
          Your institution can only do preliminary reviews until Beldium compliance verifies it.
        </Notice>
      ) : null}
      <Panel
        title="Financing opportunities"
        description={`${rows.length} records from Beldium transaction passports`}
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              navigate({ to: "/finance/operator/settings", search: { tab: "Financing products" } })
            }
          >
            Configure mandates
          </Button>
        }
        flush
      >
        {bar}
        <DataTable
          heads={[
            "Transaction / buyer",
            "Mineral / origin",
            "Commercial value",
            "Financing required",
            "Readiness",
            "Risk",
            "",
          ]}
          rows={rows.map((t) => [
            <div key="a">
              {txLink(navigate, t)}
              <p className="text-xs text-muted-foreground">{t.buyer}</p>
            </div>,
            <div key="b">
              {t.mineral} · {t.country}
              <p className="text-xs text-muted-foreground">{num(t.qty)} t</p>
            </div>,
            money(t.value),
            <div key="c">
              <span className="font-semibold">{money(t.amount)}</span>
              <p className="text-xs text-muted-foreground">Buyer {money(t.buyerContribution)}</p>
            </div>,
            <Pill key="d">{t.status}</Pill>,
            <Pill key="e">{t.risk}</Pill>,
            <Button
              key="f"
              size="sm"
              variant="outline"
              onClick={() =>
                navigate({ to: "/finance/operator/transactions/$id", params: { id: t.id } })
              }
            >
              Review
            </Button>,
          ])}
          empty="No matching opportunities."
        />
      </Panel>
    </div>
  );
}

function exportRegister(rows: Tx[]) {
  downloadText(
    "Beldium_Finance_Register.csv",
    toCsv([
      [
        "Reference",
        "Buyer",
        "Mineral",
        "Country",
        "Commercial value",
        "Requested financing",
        "Stage",
        "Status",
        "Deployed",
        "Outstanding principal",
      ],
      ...rows.map((t) => [
        t.id,
        t.buyer,
        t.mineral,
        t.country,
        t.value,
        t.amount,
        stageOf(t.stage),
        t.status,
        totals(t).deployed,
        totals(t).principalDue,
      ]),
    ]),
    "text/csv",
  );
  toast.success("Register exported");
}

export function Register() {
  const db = useHub();
  const navigate = useNavigate();
  const { rows, bar } = useFilters(db.tx);
  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      <Panel
        title="Transaction register"
        description={`${rows.length} transaction records`}
        actions={
          <Button size="sm" onClick={() => exportRegister(rows)}>
            Export register
          </Button>
        }
        flush
      >
        {bar}
        <DataTable
          heads={["Reference / buyer", "Mineral", "Requested", "Stage", "Status", "Risk", ""]}
          rows={rows.map((t) => [
            <div key="a">
              {txLink(navigate, t)}
              <p className="text-xs text-muted-foreground">{t.buyer}</p>
            </div>,
            `${t.mineral} · ${t.country}`,
            money(t.amount),
            stageOf(t.stage),
            <Pill key="s">{t.status}</Pill>,
            <Pill key="r">{t.risk}</Pill>,
            <Button
              key="o"
              size="sm"
              variant="outline"
              onClick={() =>
                navigate({ to: "/finance/operator/transactions/$id", params: { id: t.id } })
              }
            >
              Open
            </Button>,
          ])}
          empty="No transactions match the current filters."
        />
      </Panel>
    </div>
  );
}

export function Portfolio() {
  const db = useHub();
  const navigate = useNavigate();
  const m = metrics(db);
  const groups: Record<string, number> = {};
  db.tx
    .filter((t) => t.facility && !t.settlement.closed)
    .forEach((t) => (groups[t.mineral] = (groups[t.mineral] || 0) + totals(t).principalDue));
  const max = Math.max(1, ...Object.values(groups));
  const facilities = db.tx.filter((t) => t.facility);
  const open = (t: Tx) =>
    navigate({
      to: "/finance/operator/transactions/$id",
      params: { id: t.id },
      search: { stage: stageOf(t.stage) },
    });
  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      <StatGrid>
        <StatTile label="Committed facilities" value={money(m.commit)} hint="Approved facilities" />
        <StatTile label="Deployed capital" value={money(m.deployed)} hint="All disbursements" />
        <StatTile
          label="Outstanding exposure"
          value={money(m.principal)}
          hint="Principal outstanding"
        />
        <StatTile label="Available capital" value={money(m.available)} hint="Remaining mandate" />
      </StatGrid>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Exposure by mineral">
          <div className="space-y-4">
            {Object.entries(groups).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[90px_1fr_auto] items-center gap-3 text-sm">
                <span>{k}</span>
                <Progress value={(100 * v) / max} />
                <span className="font-semibold">{money(v)}</span>
              </div>
            ))}
            {!Object.keys(groups).length ? (
              <p className="text-sm text-muted-foreground">No open facilities.</p>
            ) : null}
          </div>
        </Panel>
        <Panel title="Risk and repayments">
          <Facts
            items={{
              "Collateral coverage": `${m.coverage}%`,
              "High risk records": m.alerts,
              "Upcoming repayments": money(m.repayment),
              "Capital utilisation": `${Math.round((m.commit / Math.max(db.institution.capital, 1)) * 100)}%`,
            }}
          />
        </Panel>
      </div>
      <Panel
        title="Facility register"
        flush
        actions={
          <Button size="sm" variant="outline" onClick={() => exportRegister(facilities)}>
            Export portfolio
          </Button>
        }
      >
        <DataTable
          heads={[
            "Reference",
            "Buyer",
            "Instrument",
            "Approved",
            "Deployed",
            "Outstanding",
            "Maturity",
            "Risk",
          ]}
          rows={facilities.map((t) => [
            <button
              key="a"
              type="button"
              className="font-medium text-link hover:underline"
              onClick={() => open(t)}
            >
              {t.id}
            </button>,
            t.buyer,
            t.product,
            money(t.facility?.amount),
            money(totals(t).deployed),
            money(totals(t).principalDue),
            t.facility?.maturity ?? "",
            <Pill key="r">{t.risk}</Pill>,
          ])}
          empty="No facilities yet."
        />
      </Panel>
      <Panel title="Watchlist" description="High risk records">
        {db.tx
          .filter((t) => t.risk === "High")
          .map((t) => (
            <Row key={t.id} title={t.exception || "High risk"} sub={`${t.id} · ${t.buyer}`}>
              <Button size="sm" variant="outline" onClick={() => open(t)}>
                Review
              </Button>
            </Row>
          ))}
        {!db.tx.some((t) => t.risk === "High") ? (
          <p className="text-sm text-muted-foreground">Nothing on the watchlist.</p>
        ) : null}
      </Panel>
    </div>
  );
}
