import type { UUID } from "@/lib/api/types";
import { cn } from "@/lib/utils";

// The Beldium platform fee on a transaction or invoice. The backend fixes it
// when the transaction reaches payment_settlement; before that every fee field
// is null, and a null must never be shown as a fee of 0.

/** The fields both the Transaction and Invoice serialisers return. */
export interface PlatformFeeFields {
  platform_fee_percent: string | number | null;
  platform_fee_base_amount: string | number | null;
  platform_fee_amount: string | number | null;
  platform_fee_payer: UUID | null;
  platform_fee_fixed_at: string | null;
  currency: string;
}

/** Names for the organisations that could owe the fee, so the payer id reads as a name. */
export interface PlatformFeeParties {
  seller?: { id: UUID; name: string } | undefined;
  buyer?: { id: UUID; name: string } | undefined;
}

export const PLATFORM_FEE_PENDING_TEXT = "5% platform fee, fixed at settlement";

function toNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

export function formatMoney(value: string | number | null | undefined, currency: string): string {
  const n = toNumber(value);
  if (n === null) return "-";
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 2,
    }).format(n);
  } catch {
    // An unknown currency code: show the number with the code beside it.
    return `${n.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}`.trim();
  }
}

export function formatPercent(value: string | number | null | undefined): string {
  const n = toNumber(value);
  // "5.0000" from the API reads as "5%".
  return n === null ? "-" : `${n.toLocaleString(undefined, { maximumFractionDigits: 4 })}%`;
}

function formatDateTime(value: string | null): string {
  if (!value) return "-";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export function isPlatformFeeFixed(fee: PlatformFeeFields): boolean {
  return Boolean(fee.platform_fee_fixed_at);
}

export function feePayerName(fee: PlatformFeeFields, parties: PlatformFeeParties): string {
  const id = fee.platform_fee_payer;
  if (!id) return "-";
  if (parties.seller?.id === id) return `${parties.seller.name} (seller)`;
  if (parties.buyer?.id === id) return `${parties.buyer.name} (buyer)`;
  return `Organisation ${id.slice(0, 8)}`;
}

/** One-line fee for a table cell. */
export function PlatformFeeCell({
  fee,
  className,
}: {
  fee: PlatformFeeFields;
  className?: string;
}) {
  if (!isPlatformFeeFixed(fee)) {
    return (
      <span className={cn("text-xs text-muted-foreground", className)}>Fixed at settlement</span>
    );
  }
  return (
    <span className={cn("tabular-nums", className)}>
      {formatMoney(fee.platform_fee_amount, fee.currency)}
      <span className="block text-xs text-muted-foreground">
        {formatPercent(fee.platform_fee_percent)} of{" "}
        {formatMoney(fee.platform_fee_base_amount, fee.currency)}
      </span>
    </span>
  );
}

/** The full fee breakdown for a detail screen. */
export function PlatformFeeSummary({
  fee,
  parties = {},
  className,
}: {
  fee: PlatformFeeFields;
  parties?: PlatformFeeParties;
  className?: string;
}) {
  if (!isPlatformFeeFixed(fee)) {
    return (
      <div className={cn("text-sm", className)}>
        <p className="font-medium">{PLATFORM_FEE_PENDING_TEXT}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          The fee is taken on the agreed contract value (committed tonnes × unit price) and is fixed
          when the transaction reaches payment and settlement.
        </p>
      </div>
    );
  }
  const rows: [string, string][] = [
    ["Fee", formatMoney(fee.platform_fee_amount, fee.currency)],
    ["Rate", formatPercent(fee.platform_fee_percent)],
    ["Contract value", formatMoney(fee.platform_fee_base_amount, fee.currency)],
    ["Paid by", feePayerName(fee, parties)],
    ["Fixed on", formatDateTime(fee.platform_fee_fixed_at)],
  ];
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
