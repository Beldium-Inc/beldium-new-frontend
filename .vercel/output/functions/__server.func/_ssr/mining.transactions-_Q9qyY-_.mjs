import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, l as useListFilters, n as ListToolbar, o as fmtNumber, s as matchesFilters, t as ListState } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.transactions-_Q9qyY-_.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Sales and offtake of the miner's material. Today these come from each
* site's own `transactions` record. When the backend exposes a transactions
* endpoint fed by marketplace orders and logistics movements (task BE-M3,
* decision D1), swap the source here; the table stays the same.
*/
function TransactionsPage() {
	const { sites, isLoading, error } = useStore();
	const [filters, setFilters] = useListFilters();
	const rows = sites.flatMap((s) => s.transactions.map((t, i) => ({
		...t,
		ref: t.id ? String(t.id) : "",
		key: `${s.id}-${t.id ?? i}`,
		siteId: s.id,
		siteName: s.name,
		mineral: s.mineral
	}))).filter((t) => matchesFilters(filters, { siteId: t.siteId }, [
		t.ref,
		t.buyer,
		t.status,
		t.siteName
	])).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
	const tonnes = rows.reduce((sum, t) => sum + (Number(t.tonnes) || 0), 0);
	const buyers = new Set(rows.map((t) => t.buyer).filter(Boolean)).size;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Operations",
			title: "Transactions",
			description: "Sales and offtake of material from your sites."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Transactions",
					value: rows.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Tonnes sold",
					value: `${fmtNumber(tonnes)} t`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Buyers",
					value: buyers
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			placeholder: "Search buyer, reference or status"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: isLoading,
			error,
			empty: rows.length === 0,
			emptyTitle: "No transactions recorded",
			emptyDescription: "Sales made through the Beldium marketplace will be listed here once they are linked to your sites.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Date" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Buyer" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Tonnes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Value"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-mono text-xs",
							children: t.ref || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: fmtDate(t.date)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm font-medium",
							children: [t.siteName, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t.mineral
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: t.buyer || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: fmtNumber(t.tonnes)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: t.value || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: t.status }) : "—" })
					] }, t.key)) })] })
				})
			})
		})
	] });
}
//#endregion
export { TransactionsPage as component };
