import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Zt as ClipboardCheck, b as Siren, d as TriangleAlert, vn as Building2, wn as BadgeCheck } from "../_libs/lucide-react.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { n as labelStatus, t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.regulator.index-DghPot_j.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorDashboard() {
	const { state, expiringDocuments } = useDemo();
	const approved = state.applications.filter((a) => a.status === "approved" || a.status === "conditionally_approved").length;
	const overdueInspections = state.inspections.filter((i) => i.next_due_on && i.next_due_on < (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).length;
	const openAlerts = state.monitoringAlerts.filter((a) => !a.resolved_at);
	const criticalAlerts = openAlerts.filter((a) => a.severity === "critical");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "regulator",
		title: "National oversight",
		subtitle: "Read-only view provided by Beldium Warehouse Compliance Partner",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Registered facilities",
							value: state.facilities.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Approved warehouses",
							value: approved,
							tone: "success",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Inspections tracked",
							value: state.inspections.length,
							tone: "info",
							hint: `${overdueInspections} overdue`,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Documents expiring",
							value: expiringDocuments.length,
							tone: "warning",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Monitoring alerts",
					description: "Live alerts raised across supervised warehouses.",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/warehousing/regulator/incidents",
						className: "text-sm font-medium text-link hover:underline",
						children: "View incidents"
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Open alerts",
							value: openAlerts.length,
							tone: "warning",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Siren, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Critical",
							value: criticalAlerts.length,
							tone: "danger",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Message" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Severity" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [openAlerts.slice(0, 6).map((a) => {
							const w = state.warehouses.find((x) => x.id === a.warehouse);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "text-sm font-medium text-primary",
									children: w?.name ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "max-w-96 text-sm",
									children: a.message
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									tone: toneForStatus(a.severity),
									children: a.severity
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									tone: "warning",
									children: "Open"
								}) })
							] }, a.id);
						}), openAlerts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 4,
							className: "py-6 text-center text-sm text-muted-foreground",
							children: "No open monitoring alerts."
						}) })] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Registered facilities",
					description: "Status is maintained by the compliance partner.",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/warehousing/regulator/facilities",
						className: "text-sm font-medium text-link hover:underline",
						children: "View register"
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Facility" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Operator" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "State" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [state.facilities.slice(0, 8).map((f) => {
						const w = state.warehouses.find((x) => x.id === f.warehouse);
						const application = state.applications.find((a) => a.warehouse === f.warehouse);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-sm font-medium text-primary",
								children: f.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-sm text-muted-foreground",
								children: w?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-sm",
								children: f.state
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								tone: toneForStatus(application?.status ?? "not_started"),
								children: labelStatus(application?.status ?? "not_started")
							}) })
						] }, f.id);
					}), state.facilities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 4,
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "No facilities registered."
					}) })] })] })
				})
			]
		})
	});
}
//#endregion
export { RegulatorDashboard as component };
