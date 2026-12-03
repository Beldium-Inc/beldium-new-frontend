import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { Gt as Download, Mt as FileSpreadsheet } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Pill, l as ReadOnlyNotice, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.reports-3BeWetOi.js
var import_jsx_runtime = require_jsx_runtime();
var REPORTS = [
	{
		name: "Sector compliance snapshot, Aug 2026",
		type: "PDF",
		scope: "All registered operators"
	},
	{
		name: "Operators under restriction",
		type: "XLSX",
		scope: "Restricted scopes"
	},
	{
		name: "Mineral transport authorisation register",
		type: "PDF",
		scope: "Mineral haulers"
	},
	{
		name: "Expiring credentials (90 days)",
		type: "XLSX",
		scope: "All operators"
	}
];
function RegulatorReports() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Reports" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Reports",
				description: "Export read-only oversight reports for internal regulatory use."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "Exports are watermarked and logged in the Beldium audit trail." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				bodyClassName: "p-0",
				title: "Available reports",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: REPORTS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 px-5 py-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4 text-[var(--link)]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: r.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: r.scope
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "info",
								children: r.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => toast.success(`${r.name} exported (read-only)`),
								className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), " Download"]
							})
						]
					}, r.name))
				})
			})
		]
	});
}
//#endregion
export { RegulatorReports as component };
