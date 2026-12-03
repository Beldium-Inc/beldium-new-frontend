import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $t as CircleX, En as ArrowRight, It as FileClock, K as OctagonAlert, X as MessageSquareWarning, Xt as ClipboardList, ht as Inbox, in as CircleCheck, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { _ as Legend, a as YAxis, c as CartesianGrid, d as Pie, g as Tooltip, h as ResponsiveContainer, l as Bar, m as Cell, n as PieChart, o as XAxis, r as BarChart } from "../_libs/recharts+[...].mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { a as KeyValue, c as Pill, d as RiskBadge, m as StatusBadge, o as PageHeader, p as StatCard, r as ComplianceBanner, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.index-DXGYcCay.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OperatorDashboard() {
	const { companies, requests, notifications, expiringDocuments } = useApp();
	const navigate = useNavigate();
	const [query, setQuery] = import_react.useState("");
	const counts = {
		applications: companies.length,
		pending: companies.filter((c) => c.status === "Pending Review" || c.status === "Under Review").length,
		info: requests.filter((r) => r.status === "Open").length,
		expiring: expiringDocuments.length,
		high: companies.filter((c) => c.risk === "High").length,
		approved: companies.filter((c) => c.status === "Approved" || c.status === "Conditionally Approved").length,
		rejected: companies.filter((c) => c.status === "Rejected").length
	};
	const queue = companies.filter((c) => [
		"Under Review",
		"Pending Review",
		"Awaiting Information",
		"Expiring Documents"
	].includes(c.status)).filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.id.toLowerCase().includes(query.toLowerCase())).sort((a, b) => a.riskScore - b.riskScore);
	const restricted = companies.filter((c) => c.status === "Rejected");
	const criticalDocs = expiringDocuments.filter((d) => d.daysLeft <= 10);
	const snapshot = [
		{
			label: "Approved",
			value: counts.approved,
			color: "#2563EB"
		},
		{
			label: "Pending",
			value: counts.pending,
			color: "#FBBF24"
		},
		{
			label: "Rejected",
			value: counts.rejected,
			color: "#F87171"
		}
	];
	const riskDistribution = [
		{
			band: "Low",
			value: companies.filter((c) => c.risk === "Low").length,
			color: "#B0E2CD"
		},
		{
			band: "Medium",
			value: companies.filter((c) => c.risk === "Medium").length,
			color: "#FBBF24"
		},
		{
			band: "High",
			value: companies.filter((c) => c.risk === "High").length,
			color: "#F87171"
		}
	];
	const medianScore = companies.length ? [...companies].map((c) => c.riskScore).sort((a, b) => a - b)[Math.floor(companies.length / 2)] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{ label: "Compliance Operations" }, { label: "Dashboard" }],
		search: {
			value: query,
			onChange: setQuery,
			placeholder: "Search the attention queue…"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Compliance dashboard",
				description: `Continuous assurance across ${companies.length} registered logistics operators. ${criticalDocs.length} credential${criticalDocs.length === 1 ? "" : "s"} expire within 10 days.`,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/logistics/operator/applications",
					className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-[var(--brand)] transition hover:border-[var(--link)]/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-3.5 w-3.5" }), " All applications"]
				}), queue[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/logistics/operator/applications/$companyId",
					params: { companyId: queue[0].id },
					search: { tab: "overview" },
					className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white transition hover:bg-[var(--brand)]/90",
					children: ["Continue active review ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
				})] })
			}),
			(restricted.length > 0 || criticalDocs.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceBanner, {
				tone: "warning",
				title: `Continuous compliance: ${restricted.length} operator${restricted.length === 1 ? "" : "s"} restricted, ${criticalDocs.length} credential${criticalDocs.length === 1 ? "" : "s"} critical`,
				body: restricted.length > 0 ? `${restricted[0].name} is ${restricted[0].status.toLowerCase()}.${criticalDocs[0] ? ` ${criticalDocs[0].document} expires in ${criticalDocs[0].daysLeft} days.` : ""}` : `${criticalDocs[0].document} expires in ${criticalDocs[0].daysLeft} days.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Applications",
						value: counts.applications,
						hint: "Total in register",
						icon: Inbox,
						tone: "info",
						onClick: () => navigate({ to: "/logistics/operator/applications" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pending reviews",
						value: counts.pending,
						hint: "Awaiting operator action",
						icon: ClipboardList,
						tone: "neutral",
						onClick: () => navigate({ to: "/logistics/operator/applications" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Additional information",
						value: counts.info,
						hint: "Open requests with partners",
						icon: MessageSquareWarning,
						tone: "warning",
						onClick: () => navigate({ to: "/logistics/operator/requests" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Expiring documents",
						value: counts.expiring,
						hint: "Within 90 days",
						icon: FileClock,
						tone: "warning",
						onClick: () => navigate({ to: "/logistics/operator/documents" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "High risk",
						value: counts.high,
						hint: "Score below 60",
						icon: OctagonAlert,
						tone: "danger",
						onClick: () => navigate({ to: "/logistics/operator/risk" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Approved",
						value: counts.approved,
						hint: "Incl. conditional approvals",
						icon: CircleCheck,
						tone: "success",
						onClick: () => navigate({ to: "/logistics/operator/applications" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Rejected",
						value: counts.rejected,
						hint: "Last 12 months",
						icon: CircleX,
						tone: "danger",
						onClick: () => navigate({ to: "/logistics/operator/applications" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Unread alerts",
						value: notifications.filter((n) => n.audience.includes("operator") && !n.read).length,
						hint: "Platform notifications",
						icon: ShieldAlert,
						tone: "info",
						onClick: () => navigate({ to: "/logistics/operator/notifications" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Register snapshot",
					description: "Current decisions across the register",
					className: "xl:col-span-2",
					bodyClassName: "p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72 w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: snapshot,
								margin: {
									top: 10,
									right: 8,
									left: -18,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "#E2E8F2",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
										tick: {
											fontSize: 12,
											fill: "#5B6B85"
										},
										stroke: "#E2E8F2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										tick: {
											fontSize: 12,
											fill: "#5B6B85"
										},
										stroke: "#E2E8F2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										contentStyle: {
											borderRadius: 12,
											border: "1px solid #E2E8F2",
											fontSize: 12
										},
										labelStyle: {
											color: "#101E3D",
											fontWeight: 600
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "value",
										name: "Companies",
										radius: [
											6,
											6,
											0,
											0
										],
										children: snapshot.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: s.color }, s.label))
									})
								]
							})
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Risk distribution",
					description: "Registered operators by risk band",
					bodyClassName: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-56",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: riskDistribution,
									dataKey: "value",
									nameKey: "band",
									innerRadius: 55,
									outerRadius: 85,
									paddingAngle: 3,
									children: riskDistribution.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
										fill: r.color,
										stroke: "#fff",
										strokeWidth: 2
									}, r.band))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									borderRadius: 12,
									border: "1px solid #E2E8F2",
									fontSize: 12
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } })
							] })
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 border-t border-border pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
							{
								label: "Median score",
								value: medianScore !== null ? `${medianScore} / 100` : "-"
							},
							{
								label: "Restricted operators",
								value: `${restricted.length}`
							},
							{
								label: "Registered operators",
								value: `${companies.length}`
							}
						] })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Attention queue",
					description: "Ordered by lowest compliance score",
					className: "xl:col-span-2",
					bodyClassName: "p-0",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: "warning",
						children: [queue.length, " cases"]
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "divide-y divide-border",
						children: [queue.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-center gap-3 px-5 py-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/logistics/operator/applications/$companyId",
										params: { companyId: c.id },
										search: { tab: "overview" },
										className: "font-display text-sm font-semibold text-[var(--brand)] hover:text-[var(--link)]",
										children: c.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-xs text-muted-foreground",
										children: [
											c.id,
											" · ",
											c.location,
											", Nigeria · ",
											c.fleetSize,
											" vehicles · ",
											c.driverCount,
											" ",
											"drivers"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: c.status }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, {
									risk: c.risk,
									score: c.riskScore
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/logistics/operator/applications/$companyId",
									params: { companyId: c.id },
									search: { tab: "overview" },
									className: "inline-flex items-center gap-1 text-xs font-medium text-[var(--link)] hover:underline",
									children: ["Open review ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
								})
							]
						}, c.id)), queue.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "px-5 py-8 text-center text-sm text-muted-foreground",
							children: "No cases match your search."
						}) : null]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Critical expiries",
					description: "Automatic monitoring across the register",
					bodyClassName: "p-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: expiringDocuments.slice(0, 6).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "px-5 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: d.document
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: d.company
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: d.severity === "critical" ? "danger" : d.severity === "warning" ? "warning" : "neutral",
									children: [d.daysLeft, "d"]
								})]
							})
						}, d.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-border px-5 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/logistics/operator/documents",
							className: "inline-flex items-center gap-1 text-xs font-medium text-[var(--link)] hover:underline",
							children: ["View all expiring documents ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { OperatorDashboard as component };
