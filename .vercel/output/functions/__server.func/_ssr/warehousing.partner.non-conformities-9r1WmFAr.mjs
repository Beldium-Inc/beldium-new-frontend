import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Pt as FileExclamationPoint, in as CircleCheck, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo, r as WAREHOUSING_DOMAIN_LABELS } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.partner.non-conformities-9r1WmFAr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ConditionsPage() {
	const { state, reviewCondition } = useDemo();
	const [note, setNote] = (0, import_react.useState)({});
	const applicationsById = Object.fromEntries(state.applications.map((a) => [a.id, a]));
	const rows = state.applications.flatMap((a) => a.conditions.map((c) => ({
		condition: c,
		application: a
	})));
	const outstanding = rows.filter((r) => !r.condition.cleared_at);
	const overdue = outstanding.filter((r) => r.condition.is_overdue);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: "Conditions",
		subtitle: "Corrective conditions attached to admission decisions",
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Condition" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Domain" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Due" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map(({ condition: c, application: a }) => {
					const w = state.warehouses.find((x) => x.id === applicationsById[a.id]?.warehouse);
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
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: !c.cleared_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-8 w-40 rounded-lg border border-input bg-background px-2 text-xs",
									placeholder: "Clearance note",
									value: note[c.id] ?? "",
									onChange: (e) => setNote((prev) => ({
										...prev,
										[c.id]: e.target.value
									}))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "h-8 rounded-lg text-xs",
									onClick: () => {
										reviewCondition(c.id, note[c.id] || "Cleared with verified evidence.");
										toast.success("Condition cleared");
									},
									children: "Clear"
								})]
							})
						})
					] }, c.id);
				}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 6,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "No conditions raised."
				}) })] })] })
			})]
		})
	});
}
//#endregion
export { ConditionsPage as component };
