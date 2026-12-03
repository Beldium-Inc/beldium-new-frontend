import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as Search } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { i as TabsTrigger, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { n as labelStatus, t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.partner.applications.index-BK-gD3Yf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	"All",
	"Pending review",
	"Awaiting information",
	"Decided"
];
var DECIDED = /* @__PURE__ */ new Set([
	"approved",
	"conditionally_approved",
	"rejected"
]);
function ApplicationsPage() {
	const { state } = useDemo();
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [query, setQuery] = (0, import_react.useState)("");
	const rows = state.applications.filter((a) => {
		const w = state.warehouses.find((x) => x.id === a.warehouse);
		const matchQuery = `${w?.name ?? ""} ${w?.reference ?? ""}`.toLowerCase().includes(query.toLowerCase());
		const matchFilter = filter === "All" ? true : filter === "Pending review" ? a.status === "submitted" || a.status === "under_review" : filter === "Awaiting information" ? a.status === "awaiting_information" : DECIDED.has(a.status);
		return matchQuery && matchFilter;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: "Applications",
		subtitle: "Warehouse registration files assigned to Beldium Compliance Partners",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: `${rows.length} application${rows.length === 1 ? "" : "s"}`,
			description: "Select a reference to open the full review workspace.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: filter,
					onValueChange: (v) => setFilter(v),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
						className: "rounded-xl",
						children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: f,
							className: "rounded-lg text-xs",
							children: f
						}, f))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search warehouse",
						className: "h-10 w-64 rounded-xl pl-9"
					})]
				})]
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Progress" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Submitted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Risk" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map((a) => {
				const w = state.warehouses.find((x) => x.id === a.warehouse);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium text-primary",
						children: w?.name ?? a.warehouse
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: w?.reference
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-sm text-muted-foreground",
						children: [
							a.progress.complete,
							"/",
							a.progress.total
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm text-muted-foreground",
						children: a.submitted_at ?? "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-heading font-semibold",
						children: a.risk.compliance_score
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
						tone: toneForStatus(a.status),
						children: labelStatus(a.status)
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/warehousing/partner/applications/$id",
							params: { id: a.warehouse },
							className: "text-sm font-medium text-link hover:underline",
							children: "Open"
						})
					})
				] }, a.id);
			}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 6,
				className: "py-10 text-center text-sm text-muted-foreground",
				children: "No applications match this filter."
			}) }) : null] })] })
		})
	});
}
//#endregion
export { ApplicationsPage as component };
