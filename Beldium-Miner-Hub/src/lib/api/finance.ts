import { apiFetch } from "./client";
import type { Paginated, UUID } from "./types";

export type InvoiceStatus = "draft" | "issued" | "partially_paid" | "paid" | "overdue" | "disputed" | "cancelled";

export interface Invoice {
  id: UUID;
  seller_organisation: UUID;
  buyer_organisation: UUID;
  transaction_reference: string;
  amount: string | number;
  /** Platform fee, null until its transaction reaches payment_settlement. */
  platform_fee_rate: UUID | null;
  /** Percent of the base, e.g. "5.0000". */
  platform_fee_percent: string | null;
  /** Agreed contract value the fee was taken on (committed tonnes x unit price). */
  platform_fee_base_amount: string | null;
  platform_fee_amount: string | null;
  /** Organisation id of whoever owes the fee. */
  platform_fee_payer: UUID | null;
  platform_fee_fixed_at: string | null;
  currency: string;
  advance_percent: number;
  status: InvoiceStatus;
  issued_at: string | null;
  due_at: string | null;
  paid_at: string | null;
  /** The API sends decimals as strings. */
  amount_paid: string | number;
  amount_outstanding: string | number;
  /** Amount minus cleared payments (B2). */
  balance: string | number;
  age_days: number | null;
  days_overdue: number;
  created_at: string;
  updated_at: string;
}

export function getInvoice(id: UUID): Promise<Invoice> {
  return apiFetch(`/finance/invoices/${id}/`);
}

export function listInvoices(): Promise<Paginated<Invoice> | Invoice[]> {
  return apiFetch("/finance/invoices/");
}

export type PaymentMethod = "bank_transfer" | "letter_of_credit" | "escrow" | "card" | "cash";

export interface Payment {
  id: UUID;
  invoice: UUID;
  amount: number;
  method: PaymentMethod;
  status: string;
  received_at: string | null;
  created_at: string;
}

export function listPayments(): Promise<Paginated<Payment> | Payment[]> {
  return apiFetch("/finance/payments/");
}
