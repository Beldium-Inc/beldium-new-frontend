import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { K as OctagonAlert, d as TriangleAlert } from "../_libs/lucide-react.mjs";
import { M as useGovernanceCompliance, a as PageHeader, i as Loading, o as Panel, r as LoadError, t as DataTable } from "./ui-ndn5eUQo.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.compliance-BhVlBgQv.js
var import_jsx_runtime = require_jsx_runtime();
function Measure({ value }) {
	return value === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs text-muted-foreground",
		children: "Not tracked"
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: value });
}
function Compliance() {
	const { data, isPending, error } = useGovernanceCompliance();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Cross Sector Compliance Intelligence",
		desc: "Read only, drawn live from each sector's register. Governance users cannot change sector verification decisions."
	}), isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [data.alerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-6 grid gap-3 md:grid-cols-2",
		children: data.alerts.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex gap-3 rounded-xl border p-4 text-sm ${a.level === "critical" ? "border-destructive/40 bg-destructive/5" : "border-warning/40 bg-warning/10"}`,
			children: [a.level === "critical" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonAlert, { className: "h-5 w-5 shrink-0 text-destructive" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 shrink-0 text-warning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-medium",
				children: a.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-muted-foreground",
				children: a.message
			})] })]
		}, `${a.sector}-${i}`))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Sector comparison",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			cols: [
				"Sector",
				"Verified",
				"Registered",
				"Open findings",
				`Expiring in ${data.window_days} days`,
				"Open requests"
			],
			rows: data.sectors.map((c) => [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-medium",
					children: c.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-56 text-xs text-muted-foreground",
					children: c.available ? c.source : "Register unavailable"
				})] }),
				c.verified_rate === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: "No entities yet"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 w-28 rounded-full bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-primary",
							style: { width: `${c.verified_rate}%` }
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs",
						children: [
							c.verified_rate,
							"% (",
							c.verified,
							")"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Measure, { value: c.registered }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Measure, { value: c.open_findings }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Measure, { value: c.expiring_30d }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Measure, { value: c.open_requests })
			])
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-xs text-muted-foreground",
			children: "Open findings are non-conformities, findings, incidents or disputes each sector has not yet closed. “Not tracked” means the sector does not record that measure, not that it is zero."
		})]
	})] })] });
}
//#endregion
export { Compliance as component };
