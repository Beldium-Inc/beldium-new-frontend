import { requireServedHere } from "@/lib/deployment/route-guard";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { EvidenceExportMenu, EvidenceRangeExport } from "@/components/evidence-export";
import { EvidenceShell } from "@/components/evidence-shell";
import { BalanceDueCell } from "@/components/invoice-balance";
import { PlatformFeeCell, formatMoney } from "@/components/platform-fee";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { stageLabel } from "@/lib/api/ecosystem";
import { useTransactions } from "@/lib/api/ecosystem-queries";
import { useInvoices } from "@/lib/api/finance-queries";

// Client-only: the auth guard reads the token from localStorage.
export const Route = createFileRoute("/transactions/")({
  beforeLoad: requireServedHere,
  ssr: false,
  component: Page,
});

function Page() {
  return (
    <EvidenceShell>
      <TransactionsList />
    </EvidenceShell>
  );
}

function TransactionsList() {
  const { data, isPending, error } = useTransactions();
  const [q, setQ] = useState("");
  const invoices = useInvoices();
  // Balance due comes from the invoice, so index the invoices by id. A transaction
  // whose invoice did not load shows "-", never a balance of 0.
  const invoiceById = new Map((invoices.data?.results ?? []).map((inv) => [inv.id, inv]));
  const all = data?.results ?? [];
  const needle = q.trim().toLowerCase();
  const rows = needle
    ? all.filter((tx) =>
        `${tx.reference} ${tx.seller_name} ${tx.buyer_name} ${tx.mineral}`
          .toLowerCase()
          .includes(needle),
      )
    : all;

  return (
    <>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold">Transactions</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Download the evidence behind a transaction for diligence: its timeline, linked records,
          documents, invoice, payments and audit log. Every export is logged.
        </p>
      </div>

      <section className="mb-6 rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold">Export a date range</h2>
        <p className="mb-4 mt-0.5 text-xs text-muted-foreground">
          One CSV with the evidence for every transaction you can export that was created in the
          range.
        </p>
        <EvidenceRangeExport />
      </section>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
          <h2 className="text-sm font-semibold">
            {data ? `${data.count} transaction${data.count === 1 ? "" : "s"}` : "Transactions"}
          </h2>
          <Input
            className="h-9 max-w-xs"
            placeholder="Search reference, seller, buyer, mineral"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        {isPending ? (
          <p className="px-5 py-8 text-center text-sm text-muted-foreground">
            Loading transactions…
          </p>
        ) : error ? (
          <p className="px-5 py-8 text-center text-sm text-destructive">{error.message}</p>
        ) : rows.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted-foreground">
            {all.length === 0 ? "No transactions yet." : "No transactions match your search."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>Seller → buyer</TableHead>
                  <TableHead>Mineral</TableHead>
                  <TableHead className="text-right">Contract value</TableHead>
                  <TableHead>Platform fee</TableHead>
                  <TableHead>Balance due</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Evidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      <Link
                        to="/transactions/$transactionId"
                        params={{ transactionId: tx.id }}
                        className="font-mono text-xs font-medium text-primary underline-offset-4 hover:underline"
                      >
                        {tx.reference}
                      </Link>
                    </TableCell>
                    <TableCell className="text-sm">
                      {tx.seller_name}
                      <span className="block text-xs text-muted-foreground">{tx.buyer_name}</span>
                    </TableCell>
                    <TableCell className="text-sm">{tx.mineral}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatMoney(tx.value, tx.currency)}
                    </TableCell>
                    <TableCell className="text-sm">
                      <PlatformFeeCell fee={tx} />
                    </TableCell>
                    <TableCell className="text-sm">
                      {tx.finance_invoice ? (
                        <BalanceDueCell invoice={invoiceById.get(tx.finance_invoice)} />
                      ) : (
                        <span className="text-xs text-muted-foreground">No invoice</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm">{stageLabel(tx.stage)}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {tx.created_at.slice(0, 10)}
                    </TableCell>
                    <TableCell className="text-right">
                      <EvidenceExportMenu transactionId={tx.id} reference={tx.reference} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </>
  );
}
