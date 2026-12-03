import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { At as FileText, C as ShieldCheck, Pt as FileExclamationPoint, Zt as ClipboardCheck, d as TriangleAlert, n as Warehouse, xt as Gauge } from "../_libs/lucide-react.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { n as labelStatus, t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.partner.index-C14c4sar.js
var import_jsx_runtime = require_jsx_runtime();
var DECIDED = /* @__PURE__ */ new Set([
	"approved",
	"conditionally_approved",
	"rejected"
]);
function PartnerDashboard() {
	const { state, expiringDocuments, audit } = useDemo();
	const pending = state.applications.filter((a) => !DECIDED.has(a.status));
	const approved = state.applications.filter((a) => a.status === "approved" || a.status === "conditionally_approved").length;
	const highRisk = state.applications.filter((a) => a.risk.risk_band === "high").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: "Reviewer dashboard",
		subtitle: "Beldium Compliance Partners · warehousing portfolio",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Applications in portfolio",
							value: state.applications.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-5" }),
							tone: "info"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Pending my review",
							value: pending.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-5" }),
							tone: "warning"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Approved warehouses",
							value: approved,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5" }),
							tone: "success"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "High risk",
							value: highRisk,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "size-5" }),
							tone: "danger"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Registered warehouses",
							value: state.warehouses.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Warehouse, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Facilities",
							value: state.facilities.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Warehouse, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Documents expiring soon",
							value: expiringDocuments.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" }),
							tone: "warning"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Inspections tracked",
							value: state.inspections.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 xl:grid-cols-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						className: "xl:col-span-2",
						title: "Applications awaiting decision",
						description: "Ordered as returned by the register.",
						actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "rounded-xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/warehousing/partner/applications",
								children: "View all"
							})
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Risk" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Progress" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [pending.slice(0, 5).map((a) => {
							const w = state.warehouses.find((x) => x.id === a.warehouse);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "font-medium text-primary",
									children: w?.name ?? a.warehouse
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "font-heading font-semibold",
									children: a.risk.compliance_score
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									className: "text-sm text-muted-foreground",
									children: [
										a.progress.complete,
										"/",
										a.progress.total
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									tone: toneForStatus(a.status),
									children: labelStatus(a.status)
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/warehousing/partner/applications/$id",
										params: { id: a.warehouse },
										className: "text-sm font-medium text-link hover:underline",
										children: "Review"
									})
								})
							] }, a.id);
						}), pending.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							colSpan: 5,
							className: "py-8 text-center text-sm text-muted-foreground",
							children: "Nothing pending."
						}) })] })] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Expiring documents",
						description: "Evidence approaching expiry across the register.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-3",
							children: [expiringDocuments.slice(0, 6).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start justify-between gap-3 rounded-xl bg-muted/40 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-foreground",
									children: d.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: d.issuer || "-"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									tone: d.validity === "expired" ? "danger" : "warning",
									children: d.expires_on
								})]
							}, d.id)), expiringDocuments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-sm text-muted-foreground",
								children: "Nothing expiring."
							})]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Recent audit history",
					description: "Every reviewer action is written to the trail.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "space-y-3",
						children: [(audit?.events ?? []).slice(0, 8).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-l-2 border-secondary pl-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground",
								children: a.event_type
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: a.created_at
							})]
						}, a.id)), (audit?.events?.length ?? 0) === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-muted-foreground",
							children: "No activity yet."
						})]
					})
				})
			]
		})
	});
}
//#endregion
export { PartnerDashboard as component };
