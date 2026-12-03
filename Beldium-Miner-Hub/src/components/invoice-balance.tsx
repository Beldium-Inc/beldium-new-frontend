import { formatMoney } from "@/components/platform-fee";
import { cn } from "@/lib/utils";

// Balance due and part paid / paid status for an invoice. The backend works the
// balance out (amount minus cleared payments) and moves the status on its own.
// Same rule as the platform fee: a value that is missing is shown as "-", never as 0.

export interface InvoiceBalanceFields {
  amount: string | number | null;
  amount_paid?: string | number | null | undefined;
  /** Amount minus cleared payments. */
  balance?: string | number | null | undefined;
  /** Older name for the same figure; used when `balance` is not sent. */
  amount_outstanding?: string | number | null | undefined;
  currency: string;
  status: string;
  due_at: string | null;
  days_overdue?: number | null | undefined;
}

const STATUS_LABEL: Record<string, string> = {
  draft: "Draft",
  issued: "Issued",
  partially_paid: "Part paid",
  paid: "Paid",
  overdue: "Overdue",
  disputed: "Disputed",
  cancelled: "Cancelled",
};

const STATUS_TONE: Record<string, string> = {
  paid: "border-emerald-300 bg-emerald-50 text-emerald-800",
  partially_paid: "border-amber-300 bg-amber-50 text-amber-800",
  overdue: "border-red-300 bg-red-50 text-red-800",
  disputed: "border-red-300 bg-red-50 text-red-800",
};

export function invoiceStatusLabel(status: string): string {
  return STATUS_LABEL[status] ?? status.replace(/_/g, " ");
}

function toNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

/** Balance due as a number, or null when the backend did not send one. */
export function balanceDueOf(invoice: InvoiceBalanceFields): number | null {
  return toNumber(invoice.balance) ?? toNumber(invoice.amount_outstanding);
}

export function amountPaidOf(invoice: InvoiceBalanceFields): number | null {
  return toNumber(invoice.amount_paid);
}

/** A cancelled invoice is not owed, so it has no balance due to show. */
function owesNothingToShow(invoice: InvoiceBalanceFields): boolean {
  return invoice.status === "cancelled";
}

/** Total balance due per currency, counting only invoices whose balance is known. */
export function sumBalancesByCurrency(
  invoices: InvoiceBalanceFields[],
  field: "balance" | "paid" = "balance",
): { currency: string; total: number }[] {
  const totals = new Map<string, number>();
  for (const inv of invoices) {
    if (owesNothingToShow(inv)) continue;
    const n = field === "balance" ? balanceDueOf(inv) : amountPaidOf(inv);
    if (n === null) continue;
    totals.set(inv.currency, (totals.get(inv.currency) ?? 0) + n);
  }
  return [...totals].map(([currency, total]) => ({ currency, total }));
}

/** "$1,200.00 + €300.00", or "-" when there is nothing known to add up. */
export function formatTotals(totals: { currency: string; total: number }[]): string {
  return totals.length === 0
    ? "-"
    : totals.map((t) => formatMoney(t.total, t.currency)).join(" + ");
}

export function InvoiceStatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium",
        STATUS_TONE[status] ?? "border-border bg-muted text-muted-foreground",
        className,
      )}
    >
      {invoiceStatusLabel(status)}
    </span>
  );
}

/** Table cell: balance due, with the status under it. */
export function BalanceDueCell({
  invoice,
  showStatus = true,
  className,
}: {
  invoice: InvoiceBalanceFields | null | undefined;
  /** Turn off where the status already has its own column. */
  showStatus?: boolean;
  className?: string;
}) {
  if (!invoice) return <span className={cn("text-xs text-muted-foreground", className)}>-</span>;
  const balance = owesNothingToShow(invoice) ? null : balanceDueOf(invoice);
  return (
    <span className={cn("tabular-nums", className)}>
      {balance === null ? "-" : formatMoney(balance, invoice.currency)}
      {showStatus ? (
        <span className="mt-0.5 block">
          <InvoiceStatusBadge status={invoice.status} />
        </span>
      ) : null}
    </span>
  );
}

/** Detail block: amount, paid so far, balance due, status and due date. */
export function InvoiceBalanceSummary({
  invoice,
  className,
}: {
  invoice: InvoiceBalanceFields;
  className?: string;
}) {
  const balance = owesNothingToShow(invoice) ? null : balanceDueOf(invoice);
  const overdue = invoice.days_overdue && invoice.days_overdue > 0 ? invoice.days_overdue : null;
  const rows: [string, React.ReactNode][] = [
    ["Invoice amount", formatMoney(invoice.amount, invoice.currency)],
    ["Paid so far", formatMoney(invoice.amount_paid, invoice.currency)],
    ["Balance due", balance === null ? "-" : formatMoney(balance, invoice.currency)],
    ["Status", <InvoiceStatusBadge key="s" status={invoice.status} />],
    ["Due", invoice.due_at ? invoice.due_at.slice(0, 10) : "-"],
  ];
  if (overdue && balance !== null && balance > 0) {
    rows.push(["Overdue by", `${overdue} day${overdue === 1 ? "" : "s"}`]);
  }
  return (
    <dl className={cn("grid grid-cols-2 gap-3 text-sm", className)}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="font-medium tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
