import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as YAxis, c as CartesianGrid, g as Tooltip, h as ResponsiveContainer, l as Bar, o as XAxis, r as BarChart } from "../_libs/recharts+[...].mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { f as ScoreBar, l as ReadOnlyNotice, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.compliance-DGuXBmnM.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorCompliance() {
	const { companies } = useApp();
	const data = companies.map((c) => ({
		name: c.name.split(" ")[0],
		score: c.riskScore
	}));
	const avg = (k) => Math.round(companies.reduce((n, c) => n + c.scores[k], 0) / companies.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Compliance status" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Compliance status",
				description: "Aggregate compliance performance across the registered operator base."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "Figures are derived from verified evidence held by Beldium. Regulators cannot alter scores." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					className: "lg:col-span-2",
					title: "Operator compliance scores",
					bodyClassName: "p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data,
								margin: { left: -20 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "#E2E8F2",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "name",
										tick: {
											fontSize: 11,
											fill: "#5B6B85"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										domain: [0, 100],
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
										name: "Compliance score",
										fill: "#101E3D",
										radius: [
											6,
											6,
											0,
											0
										],
										barSize: 22
									})
								]
							})
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Sector averages",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Fleet",
								value: avg("fleet")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Drivers",
								value: avg("drivers")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Insurance",
								value: avg("insurance")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Health & safety",
								value: avg("safety")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Mineral transport",
								value: avg("mineral")
							})
						]
					})
				})]
			})
		]
	});
}
//#endregion
export { RegulatorCompliance as component };
