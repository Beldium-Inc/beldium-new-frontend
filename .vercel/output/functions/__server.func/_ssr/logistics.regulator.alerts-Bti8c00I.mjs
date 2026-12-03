import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, l as ReadOnlyNotice, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { i as mineralState } from "./mineral-DxBAnWnU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.alerts-Bti8c00I.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorAlerts() {
	const { companies, audit } = useApp();
	const restricted = companies.filter((c) => mineralState(c).restricted || c.risk === "High");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Regulatory alerts" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Regulatory alerts",
				description: "Active restrictions and elevated-risk operators flagged by continuous monitoring."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "Alerts are informational. Enforcement action is taken outside the Beldium platform." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Active restrictions",
					bodyClassName: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: restricted.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 px-5 py-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-[var(--brand)]",
										children: c.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											mineralState(c).restricted ? `${mineralState(c).label}. ` : "",
											"Risk score ",
											c.riskScore,
											"/100 (",
											c.risk,
											")."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: c.risk === "High" ? "danger" : "warning",
									children: c.risk
								})
							]
						}, c.id))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Monitoring events",
					bodyClassName: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: audit.filter((a) => a.role === "System" || /Restriction|Expiry/.test(a.action)).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "px-5 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: a.action
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										a.target,
										" · ",
										a.outcome
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: a.at
								})
							]
						}, a.id))
					})
				})]
			})
		]
	});
}
//#endregion
export { RegulatorAlerts as component };
