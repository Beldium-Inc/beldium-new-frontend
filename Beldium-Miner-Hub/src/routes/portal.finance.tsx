import { createFileRoute } from "@tanstack/react-router";

import { PageHeader, StatCard } from "@/components/miner-shell";
import { DataTable, EmptyState, Panel, Td } from "@/components/ecosystem-ui";
import { BalanceDueCell, InvoiceStatusBadge, formatTotals, sumBalancesByCurrency } from "@/components/invoice-balance";
import { PlatformFeeCell, formatMoney } from "@/components/platform-fee";
import { useInvoices } from "@/lib/api/finance-queries";

export const Route = createFileRoute("/portal/finance")({ component: FinancePage });

function FinancePage() {
  const invoicesQuery = useInvoices();
  const rows = Array.isArray(invoicesQuery.data) ? invoicesQuery.data : (invoicesQuery.data?.results ?? []);

  return (
    <div>
      <PageHeader title="Finance & payments" description="Invoices, advances, settlement timing and outstanding balances." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Balance due" value={formatTotals(sumBalancesByCurrency(rows))} />
        <StatCard label="Paid to date" value={formatTotals(sumBalancesByCurrency(rows, "paid"))} />
        <StatCard label="Invoices" value={String(rows.length)} />
      </div>
      <Panel title="Invoices & settlement">
        {rows.length === 0 ? (
          <EmptyState label="No invoices yet." />
        ) : (
          <DataTable head={["Transaction ref", "Amount", "Platform fee", "Advance", "Due", "Paid on", "Balance due", "Status"]}>
            {rows.map((inv) => (
              <tr key={inv.id}>
                <Td className="font-medium">{inv.transaction_reference}</Td>
                <Td>{formatMoney(inv.amount, inv.currency)}</Td>
                <Td><PlatformFeeCell fee={inv} /></Td>
                <Td>{inv.advance_percent}%</Td>
                <Td className="text-xs">{inv.due_at ?? "-"}</Td>
                <Td className="text-xs">{inv.paid_at ?? "-"}</Td>
                <Td><BalanceDueCell invoice={inv} showStatus={false} /></Td>
                <Td><InvoiceStatusBadge status={inv.status} /></Td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>
    </div>
  );
}
