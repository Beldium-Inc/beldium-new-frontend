import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as YAxis, c as CartesianGrid, g as Tooltip, h as ResponsiveContainer, l as Bar, m as Cell, o as XAxis, r as BarChart } from "../_libs/recharts+[...].mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, d as RiskBadge, f as ScoreBar, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { i as mineralState, n as MineralScore } from "./mineral-DxBAnWnU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.risk-Cbe_Vg51.js
var import_jsx_runtime = require_jsx_runtime();
function RiskPage() {
	const { companies } = useApp();
	const data = [...companies].sort((a, b) => a.riskScore - b.riskScore).map((c) => ({
		name: c.name.replace(/ (Ltd|Plc)$/, ""),
		score: c.riskScore,
		risk: c.risk
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Risk assessment" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Risk assessment",
				description: "Portfolio-wide scoring, weighted across the nine compliance domains."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Operator risk ranking",
				description: "Lower scores require earlier intervention",
				bodyClassName: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-96",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data,
							layout: "vertical",
							margin: {
								left: 90,
								right: 24
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "#E2E8F2",
									horizontal: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									type: "number",
									domain: [0, 100],
									tick: {
										fontSize: 11,
										fill: "#5B6B85"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									type: "category",
									dataKey: "name",
									width: 190,
									tick: {
										fontSize: 11,
										fill: "#5B6B85"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									borderRadius: 12,
									border: "1px solid #E2E8F2",
									fontSize: 12
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "score",
									radius: [
										0,
										6,
										6,
										0
									],
									barSize: 16,
									children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: d.risk === "Low" ? "#B0E2CD" : d.risk === "Medium" ? "#FBBF24" : "#F87171" }, d.name))
								})
							]
						})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: companies.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: c.name,
					description: `${c.id} · ${c.location}`,
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, {
						risk: c.risk,
						score: c.riskScore
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Fleet",
								value: c.scores.fleet
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Drivers",
								value: c.scores.drivers
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Insurance",
								value: c.scores.insurance
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Safety",
								value: c.scores.safety
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MineralScore, { company: c })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: mineralState(c).tone,
							children: mineralState(c).label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/logistics/operator/applications/$companyId",
							params: { companyId: c.id },
							search: { tab: "risk" },
							className: "text-xs font-medium text-[var(--link)] hover:underline",
							children: "Open risk detail"
						})]
					})]
				}, c.id))
			})
		]
	});
}
//#endregion
export { RiskPage as component };
