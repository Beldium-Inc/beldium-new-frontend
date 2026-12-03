import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { f as saveDownload, i as apiFetch, r as apiDownload, t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Gt as Download, dn as ChevronDown, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { r as checkEvidenceRange } from "./evidence-shell-Be3sgPvh.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-CHGFKbne.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/invoice-balance-DN2qcHUb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE$1 = "/ecosystem";
var LIFECYCLE_STAGES = [
	{
		id: "rfq_received",
		label: "RFQ received"
	},
	{
		id: "accepted",
		label: "Accepted"
	},
	{
		id: "aggregation",
		label: "Aggregation"
	},
	{
		id: "sample_requested",
		label: "Sample requested"
	},
	{
		id: "sample_logistics",
		label: "Sample logistics assigned"
	},
	{
		id: "sample_collected",
		label: "Sample collected"
	},
	{
		id: "lab_received",
		label: "Laboratory received"
	},
	{
		id: "testing",
		label: "Testing"
	},
	{
		id: "results_published",
		label: "Results published"
	},
	{
		id: "buyer_quality_acceptance",
		label: "Buyer quality acceptance"
	},
	{
		id: "bulk_logistics",
		label: "Bulk logistics assigned"
	},
	{
		id: "material_picked_up",
		label: "Material picked up"
	},
	{
		id: "in_transit",
		label: "In transit"
	},
	{
		id: "warehouse_received",
		label: "Warehouse / processor received"
	},
	{
		id: "processing_started",
		label: "Processing started"
	},
	{
		id: "processing_completed",
		label: "Processing completed"
	},
	{
		id: "output_recorded",
		label: "Output tonnage recorded"
	},
	{
		id: "post_processing_quality",
		label: "Post processing quality"
	},
	{
		id: "export_compliance",
		label: "Export compliance"
	},
	{
		id: "export_ready",
		label: "Export ready"
	},
	{
		id: "shipped",
		label: "Shipped"
	},
	{
		id: "buyer_destination",
		label: "Buyer destination"
	},
	{
		id: "delivered",
		label: "Delivered"
	},
	{
		id: "payment_settlement",
		label: "Payment / settlement"
	}
];
function stageIndexOf(stage) {
	return LIFECYCLE_STAGES.findIndex((s) => s.id === stage);
}
function stageLabel(stage) {
	return LIFECYCLE_STAGES.find((s) => s.id === stage)?.label ?? stage;
}
function listTransactions(query = {}) {
	return apiFetch(`${BASE$1}/transactions/`, { query });
}
function getTransaction(id) {
	return apiFetch(`${BASE$1}/transactions/${id}/`);
}
function exportTransactionEvidence(id, format, fallbackReference = "transaction") {
	return apiDownload(`${BASE$1}/transactions/${id}/evidence-export/`, {
		query: { file_format: format },
		fallbackName: `${fallbackReference}-evidence.${format}`
	});
}
/** Dates are YYYY-MM-DD, inclusive, and at most 92 calendar days apart. */
function exportTransactionEvidenceRange(startDate, endDate) {
	return apiDownload(`${BASE$1}/transactions/evidence-export-range/`, {
		query: {
			start_date: startDate,
			end_date: endDate
		},
		fallbackName: `transaction-evidence-${startDate}-${endDate}.csv`
	});
}
var ecosystemKeys = {
	root: ["ecosystem"],
	dashboard: ["ecosystem", "dashboard"],
	rfqs: (query = {}) => [
		"ecosystem",
		"rfqs",
		query
	],
	rfq: (id) => [
		"ecosystem",
		"rfq",
		id
	],
	transactions: (query = {}) => [
		"ecosystem",
		"transactions",
		query
	],
	transaction: (id) => [
		"ecosystem",
		"transaction",
		id
	],
	batches: (query = {}) => [
		"ecosystem",
		"batches",
		query
	],
	moves: (query = {}) => [
		"ecosystem",
		"moves",
		query
	],
	commitments: (query = {}) => [
		"ecosystem",
		"commitments",
		query
	]
};
var LIST_STALE_TIME$1 = 3e4;
var FULL_PAGE$1 = { page_size: 100 };
function useTransactions(query = FULL_PAGE$1) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: ecosystemKeys.transactions(query),
		queryFn: () => listTransactions(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME$1
	});
}
function useTransaction(id) {
	return useQuery({
		queryKey: ecosystemKeys.transaction(id ?? "none"),
		queryFn: () => getTransaction(id),
		enabled: Boolean(id)
	});
}
var BASE = "/finance";
function listInvoices(query = {}) {
	return apiFetch(`${BASE}/invoices/`, { query });
}
function getInvoice(id) {
	return apiFetch(`${BASE}/invoices/${id}/`);
}
var financeKeys = {
	root: ["finance"],
	invoices: (query = {}) => [
		"finance",
		"invoices",
		query
	],
	invoice: (id) => [
		"finance",
		"invoice",
		id
	],
	payments: (query = {}) => [
		"finance",
		"payments",
		query
	]
};
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function useInvoices(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: financeKeys.invoices(query),
		queryFn: () => listInvoices(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useInvoice(id) {
	return useQuery({
		queryKey: financeKeys.invoice(id ?? "none"),
		queryFn: () => getInvoice(id),
		enabled: Boolean(id)
	});
}
function refusalMessage(error) {
	if (error instanceof ApiError && error.status === 404) return "This transaction isn't available for export from your account. Your firm may not be linked to it.";
	if (error instanceof ApiError) return error.message;
	return "The export could not be downloaded. Try again.";
}
/** "Export evidence" with JSON and CSV options for one transaction. */
function EvidenceExportMenu({ transactionId, reference, size = "sm" }) {
	const [pending, setPending] = (0, import_react.useState)(null);
	const run = async (format) => {
		setPending(format);
		try {
			const file = await exportTransactionEvidence(transactionId, format, reference);
			saveDownload(file);
			toast.success(`Downloaded ${file.filename}`);
		} catch (error) {
			toast.error(refusalMessage(error));
		} finally {
			setPending(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size,
			variant: "outline",
			disabled: pending !== null,
			children: [
				pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }),
				"Export evidence",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3.5 opacity-60" })
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			onSelect: () => void run("json"),
			children: "JSON (full record)"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			onSelect: () => void run("csv"),
			children: "CSV (spreadsheet)"
		})]
	})] });
}
function isoDaysAgo(days) {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() - days);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
/** Download one CSV covering every transaction created in a date range. */
function EvidenceRangeExport() {
	const [startDate, setStartDate] = (0, import_react.useState)(() => isoDaysAgo(29));
	const [endDate, setEndDate] = (0, import_react.useState)(() => isoDaysAgo(0));
	const [pending, setPending] = (0, import_react.useState)(false);
	const [serverError, setServerError] = (0, import_react.useState)(null);
	const rangeError = checkEvidenceRange(startDate, endDate);
	const message = rangeError ?? serverError;
	const run = async () => {
		if (rangeError) return;
		setPending(true);
		setServerError(null);
		try {
			const file = await exportTransactionEvidenceRange(startDate, endDate);
			saveDownload(file);
			toast.success(`Downloaded ${file.filename}`);
		} catch (error) {
			const text = refusalMessage(error);
			setServerError(text);
			toast.error(text);
		} finally {
			setPending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "evidence-start",
					children: "From"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "evidence-start",
					type: "date",
					className: "h-9 w-40",
					value: startDate,
					max: endDate || void 0,
					onChange: (e) => {
						setStartDate(e.target.value);
						setServerError(null);
					}
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "evidence-end",
					children: "To"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "evidence-end",
					type: "date",
					className: "h-9 w-40",
					value: endDate,
					min: startDate || void 0,
					onChange: (e) => {
						setEndDate(e.target.value);
						setServerError(null);
					}
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				className: "h-9",
				disabled: pending || rangeError !== null,
				onClick: () => void run(),
				children: [pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Download CSV"]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: message ? "mt-2 text-sm text-destructive" : "mt-2 text-xs text-muted-foreground",
		role: message ? "alert" : void 0,
		children: message ?? `Covers transactions created between these dates, up to 92 days at a time.`
	})] });
}
var PLATFORM_FEE_PENDING_TEXT = "5% platform fee, fixed at settlement";
function toNumber$1(value) {
	if (value === null || value === void 0 || value === "") return null;
	const n = typeof value === "number" ? value : Number(value);
	return Number.isFinite(n) ? n : null;
}
function formatMoney(value, currency) {
	const n = toNumber$1(value);
	if (n === null) return "-";
	try {
		return new Intl.NumberFormat(void 0, {
			style: "currency",
			currency: currency || "USD",
			maximumFractionDigits: 2
		}).format(n);
	} catch {
		return `${n.toLocaleString(void 0, { maximumFractionDigits: 2 })} ${currency}`.trim();
	}
}
function formatPercent(value) {
	const n = toNumber$1(value);
	return n === null ? "-" : `${n.toLocaleString(void 0, { maximumFractionDigits: 4 })}%`;
}
function formatDateTime(value) {
	if (!value) return "-";
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? value : d.toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function isPlatformFeeFixed(fee) {
	return Boolean(fee.platform_fee_fixed_at);
}
function feePayerName(fee, parties) {
	const id = fee.platform_fee_payer;
	if (!id) return "-";
	if (parties.seller?.id === id) return `${parties.seller.name} (seller)`;
	if (parties.buyer?.id === id) return `${parties.buyer.name} (buyer)`;
	return `Organisation ${id.slice(0, 8)}`;
}
/** One-line fee for a table cell. */
function PlatformFeeCell({ fee, className }) {
	if (!isPlatformFeeFixed(fee)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("text-xs text-muted-foreground", className),
		children: "Fixed at settlement"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("tabular-nums", className),
		children: [formatMoney(fee.platform_fee_amount, fee.currency), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "block text-xs text-muted-foreground",
			children: [
				formatPercent(fee.platform_fee_percent),
				" of",
				" ",
				formatMoney(fee.platform_fee_base_amount, fee.currency)
			]
		})]
	});
}
/** The full fee breakdown for a detail screen. */
function PlatformFeeSummary({ fee, parties = {}, className }) {
	if (!isPlatformFeeFixed(fee)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("text-sm", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-medium",
			children: PLATFORM_FEE_PENDING_TEXT
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: "The fee is taken on the agreed contract value (committed tonnes × unit price) and is fixed when the transaction reaches payment and settlement."
		})]
	});
	const rows = [
		["Fee", formatMoney(fee.platform_fee_amount, fee.currency)],
		["Rate", formatPercent(fee.platform_fee_percent)],
		["Contract value", formatMoney(fee.platform_fee_base_amount, fee.currency)],
		["Paid by", feePayerName(fee, parties)],
		["Fixed on", formatDateTime(fee.platform_fee_fixed_at)]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: cn("grid grid-cols-2 gap-3 text-sm", className),
		children: rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium tabular-nums",
			children: value
		})] }, label))
	});
}
var STATUS_LABEL = {
	draft: "Draft",
	issued: "Issued",
	partially_paid: "Part paid",
	paid: "Paid",
	overdue: "Overdue",
	disputed: "Disputed",
	cancelled: "Cancelled"
};
var STATUS_TONE = {
	paid: "border-emerald-300 bg-emerald-50 text-emerald-800",
	partially_paid: "border-amber-300 bg-amber-50 text-amber-800",
	overdue: "border-red-300 bg-red-50 text-red-800",
	disputed: "border-red-300 bg-red-50 text-red-800"
};
function invoiceStatusLabel(status) {
	return STATUS_LABEL[status] ?? status.replace(/_/g, " ");
}
function toNumber(value) {
	if (value === null || value === void 0 || value === "") return null;
	const n = typeof value === "number" ? value : Number(value);
	return Number.isFinite(n) ? n : null;
}
/** Balance due as a number, or null when the backend did not send one. */
function balanceDueOf(invoice) {
	return toNumber(invoice.balance) ?? toNumber(invoice.amount_outstanding);
}
/** A cancelled invoice is not owed, so it has no balance due to show. */
function owesNothingToShow(invoice) {
	return invoice.status === "cancelled";
}
function InvoiceStatusBadge({ status, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-block whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium", STATUS_TONE[status] ?? "border-border bg-muted text-muted-foreground", className),
		children: invoiceStatusLabel(status)
	});
}
/** Table cell: balance due, with the status under it. */
function BalanceDueCell({ invoice, showStatus = true, className }) {
	if (!invoice) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("text-xs text-muted-foreground", className),
		children: "-"
	});
	const balance = owesNothingToShow(invoice) ? null : balanceDueOf(invoice);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("tabular-nums", className),
		children: [balance === null ? "-" : formatMoney(balance, invoice.currency), showStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-0.5 block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceStatusBadge, { status: invoice.status })
		}) : null]
	});
}
/** Detail block: amount, paid so far, balance due, status and due date. */
function InvoiceBalanceSummary({ invoice, className }) {
	const balance = owesNothingToShow(invoice) ? null : balanceDueOf(invoice);
	const overdue = invoice.days_overdue && invoice.days_overdue > 0 ? invoice.days_overdue : null;
	const rows = [
		["Invoice amount", formatMoney(invoice.amount, invoice.currency)],
		["Paid so far", formatMoney(invoice.amount_paid, invoice.currency)],
		["Balance due", balance === null ? "-" : formatMoney(balance, invoice.currency)],
		["Status", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceStatusBadge, { status: invoice.status }, "s")],
		["Due", invoice.due_at ? invoice.due_at.slice(0, 10) : "-"]
	];
	if (overdue && balance !== null && balance > 0) rows.push(["Overdue by", `${overdue} day${overdue === 1 ? "" : "s"}`]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: cn("grid grid-cols-2 gap-3 text-sm", className),
		children: rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium tabular-nums",
			children: value
		})] }, label))
	});
}
//#endregion
export { LIFECYCLE_STAGES as a, formatMoney as c, useInvoice as d, useInvoices as f, InvoiceBalanceSummary as i, stageIndexOf as l, useTransactions as m, EvidenceExportMenu as n, PlatformFeeCell as o, useTransaction as p, EvidenceRangeExport as r, PlatformFeeSummary as s, BalanceDueCell as t, stageLabel as u };
