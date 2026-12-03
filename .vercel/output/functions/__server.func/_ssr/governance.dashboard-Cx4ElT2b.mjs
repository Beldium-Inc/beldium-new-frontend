import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as GOVERNANCE_SECTORS } from "./governance-dZkCN9Oi.mjs";
import { N as useGovernanceDashboard, a as PageHeader, c as StatusBadge, d as formatDateTime, f as humanise, i as Loading, m as selectClass, o as Panel, p as riskTone, r as LoadError, s as Stat } from "./ui-ndn5eUQo.mjs";
import { _ as Legend, a as YAxis, c as CartesianGrid, g as Tooltip, h as ResponsiveContainer, i as LineChart, l as Bar, o as XAxis, r as BarChart, s as Line } from "../_libs/recharts+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.dashboard-Cx4ElT2b.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const [sector, setSector] = (0, import_react.useState)("all");
	const { data, isPending, error } = useGovernanceDashboard(sector);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Executive Governance Dashboard",
		desc: `${GOVERNANCE_SECTORS.find((s) => s.value === sector)?.label}. Live figures from the governance register and every sector desk.`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			"aria-label": "Sector",
			value: sector,
			onChange: (e) => setSector(e.target.value),
			className: `${selectClass} w-48`,
			children: GOVERNANCE_SECTORS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: s.value,
				children: s.label
			}, s.value))
		})
	}), isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Active policies",
				value: data.counts.active_policies,
				hint: "View policies",
				to: "/governance/policies"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Awaiting review",
				value: data.counts.awaiting_review,
				hint: "Review queue",
				to: "/governance/policies"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Open enterprise risks",
				value: data.counts.open_risks,
				hint: "Risk register",
				to: "/governance/risks"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Open sector findings",
				value: data.counts.sector_open_findings,
				hint: "Compliance",
				to: "/governance/compliance"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Delayed milestones",
				value: data.counts.delayed_milestones,
				hint: "Roadmap",
				to: "/governance/roadmap"
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 grid gap-6 lg:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Risk trend, last six months",
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-64",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
						data: data.risk_trend,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								stroke: "var(--border)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "month",
								fontSize: 12
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								fontSize: 12,
								allowDecimals: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								name: "Open at month end",
								dataKey: "open",
								stroke: "var(--chart-1)",
								strokeWidth: 2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								name: "Escalated in month",
								dataKey: "escalated",
								stroke: "var(--chart-4)",
								strokeWidth: 2
							})
						]
					}) })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Top residual risks",
				children: data.top_risks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No open risks."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: data.top_risks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `grid h-8 w-8 shrink-0 place-items-center rounded-md font-mono text-xs ${riskTone(r.residual_score)}`,
							children: r.residual_score
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-medium",
								children: r.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-muted-foreground",
								children: [
									r.reference,
									" · ",
									humanise(r.sector)
								]
							})]
						})]
					}, r.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Sector open findings and expiring records",
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-64",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: data.sectors,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								stroke: "var(--border)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "name",
								fontSize: 11
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								fontSize: 12,
								allowDecimals: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								name: "Open findings",
								dataKey: "open_findings",
								fill: "var(--chart-1)",
								radius: [
									4,
									4,
									0,
									0
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								name: "Expiring in 30 days",
								dataKey: "expiring_30d",
								fill: "var(--chart-3)",
								radius: [
									4,
									4,
									0,
									0
								]
							})
						]
					}) })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Pending executive decisions",
				children: data.pending_policies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Nothing is waiting for a decision."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3 text-sm",
					children: data.pending_policies.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/governance/policies",
							search: { open: p.id },
							className: "truncate hover:text-primary",
							children: p.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
							value: p.status,
							label: p.status_label
						})]
					}, p.id))
				})
			}),
			data.recent_activity.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Recent audit trail",
				className: "lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5 font-mono text-xs text-muted-foreground",
					children: data.recent_activity.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						formatDateTime(a.created_at),
						" · ",
						a.actor,
						" · ",
						humanise(a.event),
						a.metadata["reference"] ? ` · ${a.metadata["reference"]}` : ""
					] }, a.id))
				})
			})
		]
	})] })] });
}
//#endregion
export { Dashboard as component };
