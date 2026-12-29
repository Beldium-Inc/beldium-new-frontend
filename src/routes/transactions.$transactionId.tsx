import { requireServedHere } from "@/lib/deployment/route-guard";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { EvidenceExportMenu } from "@/components/evidence-export";
import { EvidenceShell } from "@/components/evidence-shell";
import { InvoiceBalanceSummary } from "@/components/invoice-balance";
import { PlatformFeeSummary, formatMoney } from "@/components/platform-fee";
import {
  LIFECYCLE_STAGES,
  stageIndexOf,
  stageLabel,
  type TransactionDetail,
} from "@/lib/api/ecosystem";
import { useTransaction } from "@/lib/api/ecosystem-queries";
import { useInvoice } from "@/lib/api/finance-queries";

export const Route = createFileRoute("/transactions/$transactionId")({
  beforeLoad: requireServedHere,
  ssr: false,
  component: Page,
});

function Page() {
  const { transactionId } = Route.useParams();
  return (
    <EvidenceShell>
      <Detail id={transactionId} />
    </EvidenceShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card">
      <h2 className="border-b border-border px-5 py-3 text-sm font-semibold">{title}</h2>
      <div className="p-5">{children}</div>
    </section>
  );
}

function fmtDate(value: string | null | undefined): string {
  if (!value) return "-";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function Detail({ id }: { id: string }) {
  const { data: tx, isPending, error } = useTransaction(id);

  if (isPending) return <p className="text-sm text-muted-foreground">Loading transaction…</p>;
  if (error || !tx) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-sm text-destructive">{error?.message ?? "Transaction not found."}</p>
        <Link to="/transactions" className="mt-3 inline-block text-sm text-primary hover:underline">
          Back to transactions
        </Link>
      </div>
    );
  }

  const parties = {
    seller: { id: tx.seller_organisation, name: tx.seller_name },
    buyer: { id: tx.buyer_organisation, name: tx.buyer_name },
  };

  return (
    <>
      <Link
        to="/transactions"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All transactions
      </Link>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">{tx.reference}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tx.seller_name} to {tx.buyer_name} · {tx.mineral}
            {tx.grade_spec ? ` · ${tx.grade_spec}` : ""} · {stageLabel(tx.stage)}
          </p>
        </div>
        <EvidenceExportMenu transactionId={tx.id} reference={tx.reference} size="default" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid content-start gap-6">
          <Section title="Contract">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <Field
                label="Committed"
                value={`${Number(tx.committed_tonnes).toLocaleString()} t`}
              />
              <Field label="Unit price" value={`${formatMoney(tx.unit_price, tx.currency)} / t`} />
              <Field label="Contract value" value={formatMoney(tx.value, tx.currency)} />
              <Field label="Mine site" value={tx.mine_site_name} />
              <Field label="Incoterm" value={tx.incoterm || "-"} />
              <Field label="Destination" value={tx.destination || "-"} />
            </dl>
          </Section>
          <Section title="Platform fee">
            <PlatformFeeSummary fee={tx} parties={parties} />
          </Section>
          {tx.finance_invoice ? <InvoiceSection invoiceId={tx.finance_invoice} tx={tx} /> : null}
        </div>
        <Section title="Timeline">
          <Timeline tx={tx} />
        </Section>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function InvoiceSection({ invoiceId, tx }: { invoiceId: string; tx: TransactionDetail }) {
  const { data: invoice, isPending, error } = useInvoice(invoiceId);
  return (
    <Section title="Invoice">
      {isPending ? (
        <p className="text-sm text-muted-foreground">Loading invoice…</p>
      ) : error || !invoice ? (
        <p className="text-sm text-muted-foreground">
          {error?.message ?? "Invoice not available."}
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm">
            <span className="text-xs text-muted-foreground">Reference </span>
            <span className="font-mono text-xs font-medium">{invoice.reference}</span>
          </p>
          <InvoiceBalanceSummary invoice={invoice} className="mb-4" />
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Platform fee on this invoice
          </p>
          <PlatformFeeSummary
            fee={invoice}
            parties={{
              seller: {
                id: invoice.seller_organisation,
                name: invoice.seller_organisation_name || tx.seller_name,
              },
              buyer: {
                id: invoice.buyer_organisation,
                name: invoice.buyer_organisation_name || tx.buyer_name,
              },
            }}
          />
        </>
      )}
    </Section>
  );
}

function Timeline({ tx }: { tx: TransactionDetail }) {
  const current = stageIndexOf(tx.stage);
  const at = (stage: string) => tx.stage_events.find((e) => e.stage === stage)?.occurred_at;
  return (
    <ol className="space-y-2.5">
      {LIFECYCLE_STAGES.map((stage, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={stage.id} className="flex items-baseline justify-between gap-3 text-sm">
            <span
              className={
                active ? "font-semibold" : done ? "text-foreground" : "text-muted-foreground"
              }
            >
              {stage.label}
              {active ? " (current)" : ""}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground">
              {done || active ? fmtDate(at(stage.id)) : ""}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
