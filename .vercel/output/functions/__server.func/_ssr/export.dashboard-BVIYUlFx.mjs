import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as EXPORT_DOMAIN_LABELS, u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { d as TriangleAlert, in as CircleCheck, jt as FileStack, x as Ship } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, c as Stat, n as DisclaimerNote, o as Pill, s as ScoreBar, t as ApplicationStatusPill } from "./ui-kit-CtS9WLHF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.dashboard-BVIYUlFx.js
var import_jsx_runtime = require_jsx_runtime();
function ExporterDashboard() {
	const { state, user, myExporter, myApplication } = useStore();
	const shipments = state.shipments.filter((s) => s.exporter === myExporter?.id);
	const expiringDocs = state.documents.filter((d) => d.application === myApplication?.id && d.validity !== "current");
	const outstanding = (myApplication?.sections ?? []).filter((s) => s.status !== "passed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: `Welcome, ${user?.name.split(" ")[0] ?? "exporter"}`,
		subtitle: myExporter ? `${myExporter.name} · ${myExporter.reference}` : "",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "sm",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/export/shipments/new",
				children: "New shipment"
			})
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Application status",
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationStatusPill, { status: myApplication?.status ?? "not_started" }),
					hint: myApplication ? "" : "Start your admission application",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Live shipments",
					value: shipments.length,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ship, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Domains outstanding",
					value: outstanding.length,
					tone: outstanding.length ? "warning" : "success",
					hint: "Not yet passed",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Documents expiring",
					value: expiringDocs.length,
					tone: expiringDocs.length ? "warning" : "default",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileStack, { className: "size-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[1.5fr_0.5fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Your shipments",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "divide-y divide-border",
					children: [shipments.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/export/shipments/$id",
						params: { id: s.id },
						className: "flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-secondary/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-sm font-semibold",
									children: s.reference
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "neutral",
									children: s.status
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									s.quantity,
									" ",
									s.unit,
									" · ",
									s.destination_country,
									" · ETD ",
									s.expected_ship_date
								]
							})]
						})
					}, s.id)), shipments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-5 py-8 text-center text-sm text-muted-foreground",
						children: "No shipments yet."
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Compliance score",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl font-semibold",
								children: myApplication?.risk.compliance_score ?? "-"
							}),
							myApplication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, { value: myApplication.risk.compliance_score }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: "Improve by closing findings quickly and supplying accredited evidence with each domain."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Domains outstanding",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-xs",
							children: [outstanding.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: EXPORT_DOMAIN_LABELS[s.key]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "warning",
									children: s.status
								})]
							}, s.key)), outstanding.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-muted-foreground",
								children: "Nothing outstanding."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, {})
				]
			})]
		})]
	});
}
//#endregion
export { ExporterDashboard as component };
