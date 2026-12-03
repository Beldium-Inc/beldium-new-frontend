import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { Pt as FileExclamationPoint, in as CircleCheck, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo, r as WAREHOUSING_DOMAIN_LABELS } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.regulator.conditions-Cq2xr2_c.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorConditions() {
	const { state } = useDemo();
	const rows = state.applications.flatMap((a) => a.conditions.map((c) => ({
		condition: c,
		application: a
	})));
	const outstanding = rows.filter((r) => !r.condition.cleared_at);
	const overdue = outstanding.filter((r) => r.condition.is_overdue);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "regulator",
		title: "Conditions",
		subtitle: "Read-only view of corrective conditions attached to admission decisions",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Outstanding",
						value: outstanding.length,
						tone: "warning",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Overdue",
						value: overdue.length,
						tone: "danger",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Cleared",
						value: rows.length - outstanding.length,
						tone: "success",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Condition register",
				description: "Maintained by the compliance partner; clearance happens on their side.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Condition" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Domain" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Due" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map(({ condition: c, application: a }) => {
					const w = state.warehouses.find((x) => x.id === a.warehouse);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm font-medium text-primary",
							children: w?.name ?? "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "max-w-72 text-sm",
							children: c.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: c.domain ? WAREHOUSING_DOMAIN_LABELS[c.domain] : "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: c.due_date
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							tone: c.cleared_at ? "success" : c.is_overdue ? "danger" : "warning",
							children: c.cleared_at ? "Cleared" : c.is_overdue ? "Overdue" : "Outstanding"
						}) })
					] }, c.id);
				}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 5,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "No conditions raised."
				}) })] })] })
			})]
		})
	});
}
//#endregion
export { RegulatorConditions as component };
