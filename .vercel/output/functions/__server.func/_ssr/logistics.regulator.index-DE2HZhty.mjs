import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ShieldCheck, It as FileClock, vn as Building2, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, l as ReadOnlyNotice, m as StatusBadge, o as PageHeader, p as StatCard, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.index-DE2HZhty.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorOverview() {
	const { companies, notifications } = useApp();
	const approved = companies.filter((c) => c.status === "Approved" || c.status === "Conditionally Approved");
	const highRisk = companies.filter((c) => c.risk === "High");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{ label: "Regulatory Oversight" }, { label: "Overview" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Oversight overview",
				description: "Federal Road Safety Corps · read-only access to the Beldium compliance register."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "Regulatory access is read-only. Documents cannot be edited and compliance decisions cannot be made from this portal." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Registered operators",
						value: companies.length,
						icon: Building2,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Verified / conditional",
						value: approved.length,
						icon: ShieldCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "High risk",
						value: highRisk.length,
						icon: ShieldAlert,
						tone: "danger"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Credentials expiring",
						value: companies.reduce((n, c) => n + c.documents.filter((d) => d.expires < "2026-11-01").length, 0),
						icon: FileClock,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					className: "xl:col-span-2",
					title: "Operator standing",
					bodyClassName: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: companies.slice(0, 8).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-center gap-3 px-5 py-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/logistics/regulator/operators",
										className: "text-sm font-medium text-[var(--brand)] hover:text-[var(--link)]",
										children: c.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											c.id,
											" · ",
											c.location,
											" · ",
											c.fleetSize,
											" vehicles"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: c.risk === "High" ? "danger" : c.risk === "Medium" ? "warning" : "success",
									children: [
										c.risk,
										" risk · ",
										c.riskScore
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: c.status })
							]
						}, c.id))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Recent regulatory alerts",
					bodyClassName: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: notifications.filter((n) => n.audience.includes("regulator")).slice(0, 6).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "px-5 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: n.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: n.body
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: n.at
								})
							]
						}, n.id))
					})
				})]
			})
		]
	});
}
//#endregion
export { RegulatorOverview as component };
