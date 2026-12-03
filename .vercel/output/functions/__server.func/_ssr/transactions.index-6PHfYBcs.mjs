import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as EvidenceShell } from "./evidence-shell-Be3sgPvh.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { c as formatMoney, f as useInvoices, m as useTransactions, n as EvidenceExportMenu, o as PlatformFeeCell, r as EvidenceRangeExport, t as BalanceDueCell, u as stageLabel } from "./invoice-balance-DN2qcHUb.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/transactions.index-6PHfYBcs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransactionsList, {}) });
}
function TransactionsList() {
	const { data, isPending, error } = useTransactions();
	const [q, setQ] = (0, import_react.useState)("");
	const invoices = useInvoices();
	const invoiceById = new Map((invoices.data?.results ?? []).map((inv) => [inv.id, inv]));
	const all = data?.results ?? [];
	const needle = q.trim().toLowerCase();
	const rows = needle ? all.filter((tx) => `${tx.reference} ${tx.seller_name} ${tx.buyer_name} ${tx.mineral}`.toLowerCase().includes(needle)) : all;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: "Transactions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Download the evidence behind a transaction for diligence: its timeline, linked records, documents, invoice, payments and audit log. Every export is logged."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mb-6 rounded-xl border border-border bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "Export a date range"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-4 mt-0.5 text-xs text-muted-foreground",
					children: "One CSV with the evidence for every transaction you can export that was created in the range."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceRangeExport, {})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-xl border border-border bg-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: data ? `${data.count} transaction${data.count === 1 ? "" : "s"}` : "Transactions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "h-9 max-w-xs",
					placeholder: "Search reference, seller, buyer, mineral",
					value: q,
					onChange: (e) => setQ(e.target.value)
				})]
			}), isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-8 text-center text-sm text-muted-foreground",
				children: "Loading transactions…"
			}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-8 text-center text-sm text-destructive",
				children: error.message
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-8 text-center text-sm text-muted-foreground",
				children: all.length === 0 ? "No transactions yet." : "No transactions match your search."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Seller → buyer" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Mineral" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Contract value"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Platform fee" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Balance due" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Stage" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Created" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Evidence"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/transactions/$transactionId",
						params: { transactionId: tx.id },
						className: "font-mono text-xs font-medium text-primary underline-offset-4 hover:underline",
						children: tx.reference
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-sm",
						children: [tx.seller_name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-muted-foreground",
							children: tx.buyer_name
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: tx.mineral
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums",
						children: formatMoney(tx.value, tx.currency)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlatformFeeCell, { fee: tx })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: tx.finance_invoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalanceDueCell, { invoice: invoiceById.get(tx.finance_invoice) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: "No invoice"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: stageLabel(tx.stage)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-xs text-muted-foreground",
						children: tx.created_at.slice(0, 10)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceExportMenu, {
							transactionId: tx.id,
							reference: tx.reference
						})
					})
				] }, tx.id)) })] })
			})]
		})
	] });
}
//#endregion
export { Page as component };
