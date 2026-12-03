import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as apiUrl } from "./client-CU6z9Orn.mjs";
import { Gt as Download, Mt as FileSpreadsheet } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as YAxis, c as CartesianGrid, g as Tooltip, h as ResponsiveContainer, l as Bar, m as Cell, o as XAxis, r as BarChart } from "../_libs/recharts+[...].mjs";
import { S as useLogisticsReports, f as useGenerateLogisticsReport, n as reportDownloadUrl } from "./logistics-queries-B4RY_B5Z.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.reports-C9AU4pM_.js
var import_jsx_runtime = require_jsx_runtime();
function ReportsPage() {
	const { companies } = useApp();
	const reports = useLogisticsReports();
	const generate = useGenerateLogisticsReport();
	const snapshot = [
		{
			label: "Approved",
			value: companies.filter((c) => c.status === "Approved" || c.status === "Conditionally Approved").length,
			color: "#101E3D"
		},
		{
			label: "Pending",
			value: companies.filter((c) => c.status === "Pending Review" || c.status === "Under Review").length,
			color: "#FBBF24"
		},
		{
			label: "Rejected",
			value: companies.filter((c) => c.status === "Rejected").length,
			color: "#F87171"
		}
	];
	const riskBands = [
		{
			label: "Low",
			value: companies.filter((c) => c.risk === "Low").length,
			color: "#B0E2CD"
		},
		{
			label: "Medium",
			value: companies.filter((c) => c.risk === "Medium").length,
			color: "#FBBF24"
		},
		{
			label: "High",
			value: companies.filter((c) => c.risk === "High").length,
			color: "#F87171"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Reports" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Reports",
				description: "Generated from the live compliance register.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						generate.mutate(void 0, { onSuccess: () => toast.success("Register export generated") });
					},
					className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white transition hover:bg-[var(--brand)]/90",
					children: "Generate register export"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Decision mix",
					bodyClassName: "p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: snapshot,
								margin: { left: -20 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "#E2E8F2",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
										tick: {
											fontSize: 11,
											fill: "#5B6B85"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: {
										fontSize: 11,
										fill: "#5B6B85"
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										borderRadius: 12,
										border: "1px solid #E2E8F2",
										fontSize: 12
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "value",
										name: "Companies",
										radius: [
											6,
											6,
											0,
											0
										],
										barSize: 28,
										children: snapshot.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: s.color }, s.label))
									})
								]
							})
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Risk distribution",
					bodyClassName: "p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: riskBands,
								margin: { left: -20 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "#E2E8F2",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
										tick: {
											fontSize: 11,
											fill: "#5B6B85"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: {
										fontSize: 11,
										fill: "#5B6B85"
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										borderRadius: 12,
										border: "1px solid #E2E8F2",
										fontSize: 12
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "value",
										name: "Companies",
										radius: [
											6,
											6,
											0,
											0
										],
										barSize: 28,
										children: riskBands.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: s.color }, s.label))
									})
								]
							})
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				title: "Generated reports",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "divide-y divide-border",
					children: [(reports.data?.results ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 px-5 py-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4 text-[var(--link)]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: r.report_type
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: r.created_at
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "info",
								children: "CSV"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: apiUrl(reportDownloadUrl(r.id)),
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), " Download"]
							})
						]
					}, r.id)), (reports.data?.results ?? []).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-5 py-8 text-center text-sm text-muted-foreground",
						children: "No reports generated yet."
					})]
				})
			})
		]
	});
}
//#endregion
export { ReportsPage as component };
